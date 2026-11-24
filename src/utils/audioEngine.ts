// Server-backed Gemini Male Classical Arabic Voice (Charon / Fenrir / Puck)
// Plus persistent IndexedDB caching, Maqam Hijaz Oud harmonics & Duff rhythm beats.

import { findStaticAudioEntry } from '../data/staticAudioManifest';

export type MaleVoiceId = 'Charon' | 'Fenrir' | 'Puck' | 'BrowserArabic';
export type PlaybackSpeed = 0.75 | 1;

export interface AudioErrorInfo {
  code: string;
  messageAr: string;
  messageEn: string;
  failedText?: string;
  retryAfterSeconds?: number;
}

const DAILY_BLOCK_SESSION_KEY = 'bayan_tts_daily_blocked_until';
const SPEED_STORAGE_KEY = 'bayan_tts_speed';

let audioCtx: AudioContext | null = null;
let activeHtmlAudio: HTMLAudioElement | null = null;
let selectedMaleVoice: MaleVoiceId = 'Charon';
let selectedPlaybackSpeed: PlaybackSpeed = (() => {
  try {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(SPEED_STORAGE_KEY) : null;
    return saved === '0.75' ? 0.75 : 1;
  } catch {
    return 1;
  }
})();

const clientWavCache = new Map<string, string>();
const pendingTtsRequests = new Map<string, Promise<string>>();
const missingStaticAudioPaths = new Set<string>();

const speakingListeners = new Set<(isSpeaking: boolean) => void>();
const errorListeners = new Set<(err: AudioErrorInfo | null) => void>();

function notifySpeaking(speaking: boolean) {
  speakingListeners.forEach((fn) => fn(speaking));
}

function notifyError(err: AudioErrorInfo | null) {
  errorListeners.forEach((fn) => fn(err));
}

export function clearAudioError(): void {
  notifyError(null);
}

function isDailyQuotaBlockedLocally(): boolean {
  try {
    const raw = sessionStorage.getItem(DAILY_BLOCK_SESSION_KEY);
    if (!raw) return false;
    return Date.now() < Number(raw);
  } catch {
    return false;
  }
}

function setDailyQuotaBlockedLocally(blocked: boolean): void {
  try {
    if (blocked) {
      sessionStorage.setItem(DAILY_BLOCK_SESSION_KEY, String(Date.now() + 10 * 60 * 1000));
    } else {
      sessionStorage.removeItem(DAILY_BLOCK_SESSION_KEY);
    }
  } catch {
    // Ignore sessionStorage errors
  }
}

export function setMaleVoice(voice: MaleVoiceId): void {
  selectedMaleVoice = voice;
}

export function getMaleVoice(): MaleVoiceId {
  return selectedMaleVoice;
}

export function setPlaybackSpeed(speed: PlaybackSpeed): void {
  selectedPlaybackSpeed = speed;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SPEED_STORAGE_KEY, String(speed));
    }
  } catch {
    // Ignore storage errors
  }
  if (activeHtmlAudio) {
    activeHtmlAudio.playbackRate = speed;
  }
}

export function getPlaybackSpeed(): PlaybackSpeed {
  return selectedPlaybackSpeed;
}

export function subscribeAudioStatus(
  onSpeaking: (speaking: boolean) => void,
  onError: (err: AudioErrorInfo | null) => void
): () => void {
  speakingListeners.add(onSpeaking);
  errorListeners.add(onError);
  return () => {
    speakingListeners.delete(onSpeaking);
    errorListeners.delete(onError);
  };
}

// Lightweight persistent IndexedDB cache for synthesized WAV data URLs
const IDB_NAME = 'bayan_quraysh_audio_v1';
const IDB_STORE = 'clips';
const MAX_IDB_CLIPS = 60;

function openAudioDb(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readIdbClip(key: string): Promise<string | null> {
  const db = await openAudioDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as { key: string; dataUrl: string } | undefined;
        resolve(record?.dataUrl ?? null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function writeIdbClip(key: string, dataUrl: string): Promise<void> {
  const db = await openAudioDb();
  if (!db) return;
  try {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    const store = tx.objectStore(IDB_STORE);
    store.put({ key, dataUrl, savedAt: Date.now() });

    const countReq = store.count();
    countReq.onsuccess = () => {
      if (countReq.result > MAX_IDB_CLIPS) {
        const keysReq = store.getAllKeys();
        keysReq.onsuccess = () => {
          const toDelete = keysReq.result.slice(0, countReq.result - MAX_IDB_CLIPS);
          toDelete.forEach((k) => store.delete(k));
        };
      }
    };
  } catch {
    // Ignore storage quota errors
  }
}

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

// Maqam Hijaz scale frequencies (D4, Eb4, F#4, G4, A4, Bb4, C#5, D5)
const HIJAZ_SCALE = [293.66, 311.13, 369.99, 392.0, 440.0, 466.16, 554.37, 587.33];

export function playOudPluck(noteIndex = 0, duration = 0.45): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freq = HIJAZ_SCALE[((noteIndex % HIJAZ_SCALE.length) + HIJAZ_SCALE.length) % HIJAZ_SCALE.length];

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(freq, now);

  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2000, now);
  filter.frequency.exponentialRampToValueAtTime(420, now + duration);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.09, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

export function playDuffBeat(kind: 'heavy' | 'light' | 'accent'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  if (kind === 'heavy') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.16);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
  } else if (kind === 'accent') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(130, now + 0.08);
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  }

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.24);
}

export function playToneFeedback(correct: boolean): void {
  if (correct) {
    playOudPluck(0, 0.32);
    setTimeout(() => playOudPluck(2, 0.36), 90);
    setTimeout(() => playOudPluck(4, 0.45), 180);
  } else {
    playOudPluck(1, 0.26);
    setTimeout(() => playOudPluck(0, 0.36), 120);
  }
}

function playDataUrlAudio(dataUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (activeHtmlAudio) {
      activeHtmlAudio.pause();
      activeHtmlAudio = null;
    }
    const audio = new Audio(dataUrl);
    audio.playbackRate = selectedPlaybackSpeed;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = true;
    }
    activeHtmlAudio = audio;
    audio.onended = () => {
      notifySpeaking(false);
      resolve();
    };
    audio.onerror = () => {
      notifySpeaking(false);
      reject(new Error('Audio playback failed.'));
    };
    audio.play().catch((err) => {
      notifySpeaking(false);
      reject(err);
    });
  });
}

function formatServerAudioError(
  status: number,
  code: string | undefined,
  rawError: string | undefined,
  failedText: string,
  retryAfterSeconds?: number
): AudioErrorInfo {
  if (status === 429 || code === 'RATE_LIMIT_DAILY') {
    if (code === 'RATE_LIMIT_TRANSIENT') {
      return {
        code: 'RATE_LIMIT_TRANSIENT',
        failedText,
        retryAfterSeconds,
        messageAr:
          'تم بلوغ الحد اللحظي لطلبات النطق الصوتي. انتظر بضع ثوانٍ ثم أعد المحاولة.',
        messageEn:
          'Temporary TTS rate limit reached. Please wait a few seconds and try again.',
      };
    }
    return {
      code: 'RATE_LIMIT_DAILY',
      failedText,
      retryAfterSeconds,
      messageAr:
        'استُنفدت الحصة اليومية المجانية لصوت Gemini العربي (١٠ طلبات يومياً على الباقة المجانية). لرفع الحصة اليومية، اختر مفتاح API مفعّلاً للفوترة من «الإعدادات ← الأسرار» (Settings > Secrets). تظل المقاطع المسموعة مسبقاً متاحة من الذاكرة المحلية دون استهلاك الحصة.',
      messageEn:
        'Free-tier daily quota for Gemini Arabic TTS (10 requests/day) has been reached. To increase quota, select a billing-enabled API key in Settings > Secrets. Previously played clips remain cached locally.',
    };
  }

  if (status === 400 || status === 403 || code === 'API_KEY_INVALID' || code === 'PERMISSION_DENIED' || code === 'MISSING_API_KEY') {
    return {
      code: code || 'API_KEY_INVALID',
      failedText,
      messageAr:
        'تعذّر التحقق من مفتاح Gemini API أو صلاحيته. يُرجى مراجعة المفتاح في «الإعدادات ← الأسرار» (Settings > Secrets).',
      messageEn:
        'Gemini API key is missing, invalid, or lacks permission. Please verify it in Settings > Secrets.',
    };
  }

  return {
    code: code || 'UPSTREAM_ERROR',
    failedText,
    messageAr: rawError || 'تعذّر توليد النطق العربي عبر الخادم. يُرجى المحاولة مجدداً.',
    messageEn: rawError || 'Unable to synthesize Arabic speech right now. Please try again.',
  };
}

/**
 * Browser Web Speech API Arabic voice synthesis (used explicitly or seamlessly
 * when standalone mode is active or Gemini TTS quota is reached).
 */
export function speakWithBrowserFallback(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  const cleanText = text.trim();
  if (!cleanText) return false;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ar-SA';
    utterance.rate = selectedPlaybackSpeed === 0.75 ? 0.68 : 0.9;
    utterance.pitch = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const arabicVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('ar'));
    const preferredMale = arabicVoices.find((v) =>
      /(majed|tarik|maged|naayf|hamed|male|standard-b|standard-c|wavenet-b|wavenet-c)/i.test(v.name)
    );
    const chosenVoice = preferredMale || arabicVoices[0];
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }
    notifySpeaking(true);
    utterance.onend = () => notifySpeaking(false);
    utterance.onerror = () => notifySpeaking(false);
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    notifySpeaking(false);
    return false;
  }
}

export async function retryGeminiTts(text?: string): Promise<void> {
  setDailyQuotaBlockedLocally(false);
  notifyError(null);
  if (selectedMaleVoice === 'BrowserArabic') {
    selectedMaleVoice = 'Charon';
  }
  if (text && text.trim()) {
    await speakArabic(text, 0, true);
  }
}

export async function speakArabic(
  text: string,
  fallbackNoteIndex = 0,
  forceRetry = false
): Promise<void> {
  const cleanText = text.trim();
  if (!cleanText) return;

  playOudPluck(fallbackNoteIndex, 0.3);
  notifyError(null);

  if (selectedMaleVoice === 'BrowserArabic') {
    speakWithBrowserFallback(cleanText);
    return;
  }

  notifySpeaking(true);

  const cacheKey = `${selectedMaleVoice}:${cleanText}`;
  const memCachedUrl = clientWavCache.get(cacheKey);
  if (memCachedUrl) {
    try {
      await playDataUrlAudio(memCachedUrl);
      return;
    } catch {
      clientWavCache.delete(cacheKey);
    }
  }

  const idbCachedUrl = await readIdbClip(cacheKey);
  if (idbCachedUrl) {
    clientWavCache.set(cacheKey, idbCachedUrl);
    try {
      await playDataUrlAudio(idbCachedUrl);
      return;
    } catch {
      // Fallback to fetching fresh audio if stored URL failed
    }
  }

  // Check pre-cached static WAV audio manifest before hitting server TTS
  const staticEntry = findStaticAudioEntry(cleanText, selectedMaleVoice);
  if (staticEntry && !missingStaticAudioPaths.has(staticEntry.publicPath)) {
    try {
      const staticRes = await fetch(staticEntry.publicPath);
      const contentType = (staticRes.headers.get('content-type') || '').toLowerCase();
      if (staticRes.ok && contentType.startsWith('audio/')) {
        const staticBlob = await staticRes.blob();
        if (staticBlob.size > 100) {
          const objectUrl = URL.createObjectURL(staticBlob);
          clientWavCache.set(cacheKey, objectUrl);
          await playDataUrlAudio(objectUrl);
          return;
        }
      }
      missingStaticAudioPaths.add(staticEntry.publicPath);
    } catch {
      missingStaticAudioPaths.add(staticEntry.publicPath);
    }
  }

  if (!forceRetry && isDailyQuotaBlockedLocally()) {
    const spoke = speakWithBrowserFallback(cleanText);
    if (!spoke) {
      notifySpeaking(false);
      notifyError(formatServerAudioError(429, 'RATE_LIMIT_DAILY', undefined, cleanText));
    }
    return;
  }

  try {
    let requestPromise = pendingTtsRequests.get(cacheKey);
    if (!requestPromise) {
      requestPromise = (async () => {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: cleanText,
            voiceName: selectedMaleVoice,
            forceRetry,
          }),
        });

        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          fallbackMode?: string;
          reason?: string;
          error?: string;
          code?: string;
          retryAfterSeconds?: number;
        };

        if (res.ok && data.fallbackMode === 'browser_tts') {
          if (data.reason === 'RATE_LIMIT_DAILY' || data.reason === 'quota_cooldown') {
            setDailyQuotaBlockedLocally(true);
          }
          return '__BROWSER_TTS__';
        }

        if (!res.ok || !data.audioBase64) {
          if (data.code === 'RATE_LIMIT_DAILY') {
            setDailyQuotaBlockedLocally(true);
          }
          const structuredErr = formatServerAudioError(
            res.status,
            data.code,
            data.error,
            cleanText,
            data.retryAfterSeconds
          );
          throw structuredErr;
        }

        setDailyQuotaBlockedLocally(false);
        const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        if (clientWavCache.size >= 80) {
          const oldest = clientWavCache.keys().next().value;
          if (oldest) clientWavCache.delete(oldest);
        }
        clientWavCache.set(cacheKey, dataUrl);
        void writeIdbClip(cacheKey, dataUrl);
        return dataUrl;
      })();
      pendingTtsRequests.set(cacheKey, requestPromise);
    }

    let resolvedUrl: string;
    try {
      resolvedUrl = await requestPromise;
    } finally {
      if (pendingTtsRequests.get(cacheKey) === requestPromise) {
        pendingTtsRequests.delete(cacheKey);
      }
    }

    if (resolvedUrl === '__BROWSER_TTS__') {
      const spoke = speakWithBrowserFallback(cleanText);
      if (!spoke) {
        notifySpeaking(false);
      }
      return;
    }

    await playDataUrlAudio(resolvedUrl);
  } catch (err: unknown) {
    // Attempt automatic device voice fallback before surfacing an error
    const spoke = speakWithBrowserFallback(cleanText);
    if (spoke) {
      return;
    }

    notifySpeaking(false);
    if (
      err &&
      typeof err === 'object' &&
      'messageAr' in err &&
      'messageEn' in err
    ) {
      notifyError(err as AudioErrorInfo);
    } else {
      const fallbackMsg = err instanceof Error ? err.message : 'Unable to play Arabic voice.';
      notifyError({
        code: 'NETWORK_ERROR',
        failedText: cleanText,
        messageAr: `تعذّر الاتصال بخدمة النطق الصوتي (${fallbackMsg}).`,
        messageEn: fallbackMsg,
      });
    }
  }
}
