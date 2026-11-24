import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Eye,
  Headphones,
  Loader2,
  MessageSquare,
  Mic,
  Play,
  Send,
  Square,
  Volume2,
} from 'lucide-react';
import {
  DIALOGUE_SCENARIOS,
  DICTATION_DRILLS,
  SPEECH_DRILLS,
} from '../data/immersionCurriculum';
import { playOudPluck, playToneFeedback, speakArabic } from '../utils/audioEngine';
import { UILang } from '../i18n/translations';

interface ImmersionConverseStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'immersion', percent: number) => void;
}

type ImmersionMode = 'dialogue' | 'dictation' | 'speech';

interface DialogueMessage {
  id: string;
  speaker: 'scholar' | 'learner';
  arabic: string;
  translit?: string;
  english?: string;
  coachingAr?: string;
  coachingEn?: string;
}

interface SpeechEvalResult {
  heardArabic: string;
  accuracyScore: number;
  makharijMatch: boolean;
  irabPreserved: boolean;
  feedbackAr: string;
  feedbackEn: string;
  tipAr: string;
  tipEn: string;
}

function stripTashkeel(input: string): string {
  return input
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[.,،؛؟!«»"']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Failed to read recorded audio.'));
    reader.readAsDataURL(blob);
  });
}

interface SpeechRecognitionResultEventLike {
  results: {
    length: number;
    [index: number]: {
      0: { transcript: string };
    };
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionResultEventLike) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function createArabicSpeechRecognizer(): SpeechRecognitionLike | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const Ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Ctor) return null;
  try {
    const rec = new Ctor();
    rec.lang = 'ar-SA';
    rec.continuous = true;
    rec.interimResults = false;
    return rec;
  } catch {
    return null;
  }
}

export function ImmersionConverseStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: ImmersionConverseStudioProps) {
  const [mode, setMode] = useState<ImmersionMode>('dialogue');
  const [completedActivityIds, setCompletedActivityIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bayan_immersion_completed');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Mode 1 (Order Step 2a): Situational Dialogue Roleplay state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const scenario = DIALOGUE_SCENARIOS[scenarioIdx];
  const [messages, setMessages] = useState<DialogueMessage[]>(() => [
    {
      id: 'init-0',
      speaker: 'scholar',
      arabic: DIALOGUE_SCENARIOS[0].openingScholarArabic,
      translit: DIALOGUE_SCENARIOS[0].openingScholarTranslit,
      english: DIALOGUE_SCENARIOS[0].openingScholarEnglish,
    },
  ]);
  const [suggestedReplies, setSuggestedReplies] = useState(
    DIALOGUE_SCENARIOS[0].starterReplies
  );
  const [dialogueInput, setDialogueInput] = useState('');
  const [dialogueLoading, setDialogueLoading] = useState(false);
  const [dialogueError, setDialogueError] = useState<string | null>(null);

  // Mode 2 (Order Step 2b): Audio Dictation state
  const [dictIdx, setDictIdx] = useState(0);
  const [dictInput, setDictInput] = useState('');
  const [dictShowHint, setDictShowHint] = useState(false);
  const [dictResult, setDictResult] = useState<'idle' | 'exact' | 'consonant' | 'retry'>('idle');
  const currentDict = DICTATION_DRILLS[dictIdx];

  // Mode 3 (Order Step 1): Microphone Speaking & Makharij Evaluator state
  const [speechIdx, setSpeechIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [evaluatingSpeech, setEvaluatingSpeech] = useState(false);
  const [speechResult, setSpeechResult] = useState<SpeechEvalResult | null>(null);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [selfAudioUrl, setSelfAudioUrl] = useState<string | null>(null);
  const [playingSelfAudio, setPlayingSelfAudio] = useState(false);
  const [dialogueRecording, setDialogueRecording] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const selfAudioObjRef = useRef<HTMLAudioElement | null>(null);
  const speechRecognizerRef = useRef<SpeechRecognitionLike | null>(null);
  const speechTranscriptRef = useRef<string>('');

  useEffect(() => {
    try {
      localStorage.setItem('bayan_immersion_completed', JSON.stringify(completedActivityIds));
    } catch {
      // Ignore storage failures
    }
    const pct = Math.min(100, Math.round((completedActivityIds.length / 8) * 100));
    onRecordModuleProgress?.('immersion', pct);
  }, [completedActivityIds]);

  useEffect(() => {
    return () => {
      if (selfAudioUrl) {
        URL.revokeObjectURL(selfAudioUrl);
      }
    };
  }, [selfAudioUrl]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      if (selfAudioObjRef.current) {
        selfAudioObjRef.current.pause();
      }
    };
  }, []);

  const markActivityDone = (id: string) => {
    setCompletedActivityIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSelectScenario = (idx: number) => {
    const next = DIALOGUE_SCENARIOS[idx];
    setScenarioIdx(idx);
    setMessages([
      {
        id: `init-${next.id}`,
        speaker: 'scholar',
        arabic: next.openingScholarArabic,
        translit: next.openingScholarTranslit,
        english: next.openingScholarEnglish,
      },
    ]);
    setSuggestedReplies(next.starterReplies);
    setDialogueInput('');
    setDialogueError(null);
    playOudPluck(idx % 6);
  };

  const sendDialogueTurn = async (payload: {
    userMessage?: string;
    audioBase64?: string;
    mimeType?: string;
    clientTranscript?: string;
  }) => {
    setDialogueLoading(true);
    setDialogueError(null);
    try {
      const res = await fetch('/api/dialogue-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioContext: `${scenario.titleEn}: ${scenario.settingEn}. Learner goal: ${scenario.goalEn}. Scholar role: ${scenario.scholarRoleEn}`,
          history: messages.map((m) => ({ speaker: m.speaker, text: m.arabic })),
          ...payload,
        }),
      });
      const data = await res.json();
      if (data.transcriptUnavailable) {
        setDialogueError(lang === 'ar' ? data.messageAr : data.messageEn);
        return;
      }
      if (!res.ok || !data.scholarArabic) {
        throw new Error(data.error || 'Could not advance dialogue.');
      }

      const learnerText = (data.learnerTranscript as string) || payload.userMessage || '';
      const turnId = Date.now().toString();
      setMessages((prev) => [
        ...prev,
        {
          id: `user-${turnId}`,
          speaker: 'learner',
          arabic: learnerText,
          coachingAr: data.coachingAr,
          coachingEn: data.coachingEn,
        },
        {
          id: `scholar-${turnId}`,
          speaker: 'scholar',
          arabic: data.scholarArabic,
          translit: data.scholarTranslit,
          english: data.scholarEnglish,
        },
      ]);
      if (Array.isArray(data.suggestedReplies) && data.suggestedReplies.length > 0) {
        setSuggestedReplies(data.suggestedReplies);
      }
      setDialogueInput('');
      playToneFeedback(true);
      markActivityDone(`dlg-${scenario.id}`);
      onEarnXp(25, lang === 'ar' ? `حوار: ${scenario.titleAr}` : `Dialogue: ${scenario.titleEn}`);
    } catch (err: unknown) {
      setDialogueError(err instanceof Error ? err.message : 'Dialogue error.');
    } finally {
      setDialogueLoading(false);
    }
  };

  const startVoiceCapture = async (target: 'speech' | 'dialogue') => {
    setMicError(null);
    setDialogueError(null);
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      const msg =
        lang === 'ar'
          ? 'متصفحك الحالي لا يدعم تسجيل الميكروفون مباشرة. يمكنك كتابة ردّك في خانة النص.'
          : 'Your browser does not support direct microphone recording. You can type your Arabic response instead.';
      if (target === 'speech') setMicError(msg);
      else setDialogueError(msg);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferredTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenMime = preferredTypes.find((t) => MediaRecorder.isTypeSupported(t)) || '';
      const recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);

      audioChunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        if (speechRecognizerRef.current) {
          try {
            speechRecognizerRef.current.stop();
          } catch {
            // Ignore recognizer stop errors
          }
          await new Promise((r) => setTimeout(r, 250));
        }
        setIsRecording(false);
        setDialogueRecording(false);

        const mimeType = recorder.mimeType || chosenMime || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size < 400) {
          const shortMsg =
            lang === 'ar' ? 'التسجيل قصير جداً، حاول التحدّث لمدة ثانيتين على الأقل.' : 'Recording too short; speak for at least 2 seconds.';
          if (target === 'speech') setMicError(shortMsg);
          else setDialogueError(shortMsg);
          return;
        }

        const capturedTranscript = speechTranscriptRef.current.trim();

        try {
          if (target === 'speech') {
            const nextUrl = URL.createObjectURL(blob);
            setSelfAudioUrl(nextUrl);
          }
          const base64 = await blobToBase64(blob);
          if (target === 'dialogue') {
            await sendDialogueTurn({
              audioBase64: base64,
              mimeType,
              clientTranscript: capturedTranscript || undefined,
            });
          } else {
            await submitSpeechEvaluation(base64, mimeType, capturedTranscript || undefined);
          }
        } catch (err: unknown) {
          const readErr = err instanceof Error ? err.message : 'Audio processing error.';
          if (target === 'speech') setMicError(readErr);
          else setDialogueError(readErr);
        }
      };

      speechTranscriptRef.current = '';
      const recognizer = createArabicSpeechRecognizer();
      if (recognizer) {
        recognizer.onresult = (ev) => {
          const parts: string[] = [];
          for (let i = 0; i < ev.results.length; i++) {
            const piece = ev.results[i]?.[0]?.transcript;
            if (piece) parts.push(piece.trim());
          }
          speechTranscriptRef.current = parts.join(' ').trim();
        };
        recognizer.onerror = () => {};
        try {
          recognizer.start();
          speechRecognizerRef.current = recognizer;
        } catch {
          speechRecognizerRef.current = null;
        }
      } else {
        speechRecognizerRef.current = null;
      }

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecordingSeconds(0);
      if (target === 'speech') {
        setIsRecording(true);
        setSpeechResult(null);
        setSpeechNotice(null);
        setSelfAudioUrl(null);
      } else {
        setDialogueRecording(true);
      }
      timerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => {
          if (s >= 14) {
            recorder.stop();
            return 15;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      const permMsg =
        lang === 'ar'
          ? 'تعذّر الوصول إلى الميكروفون. اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح ثم أعد المحاولة.'
          : 'Microphone access was denied or unavailable. Please grant microphone permission in your browser and try again.';
      if (target === 'speech') setMicError(permMsg);
      else setDialogueError(permMsg);
    }
  };

  const stopVoiceCapture = () => {
    if (speechRecognizerRef.current) {
      try {
        speechRecognizerRef.current.stop();
      } catch {
        // Ignore stop errors
      }
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  const currentSpeech = SPEECH_DRILLS[speechIdx];

  const handlePlaySelfRecording = () => {
    if (!selfAudioUrl) return;
    if (selfAudioObjRef.current) {
      selfAudioObjRef.current.pause();
      selfAudioObjRef.current = null;
    }
    const audio = new Audio(selfAudioUrl);
    selfAudioObjRef.current = audio;
    setPlayingSelfAudio(true);
    audio.onended = () => setPlayingSelfAudio(false);
    audio.onerror = () => setPlayingSelfAudio(false);
    audio.play().catch(() => setPlayingSelfAudio(false));
  };

  const submitSpeechEvaluation = async (audioBase64: string, mimeType: string, clientTranscript?: string) => {
    setEvaluatingSpeech(true);
    setMicError(null);
    setSpeechNotice(null);
    try {
      const res = await fetch('/api/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetArabic: currentSpeech.arabicPhrase,
          focusSkill: currentSpeech.focusSkillEn,
          audioBase64,
          mimeType,
          clientTranscript,
        }),
      });
      const data = await res.json();
      if (data.selfCompareOnly) {
        setSpeechNotice(lang === 'ar' ? data.messageAr : data.messageEn);
        playToneFeedback(true);
        markActivityDone(`spk-${currentSpeech.id}`);
        onEarnXp(
          15,
          lang === 'ar' ? `تسجيل ومقارنة ${currentSpeech.focusLetterAr}` : `Recorded ${currentSpeech.focusLetterAr}`
        );
        return;
      }
      if (!res.ok || typeof data.accuracyScore !== 'number') {
        throw new Error(data.error || 'Could not evaluate spoken audio.');
      }
      setSpeechResult(data as SpeechEvalResult);
      const good = data.accuracyScore >= 70;
      playToneFeedback(good);
      if (good) {
        markActivityDone(`spk-${currentSpeech.id}`);
        onEarnXp(
          25,
          lang === 'ar' ? `نطق ${currentSpeech.focusLetterAr}` : `Spoke ${currentSpeech.focusLetterAr}`
        );
      }
    } catch (err: unknown) {
      setMicError(err instanceof Error ? err.message : 'Speech evaluation error.');
    } finally {
      setEvaluatingSpeech(false);
    }
  };

  const handleCheckDictation = () => {
    if (!dictInput.trim()) return;
    const cleanUserExact = dictInput.trim().replace(/[.,،؛؟!«»"']/g, '').replace(/\s+/g, ' ');
    const cleanTargetExact = currentDict.arabicTarget.trim().replace(/[.,،؛؟!«»"']/g, '').replace(/\s+/g, ' ');

    if (cleanUserExact === cleanTargetExact) {
      setDictResult('exact');
      playToneFeedback(true);
      markActivityDone(`dict-${currentDict.id}`);
      onEarnXp(25, lang === 'ar' ? 'إملاء مضبوط بالشكل' : 'Exact vocalized dictation');
      return;
    }

    if (stripTashkeel(dictInput) === stripTashkeel(currentDict.arabicTarget)) {
      setDictResult('consonant');
      playToneFeedback(true);
      markActivityDone(`dict-${currentDict.id}`);
      onEarnXp(15, lang === 'ar' ? 'إملاء صحيح الحروف' : 'Correct Arabic dictation');
      return;
    }

    setDictResult('retry');
    playToneFeedback(false);
  };

  return (
    <section className="space-y-8" aria-labelledby="immersion-heading">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">
            {lang === 'ar'
              ? 'المهارات الأربع معاً · استماع · تحدّث بالميكروفون · إملاء · حوار'
              : 'Active Immersion Studio · Listen, Converse, Dictate & Speak Aloud'}
          </p>
          <h2
            id="immersion-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance"
          >
            {lang === 'ar'
              ? 'مجالس المحادثة ومختبر النطق والمخارج'
              : '7th-Century Hijazi Dialogue, Dictation & Speaking Lab'}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">
            {lang === 'ar'
              ? 'انتقل من التلقي إلى النطق الفعلي: تحاوَر في مواقف مكة وسوق عكاظ، واختبر سمعك بالإملاء، وسجّل صوتك بالميكروفون لتقييم مخارج الحروف وأواخر الإعراب.'
              : 'Move from passive reading to active speech: roleplay 7th-century Hijazi scenes, verify listening through blind dictation, and record your microphone voice for Makhārij & Iʿrāb feedback.'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 self-start">
          <button
            type="button"
            onClick={() => setMode('dialogue')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              mode === 'dialogue'
                ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                : 'text-[#3F3222] hover:text-[#23190E]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? '١. مجالس المحادثة' : '1. Roleplay Dialogue'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('dictation')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              mode === 'dictation'
                ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                : 'text-[#3F3222] hover:text-[#23190E]'
            }`}
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? '٢. الإملاء السماعي' : '2. Audio Dictation'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('speech')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
              mode === 'speech'
                ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                : 'text-[#3F3222] hover:text-[#23190E]'
            }`}
          >
            <Mic className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? '٣. النطق بالميكروفون' : '3. Speaking Lab'}</span>
          </button>
        </div>
      </div>

      {/* MODE 1: 7TH-CENTURY SITUATIONAL DIALOGUE ROLEPLAY */}
      {mode === 'dialogue' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scenario Rail */}
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-semibold text-[#9A6012]">
              {lang === 'ar' ? 'اختر مشهد المحادثة' : 'Select a 7th-Century Scene'}
            </p>
            {DIALOGUE_SCENARIOS.map((sc, idx) => {
              const active = idx === scenarioIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(idx)}
                  className={`w-full text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                    active
                      ? 'bg-[#FFFBF2] border-[#0F5C6E] shadow-sm'
                      : 'bg-[#F7EEDB]/85 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/50'
                  }`}
                >
                  <p className="font-display text-sm font-semibold text-[#23190E]">
                    {lang === 'ar' ? sc.titleAr : sc.titleEn}
                  </p>
                  <p className="text-xs text-[#5A4630] leading-relaxed">
                    {lang === 'ar' ? sc.settingAr : sc.settingEn}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Conversation Canvas */}
          <div className="lg:col-span-8 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="p-4 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 space-y-1">
              <p className="text-xs font-semibold text-[#9A6012]">
                {lang === 'ar' ? 'هدفك في هذا المجلس' : 'Your Dialogue Goal'}
              </p>
              <p className="text-sm text-[#3F3222]">
                {lang === 'ar' ? scenario.goalAr : scenario.goalEn}
              </p>
            </div>

            {/* Thread */}
            <div className="space-y-4 max-h-[380px] overflow-y-auto pe-1">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 rounded-xl border space-y-2 ${
                    msg.speaker === 'scholar'
                      ? 'bg-[#FAF3E4] border-[#8C5E1A]/25'
                      : 'bg-[#0F5C6E]/8 border-[#0F5C6E]/25 ms-6'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold text-[#0F5C6E]">
                      {msg.speaker === 'scholar'
                        ? lang === 'ar'
                          ? 'المعلّم / المحاوِر الحجازي'
                          : 'Hijazi Scholar'
                        : lang === 'ar'
                          ? 'أنت (المتعلّم)'
                          : 'You (Learner)'}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakArabic(msg.arabic, 0)}
                      className="inline-flex items-center gap-1 text-xs text-[#0F5C6E] hover:underline cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'استمع' : 'Hear'}</span>
                    </button>
                  </div>

                  <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl text-[#23190E] leading-relaxed">
                    {msg.arabic}
                  </p>

                  {lang === 'en' && msg.english && (
                    <p className="text-xs text-[#5A4630]">{msg.english}</p>
                  )}

                  {(msg.coachingAr || msg.coachingEn) && (
                    <p className="text-xs text-[#9A6012] pt-2 border-t border-[#0F5C6E]/15">
                      {lang === 'ar' ? msg.coachingAr : msg.coachingEn}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Suggested Phrases */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#735A3D]">
                {lang === 'ar' ? 'عبارات مقترحة للبدء (أو اكتب/تحدّث بعبارتك):' : 'Suggested replies (or write / speak your own):'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {suggestedReplies.map((s) => (
                  <button
                    key={s.arabic}
                    type="button"
                    disabled={dialogueLoading}
                    onClick={() => sendDialogueTurn({ userMessage: s.arabic })}
                    className="text-start p-3 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/20 hover:border-[#0F5C6E] transition-colors cursor-pointer space-y-1"
                  >
                    <p dir="rtl" lang="ar" className="font-arabic text-base text-[#23190E]">
                      {s.arabic}
                    </p>
                    {lang === 'en' && <p className="text-xs text-[#5A4630]">{s.english}</p>}
                  </button>
                ))}
              </div>
            </div>

            {dialogueError && (
              <p className="text-xs text-[#78350F] bg-[#FEF3C7] border border-[#B45309]/30 rounded-lg p-3">
                {dialogueError}
              </p>
            )}

            {/* Text OR Mic Input */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-[#8C5E1A]/15">
              <input
                type="text"
                dir="rtl"
                lang="ar"
                value={dialogueInput}
                onChange={(e) => setDialogueInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && dialogueInput.trim() && !dialogueLoading) {
                    sendDialogueTurn({ userMessage: dialogueInput.trim() });
                  }
                }}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب ردّك بالفصحى هنا...'
                    : 'Type your Classical Arabic reply...'
                }
                className="flex-1 px-4 py-2.5 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/30 text-[#23190E] font-arabic text-lg placeholder:text-[#8A7356] focus:outline-none focus:border-[#0F5C6E]"
              />

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={dialogueLoading}
                  onClick={() =>
                    dialogueRecording ? stopVoiceCapture() : startVoiceCapture('dialogue')
                  }
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    dialogueRecording
                      ? 'bg-[#B45309] text-[#FFFBF2]'
                      : 'border border-[#0F5C6E]/40 text-[#0F5C6E] hover:bg-[#0F5C6E]/10'
                  }`}
                >
                  {dialogueRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                  <span>
                    {dialogueRecording
                      ? lang === 'ar'
                        ? `إيقاف (${recordingSeconds}ث)`
                        : `Stop (${recordingSeconds}s)`
                      : lang === 'ar'
                        ? 'أجب بصوتك'
                        : 'Speak Reply'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={dialogueLoading || !dialogueInput.trim()}
                  onClick={() => sendDialogueTurn({ userMessage: dialogueInput.trim() })}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {dialogueLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                  <span>{lang === 'ar' ? 'أرسل' : 'Send'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: AUDIO DICTATION LAB */}
      {mode === 'dictation' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#9A6012]">
              {lang === 'ar' ? 'مقاطع الإملاء السماعي' : 'Dictation Sequence'}
            </p>
            {DICTATION_DRILLS.map((drill, idx) => {
              const active = idx === dictIdx;
              const solved = completedActivityIds.includes(`dict-${drill.id}`);
              return (
                <button
                  key={drill.id}
                  type="button"
                  onClick={() => {
                    setDictIdx(idx);
                    setDictInput('');
                    setDictShowHint(false);
                    setDictResult('idle');
                    playOudPluck(idx);
                  }}
                  className={`w-full text-start p-4 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#FFFBF2] border-[#0F5C6E] shadow-sm'
                      : 'bg-[#F7EEDB]/85 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/50'
                  }`}
                >
                  <div>
                    <p className="text-xs font-medium text-[#9A6012]">
                      {lang === 'ar' ? drill.levelAr : drill.levelEn}
                    </p>
                    <p className="text-xs text-[#5A4630] mt-0.5">{drill.englishMeaning}</p>
                  </div>
                  {solved && <Check className="w-4 h-4 text-[#0F5C6E] shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#0F5C6E]">
                  {lang === 'ar' ? currentDict.levelAr : currentDict.levelEn}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#23190E] mt-0.5">
                  {lang === 'ar' ? 'استمع ثم اكتب ما تسمع' : 'Listen Without Text & Transcribe'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => speakArabic(currentDict.arabicTarget, 1)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{lang === 'ar' ? 'أسمِعني الإملاء' : 'Play Dictation Audio'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5A4630]">
              <button
                type="button"
                onClick={() => setDictShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-[#9A6012] font-medium hover:underline cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>
                  {dictShowHint
                    ? lang === 'ar'
                      ? 'إخفاء تلميح الجذر'
                      : 'Hide Root Hint'
                    : lang === 'ar'
                      ? 'أظهر تلميح الجذر والمعنى'
                      : 'Show Root Hint & Meaning'}
                </span>
              </button>
            </div>

            {dictShowHint && (
              <div className="p-4 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 text-xs text-[#3F3222] space-y-1">
                <p className="font-semibold text-[#9A6012]">
                  {lang === 'ar' ? currentDict.hintRootAr : currentDict.hintRootEn}
                </p>
                <p>{currentDict.englishMeaning}</p>
              </div>
            )}

            <div className="space-y-3">
              <textarea
                dir="rtl"
                lang="ar"
                rows={2}
                value={dictInput}
                onChange={(e) => setDictInput(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'اكتب الجملة العربية التي سمعتها هنا (مع الحركات إن استطعت)...'
                    : 'Type the Arabic phrase you heard here...'
                }
                className="w-full p-4 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/30 text-[#23190E] font-arabic text-2xl placeholder:text-[#8A7356] focus:outline-none focus:border-[#0F5C6E]"
              />

              <button
                type="button"
                disabled={!dictInput.trim()}
                onClick={handleCheckDictation}
                className="px-5 py-2.5 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] disabled:opacity-50 cursor-pointer"
              >
                {lang === 'ar' ? 'تحقق من الإملاء' : 'Check Dictation'}
              </button>
            </div>

            {dictResult !== 'idle' && (
              <div
                className={`p-5 rounded-xl border space-y-3 ${
                  dictResult === 'retry'
                    ? 'bg-[#B45309]/10 border-[#B45309]/35'
                    : 'bg-[#0F766E]/10 border-[#0F766E]/35'
                }`}
              >
                <p className="text-xs font-semibold text-[#0F5C6E]">
                  {dictResult === 'exact'
                    ? lang === 'ar'
                      ? 'إملاء متقن بالحروف والتشكيل الكامل!'
                      : 'Exact match — letters and Tashkīl vowels!'
                    : dictResult === 'consonant'
                      ? lang === 'ar'
                        ? 'أحسنت! الحروف صحيحة، وقارن الحركات مع الصيغة المشكولة:'
                        : 'Great job — consonants match! Compare Tashkīl endings below:'
                      : lang === 'ar'
                        ? 'استمع مجدداً وقارن كتابتك بالنص الصحيح:'
                        : 'Listen again and compare your spelling with the target text:'}
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#23190E]">
                  {currentDict.arabicTarget}
                </p>
                <p className="text-xs text-[#4B3A27]">
                  {lang === 'ar' ? currentDict.grammarNoteAr : currentDict.grammarNoteEn}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 3 (Order Step 1): MICROPHONE SPEAKING & MAKHARIJ EVALUATOR */}
      {mode === 'speech' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Focus Letter Drills Rail */}
          <div className="lg:col-span-4 space-y-2.5">
            <p className="text-xs font-semibold text-[#9A6012]">
              {lang === 'ar' ? 'مخارج الحروف وتدريب الإعراب الصوتي' : 'Makhārij & Vocalized Speaking Drills'}
            </p>
            {SPEECH_DRILLS.map((drill, idx) => {
              const active = idx === speechIdx;
              const solved = completedActivityIds.includes(`spk-${drill.id}`);
              return (
                <button
                  key={drill.id}
                  type="button"
                  onClick={() => {
                    setSpeechIdx(idx);
                    setSpeechResult(null);
                    setSpeechNotice(null);
                    setMicError(null);
                    setSelfAudioUrl(null);
                    setPlayingSelfAudio(false);
                    playOudPluck(idx % 6);
                  }}
                  className={`w-full text-start p-4 rounded-xl border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-[#FFFBF2] border-[#0F5C6E] shadow-sm'
                      : 'bg-[#F7EEDB]/85 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/50'
                  }`}
                >
                  <div>
                    <p dir="rtl" lang="ar" className="font-arabic text-lg font-semibold text-[#9A6012]">
                      {drill.focusLetterAr}
                    </p>
                    <p className="text-xs text-[#5A4630] mt-0.5">
                      {lang === 'ar' ? drill.focusSkillAr : drill.focusSkillEn}
                    </p>
                  </div>
                  {solved && <Check className="w-4 h-4 text-[#0F5C6E] shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Recording & Phonetic Feedback Desk */}
          <div className="lg:col-span-8 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#0F5C6E]">
                  {lang === 'ar' ? currentSpeech.focusSkillAr : currentSpeech.focusSkillEn}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#23190E] mt-0.5">
                  {lang === 'ar' ? 'استمع ثم انطق بالميكروفون للتقييم' : 'Shadow & Record Pronunciation'}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakArabic(currentSpeech.arabicPhrase, 0)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{lang === 'ar' ? '١. استمع للنموذج' : '1. Hear Model'}</span>
                </button>

                {selfAudioUrl && (
                  <button
                    type="button"
                    onClick={handlePlaySelfRecording}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9A6012]/12 border border-[#9A6012]/35 text-xs font-medium text-[#9A6012] hover:bg-[#9A6012]/20 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>
                      {playingSelfAudio
                        ? lang === 'ar'
                          ? 'جاري تشغيل صوتك...'
                          : 'Playing Your Voice...'
                        : lang === 'ar'
                          ? 'استمع لتسجيلك للمقارنة'
                          : 'Hear Your Recording'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 space-y-3 text-center">
              <p dir="rtl" lang="ar" className="font-arabic text-3xl sm:text-4xl text-[#23190E] leading-relaxed">
                {currentSpeech.arabicPhrase}
              </p>
              {lang === 'en' && (
                <>
                  <p className="text-xs font-mono-tech text-[#9A6012]">{currentSpeech.translit}</p>
                  <p className="text-sm text-[#5A4630]">{currentSpeech.englishMeaning}</p>
                </>
              )}
              <p className="text-xs text-[#9A6012] pt-2 border-t border-[#8C5E1A]/15">
                {lang === 'ar' ? currentSpeech.coachingCueAr : currentSpeech.coachingCueEn}
              </p>
            </div>

            {/* Record Button Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20">
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-[#23190E]">
                  {isRecording
                    ? lang === 'ar'
                      ? `جاري التسجيل... ${recordingSeconds} ثانية`
                      : `Recording... ${recordingSeconds}s`
                    : evaluatingSpeech
                      ? lang === 'ar'
                        ? 'جاري تحليل المخارج والإعراب...'
                        : 'Analyzing pronunciation & case endings...'
                      : lang === 'ar'
                        ? '٢. سجّل نطقك بصوت واضح'
                        : '2. Record your spoken recitation'}
                </p>
                <p className="text-xs text-[#5A4630]">
                  {lang === 'ar'
                    ? 'انطق الحركات الأخيرة بوضوح (الضمّة والفتحة والكسرة).'
                    : 'Articulate final case vowels (-u, -a, -i) clearly.'}
                </p>
              </div>

              <button
                type="button"
                disabled={evaluatingSpeech}
                onClick={() => (isRecording ? stopVoiceCapture() : startVoiceCapture('speech'))}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 ${
                  isRecording
                    ? 'bg-[#B45309] text-[#FFFBF2] hover:bg-[#9A3412]'
                    : 'bg-[#0F5C6E] text-[#FFFBF2] hover:bg-[#147287]'
                }`}
              >
                {evaluatingSpeech ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isRecording ? (
                  <Square className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
                )}
                <span>
                  {evaluatingSpeech
                    ? lang === 'ar'
                      ? 'جاري التقييم...'
                      : 'Evaluating...'
                    : isRecording
                      ? lang === 'ar'
                        ? 'إيقاف وتحليل النطق'
                        : 'Stop & Evaluate'
                      : lang === 'ar'
                        ? 'ابدأ التسجيل'
                        : 'Start Recording'}
                </span>
              </button>
            </div>

            {micError && (
              <p className="text-xs text-[#78350F] bg-[#FEF3C7] border border-[#B45309]/35 rounded-lg p-3.5 leading-relaxed">
                {micError}
              </p>
            )}

            {speechNotice && (
              <p className="text-xs text-[#0F5C6E] bg-[#0F5C6E]/8 border border-[#0F5C6E]/25 rounded-lg p-3.5 leading-relaxed">
                {speechNotice}
              </p>
            )}

            {speechResult && (
              <div className="p-5 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/25 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-tech">
                  <span className="font-semibold text-[#0F5C6E]">
                    {lang === 'ar'
                      ? `دقة النطق: ${speechResult.accuracyScore}/١٠٠`
                      : `Pronunciation Score: ${speechResult.accuracyScore}/100`}
                  </span>
                  <div className="flex items-center gap-3 text-[#3F3222]">
                    <span>
                      {lang === 'ar' ? 'المخارج: ' : 'Makhārij: '}
                      <strong className={speechResult.makharijMatch ? 'text-[#0F5C6E]' : 'text-[#9A6012]'}>
                        {speechResult.makharijMatch
                          ? lang === 'ar'
                            ? 'صحيحة'
                            : 'Accurate'
                          : lang === 'ar'
                            ? 'تحتاج تركيزاً'
                            : 'Needs focus'}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {lang === 'ar' ? 'أواخر الإعراب: ' : 'Case Endings: '}
                      <strong className={speechResult.irabPreserved ? 'text-[#0F5C6E]' : 'text-[#9A6012]'}>
                        {speechResult.irabPreserved
                          ? lang === 'ar'
                            ? 'مضبوطة'
                            : 'Preserved'
                          : lang === 'ar'
                            ? 'أُسقطت جزئياً'
                            : 'Partially dropped'}
                      </strong>
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/20 space-y-1">
                  <p className="text-xs text-[#735A3D]">
                    {lang === 'ar' ? 'ما سمعه المحرك الصوتي من تسجيلك:' : 'What was transcribed from your voice:'}
                  </p>
                  <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#23190E]">
                    {speechResult.heardArabic}
                  </p>
                </div>

                <div className="space-y-2 text-sm text-[#3F3222]">
                  <p>{lang === 'ar' ? speechResult.feedbackAr : speechResult.feedbackEn}</p>
                  <p className="text-xs text-[#9A6012] pt-2 border-t border-[#8C5E1A]/15">
                    {lang === 'ar' ? speechResult.tipAr : speechResult.tipEn}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
