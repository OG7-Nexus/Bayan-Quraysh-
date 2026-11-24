/**
 * Standalone Static Audio Pre-Generator for Bayan Quraysh
 *
 * Imports the unified STATIC_AUDIO_MANIFEST covering all 12 textbook chapters,
 * roots, lexicons, script/makharij, poetic meters, irab, immersion drills,
 * heritage objects, trial cues, and SRS cards.
 *
 * Usage (via tsx so TypeScript curriculum modules resolve cleanly):
 *   GEMINI_API_KEY="your-key" npx tsx scripts/pregenerate-audio.mjs
 *
 * Optional flags:
 *   --limit=10          Generate at most 10 new clips in this run (skips existing)
 *   --category=matn     Filter to a single manifest category (matn, root, speech, etc.)
 *   --dry-run           Print manifest counts without calling the Gemini API
 */
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import {
  STATIC_AUDIO_MANIFEST,
  getStaticAudioStats,
} from '../src/data/staticAudioManifest';

const OUT_DIR = path.resolve(process.cwd(), 'public', 'audio');

function parseCliFlags() {
  const args = process.argv.slice(2);
  let limit = Infinity;
  let category = null;
  let dryRun = false;

  for (const arg of args) {
    if (arg.startsWith('--limit=')) {
      const n = Number(arg.slice('--limit='.length));
      if (!Number.isNaN(n) && n > 0) limit = n;
    } else if (arg.startsWith('--category=')) {
      category = arg.slice('--category='.length).trim();
    } else if (arg === '--dry-run') {
      dryRun = true;
    }
  }

  return { limit, category, dryRun };
}

async function main() {
  const { limit, category, dryRun } = parseCliFlags();
  const stats = getStaticAudioStats();
  console.log(`Manifest loaded: ${stats.totalClips} unique curriculum clips`, stats.byCategory);

  const targets = category
    ? STATIC_AUDIO_MANIFEST.filter((e) => e.category === category)
    : STATIC_AUDIO_MANIFEST;

  const missing = targets.filter((e) => !fs.existsSync(path.join(OUT_DIR, `${e.id}.wav`)));
  console.log(
    `Scope: ${targets.length} clips | Already rendered: ${targets.length - missing.length} | Remaining: ${missing.length}`
  );

  if (dryRun) {
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY environment variable.');
    process.exit(1);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const ai = new GoogleGenAI({ apiKey, apiVersion: 'v1beta' });

  let generatedCount = 0;
  for (const item of missing) {
    if (generatedCount >= limit) {
      console.log(`Reached --limit=${limit}. Stopping cleanly.`);
      break;
    }

    const outPath = path.join(OUT_DIR, `${item.id}.wav`);
    console.log(`[${generatedCount + 1}/${Math.min(limit, missing.length)}] Generating ${item.id}.wav (${item.category})...`);

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: item.text,
                speechMetadata: {
                  style:
                    'Fluent native Arab male classical scholar reciting 7th-century Quraysh Fusha Arabic with precise Makharij al-Huruf and exact tashkeel.',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: item.voiceName },
            },
          },
        },
      });

      const data = response.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData?.data;
      if (!data) {
        throw new Error(`No audio data returned for ${item.id}`);
      }
      fs.writeFileSync(outPath, Buffer.from(data, 'base64'));
      generatedCount += 1;
      await new Promise((r) => setTimeout(r, 650));
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`Stopped on ${item.id}: ${msg}`);
      if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
        console.log('Daily or transient rate limit reached. Re-run later to resume automatically.');
      }
      process.exit(1);
    }
  }

  console.log(`Generated ${generatedCount} static audio clips into ${OUT_DIR}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
