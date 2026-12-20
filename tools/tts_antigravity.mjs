// Exact verified Gemini 4 Live (Rasalgethi) VO generator for Antigravity Surfaces Reels
// - Model: gemini-4-live
// - Voice: Rasalgethi
// - responseModalities: ["AUDIO"]
// - Prompt: EXACT 2 lines, NO forbidden words
// - Post-processing via postprocess_vo.py (NO atempo, 10% wet small-room reverb, EQ + loudnorm -16 LUFS, 24kHz mono 16-bit PCM)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { GoogleGenAI, Modality } from 'file:///F:/Content/Scientia/hujan-2juta-effectcraft/node_modules/@google/genai/dist/node/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AUDIO_DIR = path.join(ROOT, 'build', 'audio');
const PUB_ASSETS = path.join(ROOT, 'remotion-video', 'public', 'assets');
fs.mkdirSync(AUDIO_DIR, { recursive: true });
fs.mkdirSync(PUB_ASSETS, { recursive: true });

for (const p of [0, 1, 2, 3].map((n) => path.join(ROOT, ...Array(n).fill('..'), '.env.local'))) {
  try { process.loadEnvFile(p); break; } catch {}
}

if (!process.env.GEMINI_API_KEY) {
  console.error('GEMINI_API_KEY tidak ditemukan di .env.local');
  process.exit(1);
}

const MODEL = 'gemini-4-live';
const VOICE = 'Rasalgethi';
const SR = 24000;
const FORBIDDEN_PROMPT_WORDS = ['brisk', 'fast', 'lively', 'warm', 'steady'];
const PROMPT_HEADER =
  'Speak in a casual, engaging young Indonesian male tech creator, natural Reels pace, natural Jakarta Indonesian:';
const VERBATIM_SYS =
  'You are a verbatim voiceover reader. Read ONLY the exact script text on line 2 word-for-word in Indonesian following the speaking style on line 1. Do not add, remove, paraphrase, translate, or comment on any words. Pronounce acronyms naturally for Indonesian tech creators: IDE as "ai-di-i", CLI as "si-el-ai", SDK as "es-di-kei", MCP as "em-si-pi", SSH as "es-es-ha", Ctrl I as "kontrol ai", API as "ei-pi-ai", and agy as "a-ge-ye". Stop immediately after the last word.';

for (const w of FORBIDDEN_PROMPT_WORDS) {
  if (new RegExp(`\\b${w}\\b`, 'i').test(PROMPT_HEADER)) {
    throw new Error(`Forbidden word "${w}" in prompt header`);
  }
}

const CFG = JSON.parse(fs.readFileSync(path.join(ROOT, 'scenes.json'), 'utf8'));
const norm = (s) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);

function similarity(expected, got) {
  const A = norm(expected);
  const B = new Set(norm(got));
  return A.length ? A.filter((w) => B.has(w)).length / A.length : 0;
}

function sanitizeOpeningExclamation(text) {
  return text.replace(/^([^.!?\n]{1,45})!(\s+)/, '$1,$2').trim();
}

async function speakChunk(ai, chunkText, useRealtime = false) {
  const prompt = `${PROMPT_HEADER}\n${chunkText}`;
  const pcmParts = [];
  let transcript = '';
  let finish, fail;
  const done = new Promise((res, rej) => { finish = res; fail = rej; });

  const session = await ai.live.connect({
    model: MODEL,
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: VOICE },
        },
      },
      systemInstruction: VERBATIM_SYS,
      outputAudioTranscription: {},
    },
    callbacks: {
      onmessage: (m) => {
        const sc = m.serverContent;
        if (!sc) return;
        for (const p of sc.modelTurn?.parts ?? []) {
          if (p.inlineData?.data && !p.thought) {
            pcmParts.push(Buffer.from(p.inlineData.data, 'base64'));
          }
        }
        if (sc.outputTranscription?.text) transcript += sc.outputTranscription.text;
        if (sc.turnComplete) finish();
      },
      onerror: (e) => fail(new Error(e?.message || String(e))),
      onclose: () => finish(),
    },
  });

  if (useRealtime) {
    session.sendRealtimeInput({ text: prompt });
  } else {
    session.sendClientContent({
      turns: [{ role: 'user', parts: [{ text: prompt }] }],
      turnComplete: true,
    });
  }
  await done;
  session.close();
  return { pcm: Buffer.concat(pcmParts), transcript };
}

function writeRawWav(filePath, pcm) {
  const h = Buffer.alloc(44);
  h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVE', 8);
  h.write('fmt ', 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(filePath, Buffer.concat([h, pcm]));
}

function probeDur(filePath) {
  const r = spawnSync('ffprobe', [
    '-v', 'error',
    '-show_entries', 'format=duration',
    '-of', 'default=noprint_wrappers=1:nokey=1',
    filePath,
  ], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffprobe failed: ${filePath}`);
  return parseFloat(r.stdout.trim());
}

const args = process.argv.slice(2);
const onlyScene = args.includes('--scene') ? Number(args[args.indexOf('--scene') + 1]) : null;
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const results = [];

console.log(`Generating ${onlyScene ? `Scene ${onlyScene} only` : `${CFG.scenes.length} VO scenes`} via ${MODEL} (${VOICE}), NO atempo...`);

for (const s of CFG.scenes) {
  const chunks = (s.chunks ?? [s.text]).map((c) => sanitizeOpeningExclamation(c.trim()));
  const totalWords = chunks.join(' ').split(/\s+/).filter(Boolean).length;
  const outWav = path.join(AUDIO_DIR, `scene${s.id}.wav`);
  const pubWav = path.join(PUB_ASSETS, `vo_scene${s.id}.wav`);

  if (onlyScene && s.id !== onlyScene) {
    const finalDur = +probeDur(pubWav).toFixed(3);
    results.push({ id: s.id, key: s.key, words: totalWords, durationSec: finalDur, file: `assets/vo_scene${s.id}.wav` });
    continue;
  }

  console.log(`\n--- Scene ${s.id} (${s.key}): ${chunks.length} chunk(s), ${totalWords} words ---`);
  const rawPaths = [];
  const chunkDurs = [];

  for (let ci = 0; ci < chunks.length; ci++) {
    const text = chunks[ci];
    const words = text.split(/\s+/).filter(Boolean).length;
    const rawPath = path.join(AUDIO_DIR, `scene${s.id}_c${ci + 1}_raw.wav`);
    let best = null;
    const maxSec = Math.max(6, words * 0.72 + 2.8);

    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await speakChunk(ai, text, attempt === 2);
        const sec = r.pcm.length / 2 / SR;
        const sim = similarity(text, r.transcript);
        console.log(`  chunk ${ci + 1} attempt ${attempt}: ${sec.toFixed(2)}s, match ${(sim * 100).toFixed(0)}% | "${r.transcript.trim()}"`);
        const okLen = sec > 0.9 && sec <= maxSec;
        if (okLen && (!best || sim > best.sim)) best = { ...r, sim, sec };
        if (okLen && sim >= 0.80) break;
      } catch (e) {
        console.warn(`  chunk ${ci + 1} attempt ${attempt} error: ${e.message}`);
      }
    }

    if (!best || best.pcm.length < SR * 0.8) {
      console.error(`FAILED to generate valid VO for scene ${s.id} chunk ${ci + 1}`);
      process.exit(1);
    }

    writeRawWav(rawPath, best.pcm);
    rawPaths.push(rawPath);
    chunkDurs.push(+best.sec.toFixed(3));
  }

  const gapSec = typeof s.customGapSec === 'number' ? s.customGapSec : 0.18;
  const pp = spawnSync('python', [
    path.join(ROOT, 'tools', 'postprocess_vo.py'),
    '--out', outWav,
    '--chunk-gap', String(gapSec),
    '--inputs', ...rawPaths,
  ], { stdio: 'inherit' });

  if (pp.status !== 0) {
    console.error(`postprocess_vo.py failed on scene ${s.id}`);
    process.exit(1);
  }

  fs.copyFileSync(outWav, pubWav);
  const finalDur = +probeDur(outWav).toFixed(3);
  console.log(`  OK -> vo_scene${s.id}.wav (${finalDur}s, gap=${gapSec}s)`);
  results.push({
    id: s.id,
    key: s.key,
    words: totalWords,
    gapSec,
    chunkRawDurs: chunkDurs,
    durationSec: finalDur,
    file: `assets/vo_scene${s.id}.wav`,
  });
}

const timingsOut = path.join(ROOT, 'build', 'vo_timings.json');
fs.writeFileSync(timingsOut, JSON.stringify({ model: MODEL, voice: VOICE, scenes: results }, null, 2));
console.log(`\nSaved timings to ${timingsOut}`);
