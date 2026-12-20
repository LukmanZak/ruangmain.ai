"""Generate clean macOS-inspired SFX WAVs (24 kHz mono 16-bit PCM) for Antigravity Surfaces Reels."""
import wave
from pathlib import Path
import numpy as np

SR = 24000
OUT = Path(r"F:\Content\new-branding\Antigravity_App_IDE_CLI_SDK\remotion-video\public\assets\sfx")
OUT.mkdir(parents=True, exist_ok=True)


def save_wav(name: str, x: np.ndarray, gain: float = 0.28):
    x = np.clip(x * gain, -0.95, 0.95)
    pcm = np.round(x * 32767.0).astype(np.int16)
    with wave.open(str(OUT / name), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())


# 1. Soft macOS Dock pop (when active app switches & bounces)
t = np.linspace(0, 0.14, int(SR * 0.14), endpoint=False)
f = 340.0 + 420.0 * (1.0 - np.exp(-t * 28.0))
phase = 2.0 * np.pi * np.cumsum(f) / SR
env = np.exp(-t * 28.0) * np.minimum(1.0, t / 0.008)
save_wav("dock_pop.wav", np.sin(phase) * env, gain=0.22)

# 2. Silky morph whoosh (App -> IDE, Bridge -> CLI, CLI -> SDK, Matrix)
t = np.linspace(0, 0.62, int(SR * 0.62), endpoint=False)
rng = np.random.default_rng(108)
noise = rng.standard_normal(len(t))
k = np.exp(-np.linspace(-2.2, 2.2, 45) ** 2)
k /= k.sum()
smooth = np.convolve(noise, k, mode="same")
env = np.sin(np.pi * (t / 0.62)) ** 1.6
tone = np.sin(2.0 * np.pi * (180.0 + 220.0 * (t / 0.62)) * t) * 0.18
save_wav("morph_whoosh.wav", (smooth * 0.9 + tone) * env, gain=0.22)

# 3. Clean warm resolve chime (Spotlight CTA & Matrix reveal)
t = np.linspace(0, 0.58, int(SR * 0.58), endpoint=False)
c1 = np.sin(2.0 * np.pi * 523.25 * t) * np.exp(-t * 7.2)
t2 = np.maximum(0.0, t - 0.085)
c2 = np.sin(2.0 * np.pi * 783.99 * t2) * np.exp(-t2 * 6.5) * (t >= 0.085)
save_wav("soft_chime.wav", c1 * 0.65 + c2 * 0.8, gain=0.20)

# 4. Crisp subtle phase-switch tick (internal Phase A -> Phase B inside App/IDE/CLI/SDK)
t = np.linspace(0, 0.10, int(SR * 0.10), endpoint=False)
tick = np.sin(2.0 * np.pi * 920.0 * t) * np.exp(-t * 48.0)
body = np.sin(2.0 * np.pi * 380.0 * t) * np.exp(-t * 36.0) * 0.4
save_wav("ui_tick.wav", tick + body, gain=0.16)

print("Generated 4 clean macOS SFX WAVs in", OUT)
