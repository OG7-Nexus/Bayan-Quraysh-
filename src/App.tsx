import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Flame, Languages, Volume2, X } from 'lucide-react';
import { DesertSandCanvas } from './components/DesertSandCanvas';
import { ResilientImage } from './components/ResilientImage';
import heroHijazAstrolabeImg from './assets/images/hero_hijaz_astrolabe_1795454166906.jpg';
import cardCelestialGeometryImg from './assets/images/card_celestial_geometry_1795454167997.jpg';
import {
  LearningProgressDashboard,
  NavigableStudioId,
} from './components/LearningProgressDashboard';
import { HowItWorksGuideStudio } from './components/HowItWorksGuideStudio';
import { TextbookTrackStudio } from './components/TextbookTrackStudio';
import { ImmersionConverseStudio } from './components/ImmersionConverseStudio';
import { SystematicPathStudio } from './components/SystematicPathStudio';
import { RootAstrolabeStudio, RootActivityEvent } from './components/RootAstrolabeStudio';
import { QurayshLexiconStudio } from './components/QurayshLexiconStudio';
import { HijaziScriptStudio } from './components/HijaziScriptStudio';
import { PoeticMeterStudio } from './components/PoeticMeterStudio';
import { IrabStudio } from './components/IrabStudio';
import { DailyTrialModal } from './components/DailyTrialModal';
import { AmbientSoundBar } from './components/AmbientSoundBar';
import {
  AudioErrorInfo,
  MaleVoiceId,
  PlaybackSpeed,
  clearAudioError,
  getPlaybackSpeed,
  playToneFeedback,
  retryGeminiTts,
  setMaleVoice,
  setPlaybackSpeed,
  speakArabic,
  speakWithBrowserFallback,
  subscribeAudioStatus,
} from './utils/audioEngine';
import { UI_COPY, UILang } from './i18n/translations';
import {
  ModuleKey,
  LearningProgressState,
  applySrsReview,
  createDefaultProgress,
  isStreakActiveToday,
  loadLearningProgress,
  parsePortableSnapshot,
  recordDailyStreakActivity,
  saveLearningProgress,
  computeRootMasteryPercent,
} from './utils/progressTracker';

type StudioTab = NavigableStudioId;

function getRankTitle(xp: number, lang: UILang): string {
  const r = UI_COPY[lang].ranks;
  if (xp >= 200) return r.master;
  if (xp >= 110) return r.grammarian;
  if (xp >= 45) return r.listener;
  return r.apprentice;
}

export default function App() {
  const [lang, setLang] = useState<UILang>(() => {
    try {
      const saved = localStorage.getItem('bayan_quraysh_lang');
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });
  const [activeStudio, setActiveStudio] = useState<StudioTab>('progress');
  const [focusRootId, setFocusRootId] = useState<string | null>(null);
  const [trialOpen, setTrialOpen] = useState(false);
  const [maleVoice, setMaleVoiceState] = useState<MaleVoiceId>('Charon');
  const [playbackSpeed, setPlaybackSpeedState] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [audioError, setAudioError] = useState<AudioErrorInfo | null>(null);
  const [xp, setXp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('bayan_quraysh_xp');
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [learningProgress, setLearningProgress] = useState<LearningProgressState>(() =>
    loadLearningProgress()
  );
  const [recentGain, setRecentGain] = useState<string>('');

  const t = UI_COPY[lang];

  useEffect(() => {
    return subscribeAudioStatus(setIsSpeaking, setAudioError);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('bayan_quraysh_lang', lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('bayan_quraysh_xp', String(xp));
    } catch {
      // Ignore storage failures
    }
  }, [xp]);

  useEffect(() => {
    saveLearningProgress(learningProgress);
  }, [learningProgress]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
    setRecentGain('');
  };

  const handleChangeVoice = (v: MaleVoiceId) => {
    setMaleVoiceState(v);
    setMaleVoice(v);
  };

  const handleChangePlaybackSpeed = (speed: PlaybackSpeed) => {
    setPlaybackSpeedState(speed);
    setPlaybackSpeed(speed);
  };

  const handleEarnXp = (amount: number, label: string, module?: ModuleKey) => {
    setXp((prev) => prev + amount);
    setRecentGain(`+${amount} · ${label}`);
    setLearningProgress((prev) => ({
      ...prev,
      xpHistory: [
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          amount,
          label,
          module,
          timestamp: Date.now(),
        },
        ...prev.xpHistory,
      ].slice(0, 12),
      streak: recordDailyStreakActivity(prev.streak),
    }));
  };

  const handleRecordModuleProgress = (moduleKey: ModuleKey, percent: number) => {
    const clamped = Math.max(0, Math.min(100, percent));
    setLearningProgress((prev) => {
      const current = prev.modulesProgress[moduleKey] || 0;
      const nextVal = Math.max(current, clamped);
      const nextCompleted =
        nextVal >= 100 && !prev.completedModules.includes(moduleKey)
          ? [...prev.completedModules, moduleKey]
          : prev.completedModules;
      const didIncrease = nextVal > current;
      return {
        ...prev,
        modulesProgress: {
          ...prev.modulesProgress,
          [moduleKey]: nextVal,
        },
        completedModules: nextCompleted,
        streak: didIncrease ? recordDailyStreakActivity(prev.streak) : prev.streak,
      };
    });
  };

  const handleRecordRootActivity = (event: RootActivityEvent) => {
    setLearningProgress((prev) => {
      const existing = prev.rootMastery[event.rootId] || {
        id: event.rootId,
        letters: event.customRoot?.letters || ['ف', 'ع', 'ل'],
        translit: event.customRoot?.translit || event.rootId,
        coreMeaning: event.customRoot?.coreMeaning || '',
        coreMeaningAr: event.customRoot?.coreMeaningAr || '',
        patternsExplored: [],
        forgeSolved: false,
        audioHeard: 0,
        customAnalyzed: Boolean(event.customRoot),
      };

      const nextPatterns =
        event.patternId && !existing.patternsExplored.includes(event.patternId)
          ? [...existing.patternsExplored, event.patternId]
          : existing.patternsExplored;

      const updatedRoot = {
        ...existing,
        patternsExplored: nextPatterns,
        forgeSolved: existing.forgeSolved || Boolean(event.forgeSolved),
        audioHeard: existing.audioHeard + (event.audioHeard ? 1 : 0),
      };

      const nextRootsMap = {
        ...prev.rootMastery,
        [event.rootId]: updatedRoot,
      };

      const allRootEntries = Object.values(nextRootsMap);
      const avgAstrolabe = Math.round(
        allRootEntries.reduce((acc, r) => acc + computeRootMasteryPercent(r), 0) /
          Math.max(1, allRootEntries.length)
      );
      const nextAstrolabePct = Math.max(prev.modulesProgress.astrolabe || 0, avgAstrolabe);
      const nextCompleted =
        nextAstrolabePct >= 100 && !prev.completedModules.includes('astrolabe')
          ? [...prev.completedModules, 'astrolabe' as ModuleKey]
          : prev.completedModules;

      return {
        ...prev,
        rootMastery: nextRootsMap,
        modulesProgress: {
          ...prev.modulesProgress,
          astrolabe: nextAstrolabePct,
        },
        completedModules: nextCompleted,
        streak: recordDailyStreakActivity(prev.streak),
      };
    });
  };

  const handleResetProgress = () => {
    setXp(0);
    setRecentGain('');
    setLearningProgress(createDefaultProgress());
    try {
      localStorage.removeItem('bayan_stage_mastery');
      localStorage.removeItem('bayan_textbook_completed');
      localStorage.removeItem('bayan_textbook_unlocked');
      localStorage.removeItem('bayan_immersion_completed');
    } catch {
      // Ignore storage errors
    }
  };

  const handleReviewSrsCard = (cardId: string, rating: 'again' | 'good' | 'mastered') => {
    setLearningProgress((prev) => ({
      ...prev,
      srsQueue: applySrsReview(prev.srsQueue, cardId, rating),
      streak: recordDailyStreakActivity(prev.streak),
    }));
    playToneFeedback(rating !== 'again');
    if (rating !== 'again') {
      handleEarnXp(
        10,
        lang === 'ar' ? 'مراجعة متباعدة متقنة' : 'Spaced repetition review'
      );
    }
  };

  const handleImportLedger = (rawJson: string): { ok: boolean; error?: string } => {
    try {
      const snapshot = parsePortableSnapshot(rawJson);
      setXp(snapshot.xp);
      setLearningProgress(snapshot.progress);
      saveLearningProgress(snapshot.progress);
      try {
        if (snapshot.stageMastery) {
          localStorage.setItem('bayan_stage_mastery', JSON.stringify(snapshot.stageMastery));
        }
        if (snapshot.textbookCompleted) {
          localStorage.setItem(
            'bayan_textbook_completed',
            JSON.stringify(snapshot.textbookCompleted)
          );
        }
        if (snapshot.immersionCompleted) {
          localStorage.setItem(
            'bayan_immersion_completed',
            JSON.stringify(snapshot.immersionCompleted)
          );
        }
      } catch {
        // Ignore subsidiary storage writes
      }
      playToneFeedback(true);
      return { ok: true };
    } catch (err: unknown) {
      return {
        ok: false,
        error:
          err instanceof Error
            ? err.message
            : lang === 'ar'
              ? 'ملف السجل غير صالح.'
              : 'Invalid ledger snapshot file.',
      };
    }
  };

  const handleSelectStudio = (studioId: StudioTab, rootIdToFocus?: string) => {
    setActiveStudio(studioId);
    if (rootIdToFocus) {
      setFocusRootId(rootIdToFocus);
    }
    const el = document.getElementById('studio-workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCompleteTrial = (score: number, total: number) => {
    const earned = score * 15;
    if (earned > 0) {
      handleEarnXp(
        earned,
        lang === 'ar' ? `الاختبار ${score}/${total}` : `Trial ${score}/${total}`,
        'trial'
      );
    }
    const pct = Math.min(100, Math.round((score / total) * 100));
    setLearningProgress((prev) => {
      const prevBest = prev.trialBestScore;
      const isBetter = !prevBest || score > prevBest.score;
      const nextCompleted =
        score >= 6 && !prev.completedModules.includes('trial')
          ? [...prev.completedModules, 'trial' as ModuleKey]
          : prev.completedModules;
      return {
        ...prev,
        trialBestScore: isBetter ? { score, total } : prevBest,
        modulesProgress: {
          ...prev.modulesProgress,
          trial: Math.max(prev.modulesProgress.trial || 0, pct),
        },
        completedModules: nextCompleted,
        streak: recordDailyStreakActivity(prev.streak),
      };
    });
  };

  // Top bar displays concise 5 primary tabs alongside brand, streak & primary CTA
  const topNavStudios = t.studios.slice(0, 5);
  const currentStreak = learningProgress.streak?.current ?? 0;
  const longestStreak = learningProgress.streak?.longest ?? 0;
  const practicedToday = isStreakActiveToday(learningProgress.streak);
  const streakUnitAr = currentStreak === 1 ? 'يوم' : currentStreak >= 2 && currentStreak <= 10 ? 'أيام' : 'يوماً';

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className="relative min-h-screen bg-desert-sunlight text-[#23190E] flex flex-col overflow-x-hidden"
    >
      {/* Animated Wind-Swept Sand Dunes & Floating Golden Sand Grains */}
      <DesertSandCanvas />

      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="relative z-20 border-b border-[#8C5E1A]/20 bg-[#FAF3E4]/90 backdrop-blur-sm">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl font-bold tracking-tight text-[#23190E] whitespace-nowrap shrink-0"
          >
            {t.brand}
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Studios"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#5A4630]"
          >
            {topNavStudios.map((studio) => {
              const isActive = activeStudio === studio.id;
              return (
                <button
                  key={studio.id}
                  type="button"
                  onClick={() => handleSelectStudio(studio.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#0F5C6E] border-[#0F5C6E]'
                      : 'border-transparent hover:text-[#23190E] hover:border-[#8C5E1A]/40'
                  }`}
                >
                  {studio.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Daily streak indicator + 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectStudio('progress')}
              title={
                lang === 'ar'
                  ? practicedToday
                    ? `سلسلتك الحالية: ${currentStreak} ${streakUnitAr} (أطول سلسلة: ${longestStreak}) — أنجزت تدريب اليوم`
                    : currentStreak > 0
                      ? `سلسلتك الحالية: ${currentStreak} ${streakUnitAr} — أكمل أي تدريب اليوم لتمديد السلسلة`
                      : 'ابدأ سلسلة التعلّم اليومية بإكمال أي تدريب أو درس اليوم'
                  : practicedToday
                    ? `Current streak: ${currentStreak} day${currentStreak === 1 ? '' : 's'} (best: ${longestStreak}) — Today logged`
                    : currentStreak > 0
                      ? `Current streak: ${currentStreak} day${currentStreak === 1 ? '' : 's'} — Practice today to extend your streak`
                      : 'Complete any exercise today to start your daily streak'
              }
              aria-label={
                lang === 'ar'
                  ? `سلسلة التعلّم اليومية: ${currentStreak} ${streakUnitAr}`
                  : `Daily learning streak: ${currentStreak} day${currentStreak === 1 ? '' : 's'}`
              }
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                practicedToday
                  ? 'bg-[#9A6012]/12 border-[#9A6012]/40 text-[#9A6012] hover:bg-[#9A6012]/18'
                  : currentStreak > 0
                    ? 'bg-[#FFFBF2] border-[#9A6012]/35 text-[#9A6012] hover:border-[#0F5C6E]'
                    : 'bg-[#FFFBF2] border-[#8C5E1A]/25 text-[#5A4630] hover:border-[#8C5E1A]/50'
              }`}
            >
              <Flame
                className={`w-4 h-4 shrink-0 ${
                  practicedToday
                    ? 'text-[#B45309] fill-[#D97706]/30'
                    : currentStreak > 0
                      ? 'text-[#9A6012]'
                      : 'text-[#8A7356]'
                }`}
              />
              <span className="font-mono-tech font-semibold tabular-nums">{currentStreak}</span>
              <span className="hidden sm:inline">
                {lang === 'ar' ? streakUnitAr : currentStreak === 1 ? 'day' : 'days'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTrialOpen(true)}
              className="px-4 py-2 text-xs font-medium text-[#FFFBF2] bg-[#0F5C6E] rounded-lg hover:bg-[#147287] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.dailyTrialBtn}
            </button>
          </div>
        </div>

        {/* Mobile horizontal studio navigation */}
        <div className="lg:hidden border-t border-[#8C5E1A]/15 overflow-x-auto">
          <div className="px-6 py-2 flex items-center gap-5 text-xs font-medium text-[#5A4630]">
            {t.studios.map((studio) => (
              <button
                key={`mobile-${studio.id}`}
                type="button"
                onClick={() => handleSelectStudio(studio.id)}
                className={`py-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  activeStudio === studio.id ? 'text-[#0F5C6E] font-semibold' : 'text-[#5A4630]'
                }`}
              >
                {studio.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 flex-1 max-w-[1320px] w-full mx-auto px-6 lg:px-10 py-10 sm:py-14 space-y-14">
        {/* Hero Split Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 py-2">
            <div className="space-y-5">
              {/* Quiet metadata line + visible Language Switcher & Voice Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#9A6012]">
                  <span>{t.heroEraLine[0]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.heroEraLine[1]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.heroEraLine[2]}</span>
                </div>

                <button
                  type="button"
                  onClick={handleToggleLang}
                  aria-label={t.switchLangLabel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/30 text-xs font-medium text-[#23190E] hover:border-[#0F5C6E] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                >
                  <Languages className="w-3.5 h-3.5 text-[#0F5C6E]" />
                  <span>{t.switchLangBtn}</span>
                </button>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#23190E] leading-[1.22] text-balance max-w-2xl">
                {t.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-[#4B3A27] max-w-2xl leading-relaxed">
                {t.heroSubtitle}
              </p>

              {/* Featured Classical Opening Phrase with Gemini Male TTS */}
              <div className="p-5 rounded-xl bg-[#FFFBF2]/95 border border-[#8C5E1A]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-2xl shadow-sm">
                <div>
                  <p className="text-xs text-[#735A3D]">{t.invocationLabel}</p>
                  <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#23190E] mt-1">
                    {t.invocationArabic}
                  </p>
                  <p className="text-xs text-[#0F5C6E] font-medium mt-1">{t.invocationMeaning}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakArabic(t.invocationArabic, 0)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F5C6E] text-xs font-medium text-[#FFFBF2] hover:bg-[#147287] transition-colors self-start sm:self-center shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{isSpeaking ? (lang === 'ar' ? 'جاري النطق...' : 'Speaking...') : t.hearRecitation}</span>
                </button>
              </div>

              {audioError && (
                <div
                  role="alert"
                  className="text-xs text-[#78350F] bg-[#FEF3C7] border border-[#B45309]/35 rounded-xl px-4 py-3 max-w-2xl space-y-2 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="leading-relaxed">
                      {lang === 'ar' ? audioError.messageAr : audioError.messageEn}
                    </p>
                    <button
                      type="button"
                      onClick={clearAudioError}
                      className="text-[#78350F]/70 hover:text-[#78350F] shrink-0 cursor-pointer"
                      aria-label="Dismiss"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {audioError.failedText && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakWithBrowserFallback(audioError.failedText!)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FFFBF2] border border-[#B45309]/35 text-[#78350F] font-medium hover:bg-[#F7EEDB] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>
                          {lang === 'ar' ? 'نطق المتصفح مؤقتاً' : 'Use Browser Voice Meanwhile'}
                        </span>
                      </button>
                      {audioError.code === 'RATE_LIMIT_DAILY' && (
                        <button
                          type="button"
                          onClick={() => retryGeminiTts(audioError.failedText)}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F5C6E] text-[#FFFBF2] font-medium hover:bg-[#147287] cursor-pointer"
                        >
                          <span>
                            {lang === 'ar' ? 'أعد تجربة صوت Gemini' : 'Retry Gemini Voice'}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => handleSelectStudio('curriculum')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-sm font-medium hover:bg-[#B37219] transition-colors cursor-pointer"
              >
                <span>{t.enterStudioCta}</span>
                {lang === 'ar' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <div className="text-xs text-[#5A4630] tabular-nums">
                {t.rankLabel}: <span className="text-[#23190E] font-semibold">{getRankTitle(xp, lang)}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{xp} {t.xpLabel}</span>
                {recentGain && (
                  <>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span className="text-[#0F5C6E] font-medium">{recentGain}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Hero Visual Frame */}
          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-[#8C5E1A]/30 min-h-[300px] lg:min-h-full shadow-sm">
            <ResilientImage
              src={heroHijazAstrolabeImg}
              alt={t.astrolabeCardCaptionTitle}
              className="w-full h-full lg:h-full object-cover"
              fallbackTitle={t.astrolabeCardCaptionTitle}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23190E]/90 via-[#23190E]/25 to-transparent flex items-end p-6">
              <div className="space-y-1">
                <p className="text-xs font-mono-tech text-[#F3D18A]">{t.astrolabeCardCaptionTitle}</p>
                <p className="text-sm text-[#FFFBF2]">{t.astrolabeCardCaptionBody}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width 4-Column Curriculum Strip Below Hero Split */}
        <section aria-label="Studios overview" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.studios.slice(0, 4).map((studio, index) => {
            const isSelected = activeStudio === studio.id;
            return (
              <button
                key={`card-${studio.id}`}
                type="button"
                onClick={() => handleSelectStudio(studio.id)}
                className={`text-start p-5 rounded-xl border transition-colors cursor-pointer space-y-2 shadow-sm ${
                  isSelected
                    ? 'bg-[#FFFBF2] border-[#0F5C6E]'
                    : 'bg-[#F7EEDB]/90 border-[#8C5E1A]/20 hover:border-[#0F5C6E]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#735A3D] tabular-nums">
                  <span>0{index + 1}. {t.studioIndexSuffix}</span>
                  <span dir="rtl" lang="ar" className="font-arabic text-base text-[#9A6012] font-semibold">
                    {studio.arabic}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#23190E]">{studio.label}</p>
                <p className="text-xs text-[#5A4630]">{studio.summary}</p>
              </button>
            );
          })}
        </section>

        {/* Interactive Studio Workspace */}
        <div id="studio-workspace" className="scroll-mt-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 p-2.5 rounded-xl bg-[#FFFBF2]/95 border border-[#8C5E1A]/25 shadow-sm">
            <div className="flex flex-wrap items-center gap-1">
              {t.studios.map((studio) => {
                const isSelected = activeStudio === studio.id;
                return (
                  <button
                    key={`tab-${studio.id}`}
                    type="button"
                    onClick={() => setActiveStudio(studio.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                        : 'text-[#3F3222] hover:text-[#23190E] hover:bg-[#F3E6CC]'
                    }`}
                  >
                    {studio.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/20 text-xs">
                <Volume2 className="w-3.5 h-3.5 text-[#9A6012]" />
                <label htmlFor="male-voice-select" className="text-[#5A4630] whitespace-nowrap">
                  {t.voiceSelectorLabel}:
                </label>
                <select
                  id="male-voice-select"
                  value={maleVoice}
                  onChange={(e) => handleChangeVoice(e.target.value as MaleVoiceId)}
                  className="bg-transparent text-[#23190E] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="Charon">{t.voices.Charon}</option>
                  <option value="Fenrir">{t.voices.Fenrir}</option>
                  <option value="Puck">{t.voices.Puck}</option>
                  <option value="BrowserArabic">{t.voices.BrowserArabic}</option>
                </select>
              </div>

              <div
                className="inline-flex items-center p-0.5 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/20 text-xs font-mono-tech"
                role="group"
                aria-label={lang === 'ar' ? 'سرعة التلاوة' : 'Recitation speed'}
              >
                <button
                  type="button"
                  onClick={() => handleChangePlaybackSpeed(0.75)}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    playbackSpeed === 0.75
                      ? 'bg-[#0F5C6E] text-[#FFFBF2] font-semibold'
                      : 'text-[#5A4630] hover:text-[#23190E]'
                  }`}
                  title={lang === 'ar' ? 'نطق متأنٍ للمبتدئين (0.75×)' : 'Slow learner speed (0.75×)'}
                >
                  0.75×
                </button>
                <button
                  type="button"
                  onClick={() => handleChangePlaybackSpeed(1)}
                  className={`px-2 py-1 rounded-md transition-colors cursor-pointer ${
                    playbackSpeed === 1
                      ? 'bg-[#0F5C6E] text-[#FFFBF2] font-semibold'
                      : 'text-[#5A4630] hover:text-[#23190E]'
                  }`}
                  title={lang === 'ar' ? 'السرعة القياسية الفصيحة (1.0×)' : 'Standard recitation speed (1.0×)'}
                >
                  1.0×
                </button>
              </div>

              <AmbientSoundBar lang={lang} />

              <button
                type="button"
                onClick={handleToggleLang}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#8C5E1A]/25 text-xs font-medium text-[#23190E] hover:border-[#0F5C6E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-[#0F5C6E]" />
                <span>{t.switchLangBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setTrialOpen(true)}
                className="px-4 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.takeEightQuestionTrial}
              </button>
            </div>
          </div>

          {audioError && (
            <div
              role="alert"
              className="text-xs sm:text-sm text-[#78350F] bg-[#FEF3C7] border border-[#B45309]/35 rounded-xl px-4 py-3.5 space-y-2 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="leading-relaxed">
                  {lang === 'ar' ? audioError.messageAr : audioError.messageEn}
                </p>
                <button
                  type="button"
                  onClick={clearAudioError}
                  className="text-[#78350F]/70 hover:text-[#78350F] shrink-0 cursor-pointer"
                  aria-label="Dismiss"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {audioError.failedText && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => speakWithBrowserFallback(audioError.failedText!)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FFFBF2] border border-[#B45309]/35 text-xs text-[#78350F] font-medium hover:bg-[#F7EEDB] cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>
                      {lang === 'ar' ? 'نطق المتصفح مؤقتاً' : 'Use Browser Voice Meanwhile'}
                    </span>
                  </button>
                  {audioError.code === 'RATE_LIMIT_DAILY' && (
                    <button
                      type="button"
                      onClick={() => retryGeminiTts(audioError.failedText)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F5C6E] text-xs text-[#FFFBF2] font-medium hover:bg-[#147287] cursor-pointer"
                    >
                      <span>
                        {lang === 'ar' ? 'أعد تجربة صوت Gemini' : 'Retry Gemini Voice'}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {activeStudio === 'progress' && (
            <LearningProgressDashboard
              lang={lang}
              xp={xp}
              rankTitle={getRankTitle(xp, lang)}
              progress={learningProgress}
              onNavigateStudio={handleSelectStudio}
              onOpenTrial={() => setTrialOpen(true)}
              onResetProgress={handleResetProgress}
              onReviewSrsCard={handleReviewSrsCard}
              onImportLedger={handleImportLedger}
            />
          )}
          {activeStudio === 'guide' && (
            <HowItWorksGuideStudio
              lang={lang}
              onNavigateStudio={handleSelectStudio}
              onOpenTrial={() => setTrialOpen(true)}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl)}
            />
          )}
          {activeStudio === 'textbook' && (
            <TextbookTrackStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'textbook')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'immersion' && (
            <ImmersionConverseStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'immersion')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'curriculum' && (
            <SystematicPathStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'curriculum')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'astrolabe' && (
            <RootAstrolabeStudio
              lang={lang}
              focusRootId={focusRootId}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'astrolabe')}
              onRecordRootActivity={handleRecordRootActivity}
            />
          )}
          {activeStudio === 'lexicon' && (
            <QurayshLexiconStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'lexicon')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'script' && (
            <HijaziScriptStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'script')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'meter' && (
            <PoeticMeterStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'meter')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
          {activeStudio === 'irab' && (
            <IrabStudio
              lang={lang}
              onEarnXp={(amt, lbl) => handleEarnXp(amt, lbl, 'irab')}
              onRecordModuleProgress={handleRecordModuleProgress}
            />
          )}
        </div>

        {/* Sacred Geometry & Aniconic Heritage Note */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl overflow-hidden shadow-sm">
          <div className="lg:col-span-5 min-h-[240px]">
            <ResilientImage
              src={cardCelestialGeometryImg}
              alt={t.heritage.kicker}
              className="w-full h-full object-cover"
              fallbackTitle={t.heritage.kicker}
            />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6012]">
              <Compass className="w-4 h-4" />
              <span>{t.heritage.kicker}</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#23190E]">
              {t.heritage.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B3A27] leading-relaxed">
              {t.heritage.body}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => handleSelectStudio('irab')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A6012] hover:text-[#23190E] transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t.heritage.exploreIrab}</span>
              </button>
              <span className="text-[#8A7356]" aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setTrialOpen(true)}
                className="text-xs font-semibold text-[#0F5C6E] hover:text-[#23190E] transition-colors cursor-pointer"
              >
                {t.heritage.launchTrial}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-[#8C5E1A]/20 mt-12 bg-[#FAF3E4]/85">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5A4630]">
          <p>{t.footer.tagline}</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleSelectStudio('astrolabe')}
              className="hover:text-[#23190E] transition-colors cursor-pointer"
            >
              {t.footer.linkAstrolabe}
            </button>
            <button
              type="button"
              onClick={() => handleSelectStudio('script')}
              className="hover:text-[#23190E] transition-colors cursor-pointer"
            >
              {t.footer.linkScript}
            </button>
            <button
              type="button"
              onClick={() => setTrialOpen(true)}
              className="hover:text-[#23190E] transition-colors cursor-pointer"
            >
              {t.footer.linkTrial}
            </button>
            <button
              type="button"
              onClick={handleToggleLang}
              className="text-[#0F5C6E] font-semibold hover:text-[#23190E] transition-colors cursor-pointer"
            >
              {t.switchLangBtn}
            </button>
          </div>
        </div>
      </footer>

      <DailyTrialModal
        lang={lang}
        isOpen={trialOpen}
        onClose={() => setTrialOpen(false)}
        onCompleteTrial={handleCompleteTrial}
      />
    </div>
  );
}
