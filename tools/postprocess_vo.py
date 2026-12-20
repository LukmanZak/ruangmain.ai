"""Post-process raw 24 kHz mono TTS WAV chunks per exact specification (no atempo)."""
import argparse
import math
import os
import subprocess
import tempfile
import wave
from pathlib import Path
import numpy as np

SR = 24000
TRIM_LEAD_MS = 25.0
TRIM_TAIL_MS = 80.0
DEFAULT_CHUNK_GAP_SEC = 0.18
MAX_INTERNAL_SILENCE_SEC = 0.18
CROSSFADE_MS = 12.0
WET_MIX = 0.10
ER_START_MS = 10.5
RT60_SEC = 0.21
IR_BP_LO = 110.0
IR_BP_HI = 2800.0
FFMPEG_FILTER = (
    "highpass=f=75,"
    "lowshelf=f=200:g=1.2:t=q:w=0.7,"
    "highshelf=f=4500:g=-5.5:t=q:w=0.7,"
    "loudnorm=I=-16:TP=-1.5:LRA=11"
)


def read_wav_mono(path: Path) -> np.ndarray:
    with wave.open(str(path), "rb") as wf:
        assert wf.getnchannels() == 1, f"Expected mono WAV: {path}"
        assert wf.getsampwidth() == 2, f"Expected 16-bit PCM WAV: {path}"
        assert wf.getframerate() == SR, f"Expected {SR} Hz WAV: {path}"
        raw = wf.readframes(wf.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def write_wav_mono(path: Path, x: np.ndarray):
    path.parent.mkdir(parents=True, exist_ok=True)
    pcm = np.clip(np.round(x * 32767.0), -32768, 32767).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


def frame_rms_mask(x: np.ndarray, win_ms=10.0, hop_ms=5.0, thresh_db=-38.0):
    win = max(1, int(round(SR * win_ms / 1000.0)))
    hop = max(1, int(round(SR * hop_ms / 1000.0)))
    thresh = 10.0 ** (thresh_db / 20.0)
    n_frames = max(1, 1 + max(0, len(x) - win) // hop)
    active = np.zeros(n_frames, dtype=bool)
    for i in range(n_frames):
        s = i * hop
        seg = x[s:s + win]
        if len(seg) == 0:
            continue
        rms = float(np.sqrt(np.mean(seg * seg)))
        if rms >= thresh:
            active[i] = True
    return active, win, hop


def trim_silence(x: np.ndarray) -> np.ndarray:
    if len(x) == 0:
        return x
    active, win, hop = frame_rms_mask(x)
    idx = np.flatnonzero(active)
    if len(idx) == 0:
        return x
    lead_samples = int(round(SR * TRIM_LEAD_MS / 1000.0))
    tail_samples = int(round(SR * TRIM_TAIL_MS / 1000.0))
    start = max(0, int(idx[0]) * hop - lead_samples)
    end = min(len(x), int(idx[-1]) * hop + win + tail_samples)
    return x[start:end]


def compress_internal_silences(x: np.ndarray) -> np.ndarray:
    if len(x) == 0:
        return x
    active, win, hop = frame_rms_mask(x)
    max_gap_samples = int(round(SR * MAX_INTERNAL_SILENCE_SEC))
    xfade = int(round(SR * CROSSFADE_MS / 1000.0))

    active_samples = np.zeros(len(x), dtype=bool)
    for i, is_act in enumerate(active):
        if is_act:
            s = i * hop
            active_samples[s:min(len(x), s + win)] = True

    nz = np.flatnonzero(active_samples)
    if len(nz) == 0:
        return x
    first_act, last_act = int(nz[0]), int(nz[-1]) + 1

    cuts = []
    i = first_act
    while i < last_act:
        if not active_samples[i]:
            j = i
            while j < last_act and not active_samples[j]:
                j += 1
            if (j - i) > max_gap_samples:
                cuts.append((i, j))
            i = j
        else:
            i += 1

    if not cuts:
        return x

    half_keep = max_gap_samples // 2
    pieces = []
    cursor = 0
    for q_start, q_end in cuts:
        left_end = min(q_end, q_start + half_keep)
        right_start = max(left_end, q_end - (max_gap_samples - half_keep))
        pieces.append(x[cursor:left_end])
        cursor = right_start
    pieces.append(x[cursor:])

    out = pieces[0].copy()
    for nxt in pieces[1:]:
        n_xf = min(xfade, len(out), len(nxt))
        if n_xf > 1:
            t = np.linspace(0.0, math.pi, n_xf, dtype=np.float32)
            fade_out = 0.5 * (1.0 + np.cos(t))
            fade_in = 1.0 - fade_out
            overlap = out[-n_xf:] * fade_out + nxt[:n_xf] * fade_in
            out = np.concatenate([out[:-n_xf], overlap, nxt[n_xf:]])
        else:
            out = np.concatenate([out, nxt])
    return out


def build_small_room_ir() -> np.ndarray:
    ir_len = int(round(SR * 0.45))
    er_start = int(round(SR * ER_START_MS / 1000.0))
    rng = np.random.default_rng(42024)

    ir = np.zeros(ir_len, dtype=np.float32)
    taps_ms = [10.5, 14.2, 18.8, 23.5, 29.1, 35.4, 42.0]
    for idx, t_ms in enumerate(taps_ms):
        s = int(round(SR * t_ms / 1000.0))
        if s < ir_len:
            sign = 1.0 if idx % 2 == 0 else -1.0
            ir[s] += sign * (0.65 ** idx) * 0.45

    t_tail = np.arange(ir_len - er_start, dtype=np.float32) / SR
    decay = np.exp(-6.907755 * t_tail / RT60_SEC)
    noise = rng.standard_normal(ir_len - er_start).astype(np.float32) * 0.18
    ir[er_start:] += noise * decay

    freqs = np.fft.rfftfreq(ir_len, d=1.0 / SR)
    spec = np.fft.rfft(ir)
    hp = np.where(
        freqs < IR_BP_LO * 0.75, 0.0,
        np.where(freqs < IR_BP_LO * 1.25, 0.5 * (1.0 - np.cos(math.pi * (freqs - IR_BP_LO * 0.75) / (IR_BP_LO * 0.5))), 1.0)
    )
    lp = np.where(
        freqs > IR_BP_HI * 1.25, 0.0,
        np.where(freqs > IR_BP_HI * 0.8, 0.5 * (1.0 + np.cos(math.pi * (freqs - IR_BP_HI * 0.8) / (IR_BP_HI * 0.45))), 1.0)
    )
    ir = np.fft.irfft(spec * hp * lp, n=ir_len).astype(np.float32)
    ir[:er_start] = 0.0

    norm = float(np.sqrt(np.sum(ir * ir))) + 1e-12
    ir /= norm
    return ir


def add_small_room_reverb(dry: np.ndarray) -> np.ndarray:
    ir = build_small_room_ir()
    n_fft = 1 << int(math.ceil(math.log2(len(dry) + len(ir))))
    wet = np.fft.irfft(np.fft.rfft(dry, n=n_fft) * np.fft.rfft(ir, n=n_fft), n=n_fft).astype(np.float32)
    out_len = len(dry) + int(round(SR * 0.08))
    dry_pad = np.pad(dry, (0, out_len - len(dry)))
    wet_pad = wet[:out_len]
    return (1.0 - WET_MIX) * dry_pad + WET_MIX * wet_pad


def run_ffmpeg_chain(in_wav: Path, out_wav: Path):
    out_wav.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", str(in_wav),
        "-af", FFMPEG_FILTER,
        "-ar", str(SR),
        "-ac", "1",
        "-c:a", "pcm_s16le",
        str(out_wav),
    ]
    subprocess.run(cmd, check=True)


def process_chunks(chunk_paths: list[Path], out_wav: Path, chunk_gap_sec: float, skip_reverb: bool = False):
    # Compress internal silences PER chunk first so intentional custom inter-chunk pauses stay exact!
    trimmed = [compress_internal_silences(trim_silence(read_wav_mono(p))) for p in chunk_paths]
    if len(trimmed) == 1:
        joined = trimmed[0]
    else:
        gap = np.zeros(int(round(SR * chunk_gap_sec)), dtype=np.float32)
        parts = []
        for idx, seg in enumerate(trimmed):
            if idx > 0:
                parts.append(gap)
            parts.append(seg)
        joined = np.concatenate(parts)

    processed = joined if skip_reverb else add_small_room_reverb(joined)
    processed = trim_silence(processed)

    with tempfile.NamedTemporaryFile(suffix=".wav", delete=False) as tmp:
        tmp_path = Path(tmp.name)
    try:
        write_wav_mono(tmp_path, processed)
        run_ffmpeg_chain(tmp_path, out_wav)
    finally:
        if tmp_path.exists():
            os.remove(tmp_path)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True, help="Output 24kHz mono WAV path")
    ap.add_argument("--inputs", nargs="+", required=True, help="Ordered raw 24kHz mono chunk WAV paths")
    ap.add_argument("--chunk-gap", type=float, default=DEFAULT_CHUNK_GAP_SEC, help="Exact silence gap between chunks in seconds")
    ap.add_argument("--no-reverb", action="store_true", help="Skip reverb")
    args = ap.parse_args()
    process_chunks([Path(p) for p in args.inputs], Path(args.out), chunk_gap_sec=args.chunk_gap, skip_reverb=args.no_reverb)
