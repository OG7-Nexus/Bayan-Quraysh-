import 'dotenv/config';
import crypto from 'crypto';
import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  analyzeRootLocally,
  evaluateCompositionLocally,
  evaluateSpeechLocally,
  generateLocalDialogueTurn,
  generateSystematicDrillsLocally,
} from './src/utils/localArabicEngine.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function hasUsableGeminiKey(): boolean {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  return Boolean(apiKey && apiKey !== 'MY_GEMINI_API_KEY');
}

function getAiClient(): GoogleGenAI {
  if (!hasUsableGeminiKey()) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!.trim(),
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Bounded in-memory + persistent temp-dir cache for synthesized WAV clips & root analyses
const ttsCache = new Map<string, string>();
const rootAnalyzeCache = new Map<string, Record<string, unknown>>();
const pendingTts = new Map<string, Promise<string>>();
const ttsDailyCooldownByKey = new Map<string, number>();
const MAX_TTS_CACHE = 150;
const DAILY_COOLDOWN_MS = 5 * 60 * 1000;
const ALLOWED_MALE_VOICES = new Set(['Charon', 'Fenrir', 'Puck']);
const DISK_CACHE_DIR = path.join(os.tmpdir(), 'bayan-quraysh-cache');
const TTS_DISK_DIR = path.join(DISK_CACHE_DIR, 'tts');
const ROOT_DISK_DIR = path.join(DISK_CACHE_DIR, 'roots');

try {
  fs.mkdirSync(TTS_DISK_DIR, { recursive: true });
  fs.mkdirSync(ROOT_DISK_DIR, { recursive: true });
} catch {
  // Ignore temp cache folder creation failures
}

function hashCacheKey(raw: string): string {
  return crypto.createHash('sha256').update(raw).digest('hex').slice(0, 32);
}

function readDiskCache(dir: string, key: string): string | null {
  try {
    const filePath = path.join(dir, `${hashCacheKey(key)}.cache`);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf8');
    }
  } catch {
    // Ignore disk read errors
  }
  return null;
}

function writeDiskCache(dir: string, key: string, value: string): void {
  try {
    const filePath = path.join(dir, `${hashCacheKey(key)}.cache`);
    fs.writeFileSync(filePath, value, 'utf8');
  } catch {
    // Ignore disk write errors
  }
}

function setTtsCache(key: string, val: string) {
  if (ttsCache.size >= MAX_TTS_CACHE) {
    const firstKey = ttsCache.keys().next().value;
    if (firstKey) ttsCache.delete(firstKey);
  }
  ttsCache.set(key, val);
  writeDiskCache(TTS_DISK_DIR, key, val);
}

interface ParsedGeminiError {
  httpStatus: number;
  code:
    | 'RATE_LIMIT_DAILY'
    | 'RATE_LIMIT_TRANSIENT'
    | 'API_KEY_INVALID'
    | 'PERMISSION_DENIED'
    | 'NOT_FOUND'
    | 'MISSING_API_KEY'
    | 'UPSTREAM_ERROR';
  message: string;
  retryAfterSeconds?: number;
}

function parseGeminiError(err: unknown, fallbackMessage: string): ParsedGeminiError {
  const raw = err instanceof Error ? err.message : String(err ?? '');

  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      httpStatus: 503,
      code: 'MISSING_API_KEY',
      message: 'GEMINI_API_KEY is not configured on the server. Set it in Settings > Secrets.',
    };
  }

  let nestedStatusCode: number | undefined;
  let nestedMessage = raw;
  let retryAfterSeconds: number | undefined;

  const jsonStart = raw.indexOf('{');
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(raw.slice(jsonStart)) as {
        error?: {
          code?: number;
          status?: string;
          message?: string;
          details?: Array<{ retryDelay?: string; violations?: Array<{ quotaId?: string }> }>;
        };
      };
      if (parsed.error) {
        nestedStatusCode = parsed.error.code;
        if (parsed.error.message) {
          nestedMessage = parsed.error.message;
        }
        const retryDetail = parsed.error.details?.find((d) => typeof d.retryDelay === 'string');
        if (retryDetail?.retryDelay) {
          const secs = parseInt(retryDetail.retryDelay.replace(/[^\d]/g, ''), 10);
          if (!Number.isNaN(secs)) retryAfterSeconds = secs;
        }
      }
    } catch {
      // Fall back to string inspection
    }
  }

  const isDailyQuota =
    raw.includes('PerDay') ||
    raw.includes('FreeTier') ||
    raw.includes('limit: 10') ||
    (typeof retryAfterSeconds === 'number' && retryAfterSeconds > 120);

  if (nestedStatusCode === 429 || raw.includes('RESOURCE_EXHAUSTED') || raw.includes('"code":429')) {
    if (isDailyQuota) {
      return {
        httpStatus: 429,
        code: 'RATE_LIMIT_DAILY',
        retryAfterSeconds,
        message:
          'Daily Gemini API free-tier quota exceeded. Select a billing-enabled API key in Settings > Secrets to raise your daily limit.',
      };
    }
    return {
      httpStatus: 429,
      code: 'RATE_LIMIT_TRANSIENT',
      retryAfterSeconds: retryAfterSeconds ?? 15,
      message: 'Gemini API rate limit reached momentarily. Please wait a few seconds and retry.',
    };
  }

  if (raw.includes('API_KEY_INVALID') || nestedStatusCode === 400) {
    return {
      httpStatus: 400,
      code: 'API_KEY_INVALID',
      message: nestedMessage || 'Invalid Gemini API key or request. Please verify your key in Settings > Secrets.',
    };
  }

  if (nestedStatusCode === 403 || raw.includes('PERMISSION_DENIED')) {
    return {
      httpStatus: 403,
      code: 'PERMISSION_DENIED',
      message: 'Permission denied by Gemini API. Verify your API key in Settings > Secrets.',
    };
  }

  if (nestedStatusCode === 404 || raw.includes('NOT_FOUND')) {
    return {
      httpStatus: 404,
      code: 'NOT_FOUND',
      message: nestedMessage || 'Requested Gemini model was not found.',
    };
  }

  return {
    httpStatus: 500,
    code: 'UPSTREAM_ERROR',
    message: nestedMessage || fallbackMessage,
  };
}

async function withTransientRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    const parsed = parseGeminiError(err, 'Upstream error');
    const isTransient = parsed.code === 'RATE_LIMIT_TRANSIENT' || (parsed.httpStatus >= 502 && parsed.httpStatus <= 504);
    if (!isTransient) {
      throw err;
    }
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return await fn();
  }
}

async function synthesizeSpeechClip(ai: GoogleGenAI, text: string, voiceName: string) {
  const stylePrompt =
    'Fluent native Arab male classical scholar reciting 7th-century Quraysh Fusha Arabic with precise Makharij al-Huruf, exact tashkeel vowels, calm gravitas, and zero foreign accent.';

  const callTts = (includeSpeechMetadata: boolean) =>
    ai.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            includeSpeechMetadata
              ? {
                  text,
                  speechMetadata: {
                    style: stylePrompt,
                  },
                }
              : {
                  text,
                },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

  return withTransientRetry(async () => {
    try {
      return await callTts(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('speechMetadata')) {
        return await callTts(false);
      }
      throw err;
    }
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  // 0. Server Capabilities Check (Standalone Mode vs Live Gemini Mode)
  app.get('/api/capabilities', (_req, res) => {
    res.json({
      hasGeminiKey: hasUsableGeminiKey(),
      standaloneReady: true,
    });
  });

  // 1. Male Classical Arabic TTS via Gemini 3.8 Flash Lite TTS (auto-falls back to browser speech when unconfigured or quota-limited)
  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const requestedVoice = typeof req.body?.voiceName === 'string' ? req.body.voiceName : 'Charon';
    const voiceName = ALLOWED_MALE_VOICES.has(requestedVoice) ? requestedVoice : 'Charon';

    if (!rawText || rawText.length > 600) {
      res.status(400).json({ error: 'Text must be between 1 and 600 characters.', code: 'BAD_INPUT' });
      return;
    }

    const cacheKey = `${voiceName}:${rawText}`;
    let cached = ttsCache.get(cacheKey);
    if (!cached) {
      const diskHit = readDiskCache(TTS_DISK_DIR, cacheKey);
      if (diskHit) {
        cached = diskHit;
        ttsCache.set(cacheKey, diskHit);
      }
    }

    if (cached) {
      res.json({ audioBase64: cached, mimeType: 'audio/wav', voiceName, cached: true });
      return;
    }

    if (!hasUsableGeminiKey()) {
      res.json({ fallbackMode: 'browser_tts', reason: 'standalone_mode', voiceName });
      return;
    }

    const apiKeyHash = hashCacheKey(process.env.GEMINI_API_KEY || 'missing');
    const forceRetry = req.body?.forceRetry === true;
    if (forceRetry) {
      ttsDailyCooldownByKey.delete(apiKeyHash);
    }
    const cooldownUntil = ttsDailyCooldownByKey.get(apiKeyHash) || 0;
    if (Date.now() < cooldownUntil) {
      res.json({ fallbackMode: 'browser_tts', reason: 'quota_cooldown', voiceName });
      return;
    }

    try {
      // Deduplicate concurrent synthesis calls for the exact same clip
      let inflight = pendingTts.get(cacheKey);
      if (!inflight) {
        inflight = (async () => {
          const ai = getAiClient();
          const response = await synthesizeSpeechClip(ai, rawText, voiceName);
          const audioPart = response.candidates?.[0]?.content?.parts?.find((part) => part.inlineData?.data);
          const base64Audio = audioPart?.inlineData?.data;
          if (!base64Audio) {
            throw new Error('Audio synthesis returned empty data.');
          }
          setTtsCache(cacheKey, base64Audio);
          return base64Audio;
        })();
        pendingTts.set(cacheKey, inflight);
      }

      try {
        const base64Audio = await inflight;
        ttsDailyCooldownByKey.delete(apiKeyHash);
        res.json({ audioBase64: base64Audio, mimeType: 'audio/wav', voiceName, cached: false });
      } finally {
        if (pendingTts.get(cacheKey) === inflight) {
          pendingTts.delete(cacheKey);
        }
      }
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'TTS generation failed.');
      if (parsedErr.code === 'RATE_LIMIT_DAILY') {
        ttsDailyCooldownByKey.set(apiKeyHash, Date.now() + DAILY_COOLDOWN_MS);
      }
      console.warn(`TTS falling back to browser voice [${parsedErr.code}]:`, parsedErr.message);
      res.json({ fallbackMode: 'browser_tts', reason: parsedErr.code, voiceName });
    }
  });

  // 2. Dynamic 3-Letter Arabic Root Morphological Analysis (Gemini AI or Standalone Local Sarf Engine)
  app.post('/api/root-analyze', async (req, res) => {
    const rawRoot = typeof req.body?.root === 'string' ? req.body.root.trim() : '';
    const cleanLetters = rawRoot.replace(/[\s\-·،,ـ\u064B-\u065F]/g, '');

    if (cleanLetters.length < 3 || cleanLetters.length > 4 || !/^[\u0621-\u064A]+$/.test(cleanLetters)) {
      res.status(400).json({ error: 'Please enter 3 valid Arabic root letters (e.g. ص ب ر).' });
      return;
    }

    const cachedRoot = rootAnalyzeCache.get(cleanLetters);
    if (cachedRoot) {
      res.json(cachedRoot);
      return;
    }
    const diskRoot = readDiskCache(ROOT_DISK_DIR, cleanLetters);
    if (diskRoot) {
      try {
        const parsedDisk = JSON.parse(diskRoot) as Record<string, unknown>;
        rootAnalyzeCache.set(cleanLetters, parsedDisk);
        res.json(parsedDisk);
        return;
      } catch {
        // Ignore malformed cache entry
      }
    }

    if (!hasUsableGeminiKey()) {
      res.json(analyzeRootLocally(cleanLetters));
      return;
    }

    try {
      const ai = getAiClient();
      const response = await withTransientRetry(() =>
        ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Analyze the classical Arabic triliteral root "${cleanLetters.split('').join(' - ')}" according to 7th-century Hijazi / Quraysh Fusha morphology (Al-Sarf). Provide exact full Tashkeel (harakat) on every Arabic word and example sentence, avoiding any depictions of living beings in examples (focus on nature, architecture, astronomy, calligraphy, ethics, and wisdom).`,
        config: {
          systemInstruction:
            'You are an authoritative Classical Arabic philologist specializing in 7th-century Quraysh Fusha, Sibawayh grammar, and Ibn Manzur Lisan al-Arab semantics. Always include full, accurate diacritical marks (Tashkeel) on all Arabic words.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              letters: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              translit: { type: Type.STRING },
              coreMeaning: { type: Type.STRING },
              coreMeaningAr: { type: Type.STRING },
              eraNote: { type: Type.STRING },
              eraNoteAr: { type: Type.STRING },
              derivations: {
                type: Type.OBJECT,
                properties: {
                  faala: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  faail: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  mafuul: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  mafal: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  tafiil: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  faeil: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                  istifal: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      transliteration: { type: Type.STRING },
                      meaning: { type: Type.STRING },
                      meaningAr: { type: Type.STRING },
                      exampleArabic: { type: Type.STRING },
                      exampleTranslit: { type: Type.STRING },
                      exampleEnglish: { type: Type.STRING },
                      exampleArabicNote: { type: Type.STRING },
                    },
                  },
                },
              },
            },
          },
        },
        })
      );

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson) as Record<string, unknown>;
      rootAnalyzeCache.set(cleanLetters, parsed);
      writeDiskCache(ROOT_DISK_DIR, cleanLetters, rawJson);
      res.json(parsed);
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'Root analysis failed.');
      console.warn(`Root Analyze using local Sarf engine [${parsedErr.code}]:`, parsedErr.message);
      res.json(analyzeRootLocally(cleanLetters));
    }
  });

  // 3. Systematic Progressive Curriculum Drill Generator
  app.post('/api/systematic-drill', async (req, res) => {
    const stageId = Number(req.body?.stageId ?? 1);
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.slice(0, 120) : '7th-century Quraysh Fusha';

    if (!hasUsableGeminiKey()) {
      res.json({
        drills: generateSystematicDrillsLocally(stageId),
        source: 'local-curriculum-engine',
      });
      return;
    }

    try {
      const stageDescriptions: Record<number, string> = {
        1: 'Stage 1: 7th-Century Hijazi Rasm without dots, consonant Makharij al-Huruf (Dhad, Ayn, Qaf, Ha, Sad, Ta), and distinguishing skeletal tooth shapes.',
        2: 'Stage 2: Classical Triliteral Root Morphology (Al-Jizr wal-Wazn), Form I-X derivations, Ism Fa’il, Ism Maf’ul, Ism Makan, and 7th-century lexical semantics.',
        3: 'Stage 3: Classical I’rab case endings (Raf’ -u, Nasb -a, Jarr -i), V-S-O vs fronted V-O-S rhetorical emphasis, and Inna/Kana governance.',
        4: 'Stage 4: Quraysh Fusha vs 7th-century Arabian tribal dialects (Tamim An’anah, Hudhayl Fahfahah, Tayy Dhu, Himyar Am-), Souk Ukaz idioms, and poetic meter (Tawil, Kamil, Rajaz).',
      };

      const stageContext = stageDescriptions[stageId] || stageDescriptions[1];
      const ai = getAiClient();
      const response = await withTransientRetry(() =>
        ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Generate 3 progressively challenging, historically accurate multiple-choice drills for "${stageContext}". Focus area: ${topic}. Provide full Arabic prompts, vocalized Arabic cues with Tashkeel, 4 Arabic options, 4 English options, and clear explanations in both Arabic and English.`,
        config: {
          systemInstruction:
            'You are designing a rigorous, systematic 7th-century Classical Arabic mastery curriculum. Every Arabic example must carry accurate Harakat (Tashkeel) and reflect authentic Hijazi / Quraysh linguistic scholarship.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              drills: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    promptAr: { type: Type.STRING },
                    promptEn: { type: Type.STRING },
                    arabicCue: { type: Type.STRING },
                    optionsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
                    optionsEn: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctIndex: { type: Type.INTEGER },
                    explanationAr: { type: Type.STRING },
                    explanationEn: { type: Type.STRING },
                  },
                },
              },
            },
          },
        },
        })
      );

      const parsed = JSON.parse((response.text ?? '{"drills":[]}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'Drill generation failed.');
      console.warn(`Systematic Drill using local bank [${parsedErr.code}]:`, parsedErr.message);
      res.json({
        drills: generateSystematicDrillsLocally(stageId),
        source: 'local-curriculum-engine',
      });
    }
  });

  // 4. Classical Arabic Sentence Composition Evaluator
  app.post('/api/evaluate-composition', async (req, res) => {
    const targetPrompt = typeof req.body?.targetPrompt === 'string' ? req.body.targetPrompt.slice(0, 300) : '';
    const userSentence = typeof req.body?.userSentence === 'string' ? req.body.userSentence.trim().slice(0, 400) : '';

    if (!userSentence) {
      res.status(400).json({ error: 'Please write an Arabic sentence to evaluate.' });
      return;
    }

    if (!hasUsableGeminiKey()) {
      res.json(evaluateCompositionLocally(targetPrompt, userSentence));
      return;
    }

    try {
      const ai = getAiClient();
      const response = await withTransientRetry(() =>
        ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Task prompt given to learner: "${targetPrompt}". Learner's Arabic submission: "${userSentence}". Evaluate its grammatical I’rab accuracy, Quraysh Fusha word choice, and morphological soundness.`,
        config: {
          systemInstruction:
            'You are a patient yet exacting 7th-century Hijazi Arabic grammarian. Evaluate the student’s sentence gently and precisely, returning a score (0-100), a fully vocalized classical version (with Tashkeel) preserving their intended meaning, and grammatical feedback in both Arabic and English.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isValidFusha: { type: Type.BOOLEAN },
              score: { type: Type.INTEGER },
              vocalizedRevision: { type: Type.STRING },
              feedbackAr: { type: Type.STRING },
              feedbackEn: { type: Type.STRING },
              irabBreakdownAr: { type: Type.STRING },
              irabBreakdownEn: { type: Type.STRING },
            },
          },
        },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'Evaluation failed.');
      console.warn(`Composition Evaluator using local I'rab analyzer [${parsedErr.code}]:`, parsedErr.message);
      res.json(evaluateCompositionLocally(targetPrompt, userSentence));
    }
  });

  // 5. 7th-Century Hijazi Situational Dialogue Roleplay (Text or Spoken Audio Input)
  app.post('/api/dialogue-turn', async (req, res) => {
    const scenarioContext =
      typeof req.body?.scenarioContext === 'string' ? req.body.scenarioContext.slice(0, 500) : '';
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8) : [];
    let userMessage =
      typeof req.body?.userMessage === 'string' ? req.body.userMessage.trim().slice(0, 400) : '';
    const clientTranscript =
      typeof req.body?.clientTranscript === 'string' ? req.body.clientTranscript.trim().slice(0, 400) : '';
    const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64 : '';
    const rawMimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';
    const baseMimeType = rawMimeType.split(';')[0].trim() || 'audio/webm';

    if (!userMessage && !audioBase64 && !clientTranscript) {
      res.status(400).json({ error: 'Please write or speak an Arabic reply.' });
      return;
    }

    if (!hasUsableGeminiKey()) {
      const resolvedMessage = userMessage || clientTranscript;
      if (!resolvedMessage) {
        res.json({
          transcriptUnavailable: true,
          messageAr:
            'تعذّر تفريغ التسجيل الصوتي تلقائياً في هذا المتصفح بدون خدمة النسخ السحابية. اختر إحدى العبارات المقترحة أعلاه أو اكتب ردّك في خانة النص.',
          messageEn:
            'Automatic voice transcription was not captured in this browser without cloud STT. Tap a suggested phrase above or type your Arabic reply in the box.',
        });
        return;
      }
      res.json(generateLocalDialogueTurn(scenarioContext, history, resolvedMessage));
      return;
    }

    try {
      const ai = getAiClient();

      if (audioBase64) {
        const transcribeRes = await withTransientRetry(() =>
          ai.models.generateContent({
            model: 'gemini-3.5-transcribe',
            contents: {
              parts: [
                {
                  inlineData: {
                    mimeType: baseMimeType,
                    data: audioBase64,
                  },
                },
                {
                  text: 'Transcribe this spoken Classical Arabic learner utterance faithfully using Arabic script with vocalization where clearly articulated. Return only the Arabic words.',
                },
              ],
            },
          })
        );
        const transcribed = (transcribeRes.text ?? '').trim();
        if (!transcribed) {
          res.status(400).json({ error: 'Could not detect clear Arabic speech in the recording. Please speak closer to the microphone.' });
          return;
        }
        userMessage = transcribed;
      }

      if (!userMessage) {
        res.status(400).json({ error: 'Please write or speak an Arabic reply.' });
        return;
      }

      const formattedHistory = history
        .map((turn: { speaker?: string; text?: string }) =>
          `${turn?.speaker === 'scholar' ? 'Scholar' : 'Learner'}: ${String(turn?.text || '').slice(0, 300)}`
        )
        .join('\n');

      const response = await withTransientRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Scenario: "${scenarioContext}"\nRecent Conversation:\n${formattedHistory}\nLearner's latest reply: "${userMessage}"\n\nRespond strictly in character as a welcoming 7th-century Hijazi scholar or Makkahn artisan/merchant using authentic Quraysh Fusha with full Tashkeel (no living-being imagery in metaphors; focus on parchment, reed pens, landmarks, ethics, trade, and knowledge). Also provide gentle I'rab/phrasing coaching on the learner's reply and 2 natural next-turn suggested Arabic replies for the learner.`,
          config: {
            systemInstruction:
              'You are a patient 7th-century Hijazi Arabic conversation partner. Always vocalize every Arabic word with accurate Tashkeel. Keep replies concise (1-2 authentic sentences) so learners can read, listen, and shadow them comfortably.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                learnerTranscript: { type: Type.STRING },
                scholarArabic: { type: Type.STRING },
                scholarTranslit: { type: Type.STRING },
                scholarEnglish: { type: Type.STRING },
                coachingAr: { type: Type.STRING },
                coachingEn: { type: Type.STRING },
                isGoalMet: { type: Type.BOOLEAN },
                suggestedReplies: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      arabic: { type: Type.STRING },
                      english: { type: Type.STRING },
                    },
                  },
                },
              },
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim()) as Record<string, unknown>;
      parsed.learnerTranscript = userMessage;
      res.json(parsed);
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'Dialogue turn failed.');
      console.warn(`Dialogue Turn using local engine [${parsedErr.code}]:`, parsedErr.message);
      const fallbackMessage = userMessage || clientTranscript;
      if (!fallbackMessage) {
        res.json({
          transcriptUnavailable: true,
          messageAr:
            'تعذّر تفريغ التسجيل الصوتي حالياً. يمكنك استخدام العبارات المقترحة أو كتابة ردّك في خانة النص.',
          messageEn:
            'Voice transcription is temporarily unavailable. Use the suggested replies or type your Arabic reply in the box.',
        });
        return;
      }
      res.json(generateLocalDialogueTurn(scenarioContext, history, fallbackMessage));
    }
  });

  // 6. Spoken Pronunciation & Makharij Evaluator (Microphone Recording -> Transcribe -> Analyze)
  app.post('/api/evaluate-speech', async (req, res) => {
    const targetArabic =
      typeof req.body?.targetArabic === 'string' ? req.body.targetArabic.trim().slice(0, 400) : '';
    const focusSkill =
      typeof req.body?.focusSkill === 'string' ? req.body.focusSkill.trim().slice(0, 200) : "Makharij and I'rab endings";
    const audioBase64 = typeof req.body?.audioBase64 === 'string' ? req.body.audioBase64 : '';
    const clientTranscript =
      typeof req.body?.clientTranscript === 'string' ? req.body.clientTranscript.trim().slice(0, 400) : '';
    const rawMimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : 'audio/webm';
    const baseMimeType = rawMimeType.split(';')[0].trim() || 'audio/webm';

    if (!targetArabic || (!audioBase64 && !clientTranscript)) {
      res.status(400).json({ error: 'Target Arabic phrase and recorded audio are required.' });
      return;
    }

    if (!hasUsableGeminiKey()) {
      if (clientTranscript) {
        res.json(evaluateSpeechLocally(targetArabic, clientTranscript, focusSkill));
        return;
      }
      res.json({
        selfCompareOnly: true,
        messageAr:
          'تم حفظ تسجيلك الصوتي محلياً بنجاح! اضغط «١. استمع للنموذج» ثم «استمع لتسجيلك للمقارنة» لمراجعة مخارج الحروف وأواخر الإعراب ذاتياً.',
        messageEn:
          'Your voice recording was saved locally! Play "1. Hear Model" and "Hear Your Recording" side by side to compare your Makhārij and case endings.',
      });
      return;
    }

    try {
      const ai = getAiClient();

      // Step 1: Faithfully transcribe spoken Arabic audio via Gemini 3.5 Transcribe
      const transcribeRes = await withTransientRetry(() =>
        ai.models.generateContent({
          model: 'gemini-3.5-transcribe',
          contents: {
            parts: [
              {
                inlineData: {
                  mimeType: baseMimeType,
                  data: audioBase64,
                },
              },
              {
                text: `Listen carefully to the learner reciting Classical Arabic. Target reference text: "${targetArabic}". Transcribe ONLY what was actually spoken (do not copy missing words or missed final case endings). Include Arabic diacritics (Tashkeel) where pronounced.`,
              },
            ],
          },
        })
      );

      const heardArabic = (transcribeRes.text ?? '').trim();
      if (!heardArabic) {
        if (clientTranscript) {
          res.json(evaluateSpeechLocally(targetArabic, clientTranscript, focusSkill));
          return;
        }
        res.json({
          selfCompareOnly: true,
          messageAr:
            'تم حفظ تسجيلك محلياً. استخدم زري الاستماع للنموذج ولتسجيلك للمقارنة، أو أعد التسجيل بصوت أقرب إلى الميكروفون.',
          messageEn:
            'Your recording is ready for self-comparison. Use Hear Model and Hear Your Recording side by side, or record closer to the microphone.',
        });
        return;
      }

      // Step 2: Philological comparison between target and actual spoken transcription
      const evalRes = await withTransientRetry(() =>
        ai.models.generateContent({
          model: 'gemini-4-hydrogen',
          contents: `Target Classical Arabic phrase: "${targetArabic}"\nFocus area: "${focusSkill}"\nActual transcribed speech from learner: "${heardArabic}"\n\nCompare the actual spoken transcription to the target phrase. Check whether letters with distinct Hijazi Makharij (such as ض، ق، ع، ح، ص، ط) and final I'rab vowels (-u, -a, -i) were preserved or dropped. Score 0-100 and give constructive encouragement and a concrete phonetic tip in both Arabic and English.`,
          config: {
            systemInstruction:
              'You are an encouraging, precise Classical Arabic phonetics (Tajwid/Makharij) and Quraysh Fusha instructor. Grade fairly: small vowel transcription differences should not result in harsh zeros if consonants and meaning are right, while dropped endings or confused emphatics should be gently pointed out.',
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                accuracyScore: { type: Type.INTEGER },
                makharijMatch: { type: Type.BOOLEAN },
                irabPreserved: { type: Type.BOOLEAN },
                feedbackAr: { type: Type.STRING },
                feedbackEn: { type: Type.STRING },
                tipAr: { type: Type.STRING },
                tipEn: { type: Type.STRING },
              },
            },
          },
        })
      );

      const parsed = JSON.parse((evalRes.text ?? '{}').trim()) as Record<string, unknown>;
      parsed.heardArabic = heardArabic;
      res.json(parsed);
    } catch (err: unknown) {
      const parsedErr = parseGeminiError(err, 'Speech evaluation failed.');
      console.warn(`Speech Evaluation using local phonetic engine [${parsedErr.code}]:`, parsedErr.message);
      if (clientTranscript) {
        res.json(evaluateSpeechLocally(targetArabic, clientTranscript, focusSkill));
        return;
      }
      res.json({
        selfCompareOnly: true,
        messageAr:
          'تم حفظ تسجيلك الصوتي محلياً بنجاح! اضغط «١. استمع للنموذج» ثم «استمع لتسجيلك للمقارنة» لمراجعة مخارج الحروف وأواخر الإعراب ذاتياً.',
        messageEn:
          'Your voice recording was saved locally! Play "1. Hear Model" and "Hear Your Recording" side by side to compare your Makhārij and case endings.',
      });
    }
  });

  // Vite dev middleware or static production serving
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bayan Quraysh server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
