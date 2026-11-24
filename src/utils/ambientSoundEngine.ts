// Procedural Non-Musical Arabian Cultural Ambient Sounds & White Noise Engine
// Generates natural desert wind, campfire embers, oasis water flow, and warm night brown noise
// strictly using Web Audio API noise buffers & filters (zero musical instruments or melodies).

export type AmbientSceneId =
  | 'off'
  | 'desert-wind'
  | 'majlis-fire'
  | 'oasis-spring'
  | 'hijaz-night';

export interface AmbientSceneMeta {
  id: Exclude<AmbientSceneId, 'off'>;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export const AMBIENT_SCENES: AmbientSceneMeta[] = [
  {
    id: 'desert-wind',
    titleAr: 'رياح النفود',
    titleEn: 'Desert Wind',
    descAr: 'حفيف النسيم فوق كثبان الحجاز (ضوضاء وردية)',
    descEn: 'Soft wind gliding across Hijazi sand dunes (filtered pink noise)',
  },
  {
    id: 'majlis-fire',
    titleAr: 'موقد المجلس والجمر',
    titleEn: 'Majlis Hearth',
    descAr: 'طقطقة الجمر الدافئ في مجالس الضيافة العربية',
    descEn: 'Warm crackling acacia embers in a traditional Arabian hearth',
  },
  {
    id: 'oasis-spring',
    titleAr: 'عين الوادي والواحة',
    titleEn: 'Oasis Spring',
    descAr: 'خرير عينٍ عذبة تجري في وادي الطائف والعُلا',
    descEn: 'Gentle bubbling desert spring flowing through a rocky wadi',
  },
  {
    id: 'hijaz-night',
    titleAr: 'سكينة ليل الحجاز',
    titleEn: 'Hijaz Night',
    descAr: 'ضوضاء بنّية هادئة للتركيز العميق والحفظ والمطالعة',
    descEn: 'Deep warm brown noise for calm reading & uninterrupted study',
  },
];

const SCENE_STORAGE_KEY = 'bayan_ambient_scene';
const VOLUME_STORAGE_KEY = 'bayan_ambient_volume';

let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let activeCleanup: (() => void) | null = null;

let currentScene: AmbientSceneId = 'off';
let currentVolume: number = (() => {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(VOLUME_STORAGE_KEY) : null;
    const parsed = raw ? Number(raw) : NaN;
    if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 1) {
      return parsed;
    }
  } catch {
    // Ignore storage read errors
  }
  return 0.35;
})();

const listeners = new Set<(state: { scene: AmbientSceneId; volume: number }) => void>();

function notifyListeners() {
  const snapshot = { scene: currentScene, volume: currentVolume };
  listeners.forEach((fn) => fn(snapshot));
}

export function subscribeAmbientSound(
  cb: (state: { scene: AmbientSceneId; volume: number }) => void
): () => void {
  listeners.add(cb);
  cb({ scene: currentScene, volume: currentVolume });
  return () => {
    listeners.delete(cb);
  };
}

export function getAmbientState(): { scene: AmbientSceneId; volume: number } {
  return { scene: currentScene, volume: currentVolume };
}

export function getSavedPreferredAmbientScene(): Exclude<AmbientSceneId, 'off'> {
  try {
    const raw = typeof window !== 'undefined' ? window.localStorage.getItem(SCENE_STORAGE_KEY) : null;
    if (
      raw === 'desert-wind' ||
      raw === 'majlis-fire' ||
      raw === 'oasis-spring' ||
      raw === 'hijaz-night'
    ) {
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return 'desert-wind';
}

function ensureAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    ctx = new AudioContextClass();
  }
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.connect(ctx.destination);
  }
  return ctx;
}

function createPinkNoiseBuffer(audioCtx: AudioContext, seconds = 6): AudioBuffer {
  const bufferSize = Math.floor(audioCtx.sampleRate * seconds);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = buffer.getChannelData(0);
  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
    b6 = white * 0.115926;
  }
  return buffer;
}

function createBrownNoiseBuffer(audioCtx: AudioContext, seconds = 6): AudioBuffer {
  const bufferSize = Math.floor(audioCtx.sampleRate * seconds);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    lastOut = (lastOut + 0.02 * white) / 1.02;
    output[i] = lastOut * 2.2;
  }
  return buffer;
}

function createWhiteNoiseBuffer(audioCtx: AudioContext, seconds = 4): AudioBuffer {
  const bufferSize = Math.floor(audioCtx.sampleRate * seconds);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const output = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    output[i] = (Math.random() * 2 - 1) * 0.35;
  }
  return buffer;
}

function buildSceneGraph(
  audioCtx: AudioContext,
  targetGain: GainNode,
  scene: Exclude<AmbientSceneId, 'off'>
): () => void {
  const nodesToStop: Array<{ stop: () => void }> = [];
  const nodesToDisconnect: AudioNode[] = [];
  const timers: number[] = [];

  const sceneGain = audioCtx.createGain();
  sceneGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
  sceneGain.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.5);
  sceneGain.connect(targetGain);
  nodesToDisconnect.push(sceneGain);

  if (scene === 'desert-wind') {
    const src1 = audioCtx.createBufferSource();
    src1.buffer = createPinkNoiseBuffer(audioCtx, 7);
    src1.loop = true;

    const filter1 = audioCtx.createBiquadFilter();
    filter1.type = 'bandpass';
    filter1.frequency.setValueAtTime(280, audioCtx.currentTime);
    filter1.Q.setValueAtTime(1.6, audioCtx.currentTime);

    const lfo1 = audioCtx.createOscillator();
    lfo1.type = 'sine';
    lfo1.frequency.setValueAtTime(0.09, audioCtx.currentTime);
    const lfoGain1 = audioCtx.createGain();
    lfoGain1.gain.setValueAtTime(140, audioCtx.currentTime);
    lfo1.connect(lfoGain1);
    lfoGain1.connect(filter1.frequency);

    const layerGain1 = audioCtx.createGain();
    layerGain1.gain.setValueAtTime(0.75, audioCtx.currentTime);

    src1.connect(filter1);
    filter1.connect(layerGain1);
    layerGain1.connect(sceneGain);

    // Secondary airy dune whisper
    const src2 = audioCtx.createBufferSource();
    src2.buffer = createPinkNoiseBuffer(audioCtx, 5);
    src2.loop = true;

    const filter2 = audioCtx.createBiquadFilter();
    filter2.type = 'bandpass';
    filter2.frequency.setValueAtTime(640, audioCtx.currentTime);
    filter2.Q.setValueAtTime(2.4, audioCtx.currentTime);

    const lfo2 = audioCtx.createOscillator();
    lfo2.type = 'sine';
    lfo2.frequency.setValueAtTime(0.055, audioCtx.currentTime);
    const lfoGain2 = audioCtx.createGain();
    lfoGain2.gain.setValueAtTime(180, audioCtx.currentTime);
    lfo2.connect(lfoGain2);
    lfoGain2.connect(filter2.frequency);

    const layerGain2 = audioCtx.createGain();
    layerGain2.gain.setValueAtTime(0.28, audioCtx.currentTime);

    src2.connect(filter2);
    filter2.connect(layerGain2);
    layerGain2.connect(sceneGain);

    src1.start();
    src2.start();
    lfo1.start();
    lfo2.start();
    nodesToStop.push(src1, src2, lfo1, lfo2);
    nodesToDisconnect.push(filter1, lfoGain1, layerGain1, filter2, lfoGain2, layerGain2);
  } else if (scene === 'majlis-fire') {
    // Deep warm ember bed
    const bedSrc = audioCtx.createBufferSource();
    bedSrc.buffer = createBrownNoiseBuffer(audioCtx, 6);
    bedSrc.loop = true;

    const bedFilter = audioCtx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.setValueAtTime(210, audioCtx.currentTime);

    const bedGain = audioCtx.createGain();
    bedGain.gain.setValueAtTime(0.72, audioCtx.currentTime);

    bedSrc.connect(bedFilter);
    bedFilter.connect(bedGain);
    bedGain.connect(sceneGain);
    bedSrc.start();
    nodesToStop.push(bedSrc);
    nodesToDisconnect.push(bedFilter, bedGain);

    // Organic wood crackle impulses (non-musical acoustic pops)
    const crackleBuffer = createWhiteNoiseBuffer(audioCtx, 0.08);
    const scheduleCrackle = () => {
      if (!ctx || ctx.state !== 'running') return;
      const now = ctx.currentTime;
      const burst = ctx.createBufferSource();
      burst.buffer = crackleBuffer;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1100 + Math.random() * 2200, now);
      bp.Q.setValueAtTime(2.5 + Math.random() * 3, now);

      const g = ctx.createGain();
      const peak = 0.05 + Math.random() * 0.14;
      const dur = 0.014 + Math.random() * 0.032;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(peak, now + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      burst.connect(bp);
      bp.connect(g);
      g.connect(sceneGain);

      burst.start(now, Math.random() * 0.04, dur);
    };

    const tick = () => {
      scheduleCrackle();
      if (Math.random() > 0.65) {
        const subTimer = window.setTimeout(scheduleCrackle, 40 + Math.random() * 90);
        timers.push(subTimer);
      }
      const nextMs = 130 + Math.random() * 520;
      const mainTimer = window.setTimeout(tick, nextMs);
      timers.push(mainTimer);
    };
    timers.push(window.setTimeout(tick, 120));
  } else if (scene === 'oasis-spring') {
    // Gentle flowing stream base
    const streamSrc = audioCtx.createBufferSource();
    streamSrc.buffer = createPinkNoiseBuffer(audioCtx, 6);
    streamSrc.loop = true;

    const streamFilter = audioCtx.createBiquadFilter();
    streamFilter.type = 'bandpass';
    streamFilter.frequency.setValueAtTime(580, audioCtx.currentTime);
    streamFilter.Q.setValueAtTime(0.7, audioCtx.currentTime);

    const streamLfo = audioCtx.createOscillator();
    streamLfo.type = 'sine';
    streamLfo.frequency.setValueAtTime(0.16, audioCtx.currentTime);
    const streamLfoGain = audioCtx.createGain();
    streamLfoGain.gain.setValueAtTime(120, audioCtx.currentTime);
    streamLfo.connect(streamLfoGain);
    streamLfoGain.connect(streamFilter.frequency);

    const streamGain = audioCtx.createGain();
    streamGain.gain.setValueAtTime(0.55, audioCtx.currentTime);

    streamSrc.connect(streamFilter);
    streamFilter.connect(streamGain);
    streamGain.connect(sceneGain);

    // Soft water ripple shimmer
    const rippleSrc = audioCtx.createBufferSource();
    rippleSrc.buffer = createPinkNoiseBuffer(audioCtx, 5);
    rippleSrc.loop = true;
    const rippleFilter = audioCtx.createBiquadFilter();
    rippleFilter.type = 'bandpass';
    rippleFilter.frequency.setValueAtTime(1450, audioCtx.currentTime);
    rippleFilter.Q.setValueAtTime(1.8, audioCtx.currentTime);
    const rippleGain = audioCtx.createGain();
    rippleGain.gain.setValueAtTime(0.22, audioCtx.currentTime);

    rippleSrc.connect(rippleFilter);
    rippleFilter.connect(rippleGain);
    rippleGain.connect(sceneGain);

    streamSrc.start();
    rippleSrc.start();
    streamLfo.start();
    nodesToStop.push(streamSrc, rippleSrc, streamLfo);
    nodesToDisconnect.push(streamFilter, streamLfoGain, streamGain, rippleFilter, rippleGain);
  } else {
    // hijaz-night: deep calm brown noise sanctuary
    const nightSrc = audioCtx.createBufferSource();
    nightSrc.buffer = createBrownNoiseBuffer(audioCtx, 7);
    nightSrc.loop = true;

    const lowpass = audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(260, audioCtx.currentTime);

    const nightGain = audioCtx.createGain();
    nightGain.gain.setValueAtTime(0.85, audioCtx.currentTime);

    nightSrc.connect(lowpass);
    lowpass.connect(nightGain);
    nightGain.connect(sceneGain);
    nightSrc.start();
    nodesToStop.push(nightSrc);
    nodesToDisconnect.push(lowpass, nightGain);
  }

  return () => {
    timers.forEach((id) => window.clearTimeout(id));
    try {
      const now = audioCtx.currentTime;
      sceneGain.gain.cancelScheduledValues(now);
      sceneGain.gain.setValueAtTime(sceneGain.gain.value, now);
      sceneGain.gain.linearRampToValueAtTime(0.0001, now + 0.2);
    } catch {
      // Ignore fade cleanup error
    }
    window.setTimeout(() => {
      nodesToStop.forEach((n) => {
        try {
          n.stop();
        } catch {
          // Ignore already stopped
        }
      });
      nodesToDisconnect.forEach((n) => {
        try {
          n.disconnect();
        } catch {
          // Ignore disconnect errors
        }
      });
    }, 240);
  };
}

export function setAmbientScene(scene: AmbientSceneId): void {
  if (scene === currentScene) return;

  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  currentScene = scene;

  if (scene === 'off') {
    if (ctx && masterGain) {
      try {
        masterGain.gain.cancelScheduledValues(ctx.currentTime);
        masterGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2);
      } catch {
        // Ignore fade errors
      }
    }
    notifyListeners();
    return;
  }

  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SCENE_STORAGE_KEY, scene);
    }
  } catch {
    // Ignore storage write errors
  }

  const audioCtx = ensureAudioContext();
  if (!audioCtx || !masterGain) {
    currentScene = 'off';
    notifyListeners();
    return;
  }

  masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
  masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
  masterGain.gain.linearRampToValueAtTime(currentVolume, audioCtx.currentTime + 0.35);

  activeCleanup = buildSceneGraph(audioCtx, masterGain, scene);
  notifyListeners();
}

export function setAmbientVolume(volume: number): void {
  const clamped = Math.max(0, Math.min(1, volume));
  currentVolume = clamped;
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(VOLUME_STORAGE_KEY, String(clamped));
    }
  } catch {
    // Ignore storage write errors
  }

  if (ctx && masterGain && currentScene !== 'off') {
    try {
      masterGain.gain.cancelScheduledValues(ctx.currentTime);
      masterGain.gain.linearRampToValueAtTime(clamped, ctx.currentTime + 0.08);
    } catch {
      // Ignore gain update errors
    }
  }
  notifyListeners();
}
