import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  Flame,
  RotateCcw,
  ScrollText,
  Sparkles,
  Upload,
  Volume2,
} from 'lucide-react';
import { UILang } from '../i18n/translations';
import {
  LearningProgressState,
  ModuleKey,
  buildPortableSnapshot,
  computeRootMasteryPercent,
  getDueSrsCards,
  isStreakActiveToday,
} from '../utils/progressTracker';
import { speakArabic } from '../utils/audioEngine';
import { HERITAGE_OBJECTS } from '../data/heritageObjects';
import { ResilientImage } from './ResilientImage';

export type NavigableStudioId =
  | 'progress'
  | 'guide'
  | 'textbook'
  | 'immersion'
  | 'curriculum'
  | 'script'
  | 'astrolabe'
  | 'lexicon'
  | 'irab'
  | 'meter';

interface LearningProgressDashboardProps {
  lang: UILang;
  xp: number;
  rankTitle: string;
  progress: LearningProgressState;
  onNavigateStudio: (studio: NavigableStudioId, focusRootId?: string) => void;
  onOpenTrial: () => void;
  onResetProgress: () => void;
  onReviewSrsCard: (cardId: string, rating: 'again' | 'good' | 'mastered') => void;
  onImportLedger: (rawJson: string) => { ok: boolean; error?: string };
}

interface PathwayStep {
  stepNum: string;
  moduleKey: ModuleKey;
  studioId?: NavigableStudioId;
  titleAr: string;
  titleEn: string;
  goalAr: string;
  goalEn: string;
  howToCompleteAr: string;
  howToCompleteEn: string;
}

const PATHWAY_STEPS: PathwayStep[] = [
  {
    stepNum: '٠١',
    moduleKey: 'script',
    studioId: 'script',
    titleAr: 'الرسم الحجازي والمخارج الصوتية',
    titleEn: 'Hijazi Rasm & Makhārij',
    goalAr: 'اقرأ المخطوطات بلا نقط واضبط مخارج الضاد والعين والقاف.',
    goalEn: 'Decode un-dotted 7th-century outlines and master deep throat articulation.',
    howToCompleteAr: 'فكّ شفرة ٣ رقاع واستمع إلى ٤ مخارج حروف.',
    howToCompleteEn: 'Decode 3 rasm folios and listen to 4 articulation points.',
  },
  {
    stepNum: '٠٢',
    moduleKey: 'astrolabe',
    studioId: 'astrolabe',
    titleAr: 'أَسْطُرلاب الجذور والميزان الصرفي',
    titleEn: 'Root Astrolabe & Patterns',
    goalAr: 'حوّل الجذر الثلاثي عبر ٧ أوزان صرفية وحلّل جذوراً جديدة.',
    goalEn: 'Rotate 3-letter roots across 7 morphological patterns and solve forge missions.',
    howToCompleteAr: 'استكشف الأوزان وأتمّ تحديات الصياغة.',
    howToCompleteEn: 'Explore root patterns and complete forge challenges.',
  },
  {
    stepNum: '٠٣',
    moduleKey: 'lexicon',
    studioId: 'lexicon',
    titleAr: 'معجم قريش وبوصلة اللهجات',
    titleEn: 'Quraysh Lexicon & Tribal Compass',
    goalAr: 'قارن فصحى قريش بلهجات تميم وهذيل وطيّئ وحِمْير، وتعلّم عبارات مكة.',
    goalEn: 'Contrast Quraysh clarity with regional dialects and Makkahn hospitality idioms.',
    howToCompleteAr: 'زر ٥ مواضع على الخريطة واستمع للعبارات المكية.',
    howToCompleteEn: 'Survey all 5 tribal beacons and Makkahn phrases.',
  },
  {
    stepNum: '٠٤',
    moduleKey: 'irab',
    studioId: 'irab',
    titleAr: 'صناعة الإعراب وتقديم الكلام',
    titleEn: 'Iʿrāb Case-Ending Builder',
    goalAr: 'تحكّم في الضمّة والفتحة والكسرة لفهم المعنى عند التقديم البلاغي.',
    goalEn: 'Control -u, -a, and -i case endings across standard and fronted word order.',
    howToCompleteAr: 'استعرض جميع الحالات الإعرابية التفاعلية.',
    howToCompleteEn: 'Inspect all interactive case-ending variants.',
  },
  {
    stepNum: '٠٥',
    moduleKey: 'meter',
    studioId: 'meter',
    titleAr: 'أوزان الشعر وإيقاع عكاظ',
    titleEn: 'Poetic Meter & Duff Rhythm',
    goalAr: 'جرّب إيقاع الطويل والكامل والرجز وأكمل القافية الموزونة.',
    goalEn: 'Feel Tawīl, Kāmil, and Rajaz on the frame drum and complete classical rhymes.',
    howToCompleteAr: 'أكمل تحدي القافية في البحور الثلاثة.',
    howToCompleteEn: 'Solve the qāfiyah rhyme puzzles across poetic meters.',
  },
  {
    stepNum: '٠٦',
    moduleKey: 'textbook',
    studioId: 'textbook',
    titleAr: 'المتن النحوي والقراءة المتدرّجة (١٢ فصلاً)',
    titleEn: 'Textbook Track & Graded Readings (12 Chapters)',
    goalAr: 'ادرس أبواب الآجرّوميّة الاثني عشر مع المصادر الموثّقة واقرأ نصوصاً حجازية بالتشكيل أو بدونه.',
    goalEn: 'Study all 12 Al-Ājurrūmiyyah chapters with citations and read graded Hijazi prose.',
    howToCompleteAr: 'أتمّ اختبارات الفصول الاثني عشر بالترتيب المنهجي.',
    howToCompleteEn: 'Complete the comprehension checks across all 12 sequential chapters.',
  },
  {
    stepNum: '٠٧',
    moduleKey: 'immersion',
    studioId: 'immersion',
    titleAr: 'مجالس المحادثة ومختبر النطق',
    titleEn: '7th-Century Dialogue, Dictation & Speaking',
    goalAr: 'تحاور في مواقف مكة وعكاظ، وتدرّب على الإملاء، وسجّل صوتك لتقييم المخارج والإعراب.',
    goalEn: 'Roleplay Hijazi scenes, solve dictation, and record speech for Makhārij feedback.',
    howToCompleteAr: 'أكمل مشاهد الحوار وتدريبات الإملاء والنطق الصوتي.',
    howToCompleteEn: 'Complete dialogue scenes, dictation, and spoken mic exercises.',
  },
  {
    stepNum: '٠٨',
    moduleKey: 'curriculum',
    studioId: 'curriculum',
    titleAr: 'المسار المنهجي والإنشاء النحوي',
    titleEn: 'Systematic Path & Composition Lab',
    goalAr: 'خض تمارين المراحل الأربع المتجددة واكتب جملاً يصححها المحرك النحوي.',
    goalEn: 'Complete adaptive 4-stage drills and compose sentences for live Iʿrāb grading.',
    howToCompleteAr: 'أجب عن التمارين الذكية وصحّح جملتك.',
    howToCompleteEn: 'Complete adaptive drills and submit an Arabic composition.',
  },
  {
    stepNum: '٠٩',
    moduleKey: 'trial',
    titleAr: 'الاختبار اليومي الشامل (٨ أسئلة)',
    titleEn: 'Daily 8-Question Mastery Trial',
    goalAr: 'اختبر حصيلتك في الجذور واللهجات والرسم والإعراب في اختبار موقوت.',
    goalEn: 'Validate your command across roots, dialects, rasm, and Iʿrāb.',
    howToCompleteAr: 'أتمّ الأسئلة الثمانية بنتيجة ٦/٨ فأكثر.',
    howToCompleteEn: 'Finish all 8 questions with 6/8 or higher.',
  },
];

function getNextRankGoal(xp: number, lang: UILang): { nextLabel: string; targetXp: number } {
  if (xp < 45) {
    return { nextLabel: lang === 'ar' ? 'سمير عكاظ' : 'Ukaz Listener', targetXp: 45 };
  }
  if (xp < 110) {
    return { nextLabel: lang === 'ar' ? 'نحويّ الحجاز' : 'Hijaz Grammarian', targetXp: 110 };
  }
  if (xp < 200) {
    return { nextLabel: lang === 'ar' ? 'إمام البيان' : 'Master of Bayān', targetXp: 200 };
  }
  return { nextLabel: lang === 'ar' ? 'ذروة البيان' : 'Peak Mastery', targetXp: Math.max(300, xp) };
}

export function LearningProgressDashboard({
  lang,
  xp,
  rankTitle,
  progress,
  onNavigateStudio,
  onOpenTrial,
  onResetProgress,
  onReviewSrsCard,
  onImportLedger,
}: LearningProgressDashboardProps) {
  const [srsRevealed, setSrsRevealed] = useState(false);
  const [transferNotice, setTransferNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const rootEntries = Object.values(progress.rootMastery);
  const completedCount = PATHWAY_STEPS.filter(
    (s) => (progress.modulesProgress[s.moduleKey] || 0) >= 100 || progress.completedModules.includes(s.moduleKey)
  ).length;
  const masteredRootsCount = rootEntries.filter((r) => computeRootMasteryPercent(r) >= 70).length;
  const { nextLabel, targetXp } = getNextRankGoal(xp, lang);
  const rankProgressPct = Math.min(100, Math.round((xp / targetXp) * 100));

  const dueSrsCards = getDueSrsCards(progress.srsQueue);
  const activeSrsCard = dueSrsCards[0] || null;
  const currentStreak = progress.streak?.current ?? 0;
  const longestStreak = progress.streak?.longest ?? 0;
  const streakToday = isStreakActiveToday(progress.streak);
  const jubahPreview = HERITAGE_OBJECTS[0];

  const handleExportSnapshot = () => {
    try {
      const json = buildPortableSnapshot(xp, progress);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bayan-quraysh-ledger-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setTransferNotice({
        kind: 'ok',
        text:
          lang === 'ar'
            ? 'تم تنزيل ملف السجل بنجاح. يمكنك استيراده على أي جهاز آخر.'
            : 'Progress ledger exported as JSON. Import this file on any device.',
      });
    } catch {
      setTransferNotice({
        kind: 'err',
        text:
          lang === 'ar' ? 'تعذّر تصدير السجل.' : 'Could not export progress snapshot.',
      });
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = onImportLedger(text);
      if (res.ok) {
        setTransferNotice({
          kind: 'ok',
          text:
            lang === 'ar'
              ? 'تم استعادة السجل والنقاط وحفظها في هذا المتصفح!'
              : 'Progress snapshot restored cleanly to this browser!',
        });
      } else {
        setTransferNotice({
          kind: 'err',
          text:
            res.error ||
            (lang === 'ar' ? 'ملف السجل غير صالح.' : 'Invalid progress snapshot file.'),
        });
      }
    } catch {
      setTransferNotice({
        kind: 'err',
        text:
          lang === 'ar' ? 'تعذّرت قراءة الملف المختار.' : 'Unable to read the selected file.',
      });
    }
  };

  return (
    <section className="space-y-10" aria-labelledby="progress-scroll-heading">
      {/* Header Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">
            {lang === 'ar'
              ? 'طومار الإنجاز والخريطة المنهجية · المراجعة المتباعدة · الحفظ المحلي المتنقل'
              : 'Mastery Scroll & Pathway · Daily SRS Review · Portable JSON Ledger'}
          </p>
          <h2 id="progress-scroll-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {lang === 'ar'
              ? 'لوحة تقدّمك في فصحى قريش وإتقان الجذور'
              : 'Your Quraysh Fuṣḥā Mastery Scroll & Pathway'}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">
            {lang === 'ar'
              ? 'يتسجّل كل تمرين تحلّه وكل جذر تديره في هذا الطومار المحفوظ محلياً، مع بطاقات مراجعة متباعدة وإمكانية تصدير السجل ونقله بين الأجهزة.'
              : 'Every drill solved, chapter passed, and root mastered records automatically onto your local ledger—paired with daily Spaced Repetition cards and portable JSON backup.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateStudio('guide')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'كيف أستخدم المنصة؟' : 'How App Works'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportSnapshot}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#8C5E1A]/30 text-xs font-medium text-[#23190E] hover:border-[#0F5C6E] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#9A6012]" />
            <span>{lang === 'ar' ? 'تصدير السجل' : 'Export JSON'}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#8C5E1A]/30 text-xs font-medium text-[#23190E] hover:border-[#0F5C6E] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#0F5C6E]" />
            <span>{lang === 'ar' ? 'استيراد سجل' : 'Import JSON'}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#8C5E1A]/25 text-xs text-[#735A3D] hover:text-[#23190E] hover:border-[#8C5E1A]/50 transition-colors cursor-pointer"
            title={lang === 'ar' ? 'تصفير السجل' : 'Reset Ledger'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'تصفير' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {transferNotice && (
        <div
          role="status"
          className={`text-xs rounded-xl px-4 py-3 border ${
            transferNotice.kind === 'ok'
              ? 'bg-[#0F766E]/10 border-[#0F766E]/35 text-[#0F5C6E]'
              : 'bg-[#FEF3C7] border-[#B45309]/35 text-[#78350F]'
          }`}
        >
          {transferNotice.text}
        </div>
      )}

      {/* VISUALLY STYLIZED PARCHMENT SCROLL (طومار الإنجاز) */}
      <div className="relative mx-auto max-w-full">
        {/* Top Wooden & Brass Scroll Roller */}
        <div className="relative h-6 flex items-center justify-between px-1">
          <div className="w-6 h-6 rounded-full bg-gradient-to-b from-[#D4A24E] to-[#7C5114] border border-[#5B3B0D] shrink-0 shadow-sm" />
          <div className="flex-1 h-4 bg-gradient-to-b from-[#7E5228] via-[#A97441] to-[#593617] border-y border-[#3D240E] mx-0.5 rounded-sm flex items-center justify-around px-6">
            <span className="w-8 h-1 rounded-full bg-[#E5C17A]/60" />
            <span className="w-16 h-1 rounded-full bg-[#E5C17A]/60" />
            <span className="w-8 h-1 rounded-full bg-[#E5C17A]/60" />
          </div>
          <div className="w-6 h-6 rounded-full bg-gradient-to-b from-[#D4A24E] to-[#7C5114] border border-[#5B3B0D] shrink-0 shadow-sm" />
        </div>

        {/* Scroll Parchment Body */}
        <div
          className="mx-3 sm:mx-5 px-5 sm:px-10 py-8 sm:py-10 border-x-2 border-[#8C5E1A]/35 shadow-sm relative overflow-hidden"
          style={{
            background:
              'linear-gradient(180deg, #EFE0BD 0%, #FAF1DA 7%, #FDF7E7 50%, #FAF0D7 93%, #EAD6AE 100%)',
          }}
        >
          {/* Subtle Top & Bottom Geometric Medallion Line (Strictly Aniconic) */}
          <div className="flex items-center justify-between border-b border-[#8C5E1A]/25 pb-6 mb-8 flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#0F5C6E]/10 border border-[#0F5C6E]/30 flex items-center justify-center shrink-0">
                <ScrollText className="w-6 h-6 text-[#0F5C6E]" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#9A6012]">
                  {lang === 'ar' ? 'طُومَارُ الإِتْقَانِ العِلْمِيّ' : 'CLASSICAL SCHOLAR LEDGER'}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E]">
                  {rankTitle}
                </h3>
              </div>
            </div>

            {/* Primary Scroll Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-center sm:text-start">
              <div>
                <p className="text-xs text-[#735A3D]">{lang === 'ar' ? 'نقاط الإتقان' : 'Total XP'}</p>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#0F5C6E] tabular-nums">
                  {xp}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{lang === 'ar' ? 'السلسلة اليومية' : 'Daily Streak'}</p>
                <div className="inline-flex items-center gap-1.5">
                  <Flame
                    className={`w-5 h-5 ${
                      streakToday ? 'text-[#B45309] fill-[#D97706]/30' : 'text-[#9A6012]'
                    }`}
                  />
                  <span className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#9A6012] tabular-nums">
                    {currentStreak}
                  </span>
                </div>
                {longestStreak > 0 && (
                  <p className="text-[11px] text-[#735A3D] tabular-nums">
                    {lang === 'ar' ? `الأطول: ${longestStreak}` : `Best: ${longestStreak}`}
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{lang === 'ar' ? 'الوحدات المكتملة' : 'Modules Done'}</p>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#9A6012] tabular-nums">
                  {completedCount}/{PATHWAY_STEPS.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{lang === 'ar' ? 'الجذور المتقنة' : 'Mastered Roots'}</p>
                <p className="font-mono-tech text-2xl sm:text-3xl font-bold text-[#23190E] tabular-nums">
                  {masteredRootsCount}/{rootEntries.length}
                </p>
              </div>
            </div>
          </div>

          {/* Rank Progress Gauge */}
          <div className="mb-8 space-y-2">
            <div className="flex flex-wrap items-center justify-between text-xs text-[#5A4630] gap-2 tabular-nums">
              <span>
                {lang === 'ar'
                  ? `التقدّم نحو مرتبة «${nextLabel}»`
                  : `Progress toward rank: ${nextLabel}`}
              </span>
              <span className="font-mono-tech text-[#9A6012] font-semibold">
                {xp} / {targetXp} XP ({rankProgressPct}%)
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#E5D3B3] overflow-hidden border border-[#8C5E1A]/20">
              <div
                className="h-full bg-gradient-to-r from-[#9A6012] to-[#0F5C6E] transition-all duration-300"
                style={{ width: `${rankProgressPct}%` }}
              />
            </div>
          </div>

          {/* Completed Modules Status Grid Inside the Scroll */}
          <div className="space-y-4 mb-9">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-lg font-semibold text-[#23190E]">
                {lang === 'ar' ? 'حالة الوحدات التعليمية في المسار' : 'Completed & Active Curriculum Modules'}
              </h4>
              {progress.trialBestScore && (
                <span className="text-xs font-mono-tech text-[#0F5C6E] font-medium tabular-nums">
                  {lang === 'ar'
                    ? `أعلى نتيجة في الاختبار اليومي: ${progress.trialBestScore.score}/${progress.trialBestScore.total}`
                    : `Best Daily Trial: ${progress.trialBestScore.score}/${progress.trialBestScore.total}`}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {PATHWAY_STEPS.map((step) => {
                const pct = Math.min(100, progress.modulesProgress[step.moduleKey] || 0);
                const isDone = pct >= 100 || progress.completedModules.includes(step.moduleKey);
                return (
                  <button
                    key={step.moduleKey}
                    type="button"
                    onClick={() => {
                      if (step.studioId) {
                        onNavigateStudio(step.studioId);
                      } else {
                        onOpenTrial();
                      }
                    }}
                    className={`text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-2.5 ${
                      isDone
                        ? 'bg-[#0F766E]/10 border-[#0F5C6E]/45'
                        : 'bg-[#FFFBF2]/90 border-[#8C5E1A]/20 hover:border-[#0F5C6E]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tech tabular-nums">
                      <span className="text-[#9A6012] font-semibold">{step.stepNum}</span>
                      <span className={`inline-flex items-center gap-1 font-semibold ${isDone ? 'text-[#0F5C6E]' : 'text-[#5A4630]'}`}>
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5C6E]" />}
                        <span>
                          {isDone
                            ? lang === 'ar'
                              ? 'مكتمل'
                              : 'Completed'
                            : `${pct}%`}
                        </span>
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#23190E] leading-snug">
                      {lang === 'ar' ? step.titleAr : step.titleEn}
                    </p>
                    <div className="h-1.5 w-full rounded-full bg-[#E5D3B3] overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isDone ? 'bg-[#0F5C6E]' : 'bg-[#9A6012]'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QURAYSH VOCABULARY ROOTS MASTERY VISUALIZER */}
          <div className="pt-8 border-t border-[#8C5E1A]/25 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h4 className="font-display text-xl font-semibold text-[#23190E]">
                  {lang === 'ar'
                    ? 'خريطة إتقان جذور مفردات قريش'
                    : 'Quraysh Vocabulary Roots Mastery Visualizer'}
                </h4>
                <p className="text-xs sm:text-sm text-[#5A4630] mt-0.5">
                  {lang === 'ar'
                    ? 'يرتفع إتقان كل جذر عند استكشاف أوزانه السبعة وحل تحدي الصياغة والاستماع لنطقه الفصيح. اضغط على أي جذر للتدرّب عليه مباشرة.'
                    : 'Mastery grows as you inspect all 7 morphological patterns, solve the forge mission, and listen to authentic pronunciation. Click any root to practice it directly.'}
                </p>
              </div>
              <span className="text-xs font-mono-tech text-[#735A3D] shrink-0">
                {lang === 'ar' ? '٧ أوزان + صياغة + نطق' : '7 Patterns + Forge + Audio'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {rootEntries.map((root) => {
                const pct = computeRootMasteryPercent(root);
                const statusLabel =
                  pct >= 70
                    ? lang === 'ar'
                      ? 'مُتْقَن'
                      : 'Mastered'
                    : pct > 0
                      ? lang === 'ar'
                        ? 'قيد التدرّب'
                        : 'Practicing'
                      : lang === 'ar'
                        ? 'جديد'
                        : 'New';

                const strokeDasharray = 2 * Math.PI * 20;
                const strokeDashoffset = strokeDasharray * (1 - pct / 100);

                return (
                  <div
                    key={root.id}
                    className="p-4 rounded-xl bg-[#FFFBF2] border border-[#8C5E1A]/25 flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        {/* Geometric Radial Mastery Ring */}
                        <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                          <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90">
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              fill="none"
                              stroke="#E5D3B3"
                              strokeWidth="4"
                            />
                            <circle
                              cx="24"
                              cy="24"
                              r="20"
                              fill="none"
                              stroke={pct >= 70 ? '#0F5C6E' : '#9A6012'}
                              strokeWidth="4"
                              strokeDasharray={strokeDasharray}
                              strokeDashoffset={strokeDashoffset}
                              strokeLinecap="round"
                            />
                          </svg>
                          <span className="absolute text-[10px] font-mono-tech font-bold text-[#23190E] tabular-nums">
                            {pct}%
                          </span>
                        </div>

                        <div>
                          <p dir="rtl" lang="ar" className="font-arabic text-xl font-bold text-[#23190E]">
                            {root.letters.join(' - ')}
                          </p>
                          <p className="text-[11px] font-medium text-[#9A6012]">
                            {statusLabel} · {root.patternsExplored.length}/7
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => speakArabic(root.letters.join(' '), 0)}
                        className="p-2 rounded-lg text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors cursor-pointer"
                        aria-label={`${lang === 'ar' ? 'انطق جذر' : 'Hear root'} ${root.letters.join('')}`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs text-[#3F3222] leading-snug">
                      {lang === 'ar' ? root.coreMeaningAr : root.coreMeaning}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#8C5E1A]/15">
                      <span className="text-[11px] font-mono-tech text-[#735A3D]">
                        {root.forgeSolved
                          ? lang === 'ar'
                            ? '✓ الصياغة مجتازة'
                            : '✓ Forge solved'
                          : lang === 'ar'
                            ? 'بانتظار الصياغة'
                            : 'Forge open'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigateStudio('astrolabe', root.id)}
                        className="text-xs font-semibold text-[#0F5C6E] hover:underline cursor-pointer"
                      >
                        {lang === 'ar' ? 'تدرّب ←' : 'Practice →'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Achievements Log inside the Scroll */}
          {progress.xpHistory.length > 0 && (
            <div className="mt-8 pt-6 border-t border-[#8C5E1A]/20">
              <p className="text-xs font-semibold text-[#735A3D] mb-3">
                {lang === 'ar' ? 'أحدث ما سُجّل في طومارك' : 'Recent Recorded Milestones'}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#3F3222]">
                {progress.xpHistory.slice(0, 6).map((item) => (
                  <span key={item.id} className="inline-flex items-center gap-1.5 tabular-nums">
                    <span className="font-mono-tech font-semibold text-[#0F5C6E]">+{item.amount}</span>
                    <span>{item.label}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Wooden & Brass Scroll Roller */}
        <div className="relative h-6 flex items-center justify-between px-1">
          <div className="w-6 h-6 rounded-full bg-gradient-to-b from-[#D4A24E] to-[#7C5114] border border-[#5B3B0D] shrink-0 shadow-sm" />
          <div className="flex-1 h-4 bg-gradient-to-b from-[#7E5228] via-[#A97441] to-[#593617] border-y border-[#3D240E] mx-0.5 rounded-sm flex items-center justify-around px-6">
            <span className="w-8 h-1 rounded-full bg-[#E5C17A]/60" />
            <span className="w-16 h-1 rounded-full bg-[#E5C17A]/60" />
            <span className="w-8 h-1 rounded-full bg-[#E5C17A]/60" />
          </div>
          <div className="w-6 h-6 rounded-full bg-gradient-to-b from-[#D4A24E] to-[#7C5114] border border-[#5B3B0D] shrink-0 shadow-sm" />
        </div>
      </div>

      {/* DAILY SPACED REPETITION REVIEW (SRS) QUEUE */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8C5E1A]/15 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6012]">
              <Sparkles className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? 'التكرار المتباعد اليومي · مراجعة ما تعلّمته لتثبيته'
                  : 'Daily Spaced Repetition Review · Active Recall'}
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-[#23190E]">
              {lang === 'ar'
                ? 'بطاقات استرجاع المتون والجذور المستحقة اليوم'
                : 'Due Matn & Root Memory Cards'}
            </h3>
          </div>

          <span className="text-xs font-mono-tech text-[#0F5C6E] font-semibold tabular-nums">
            {lang === 'ar'
              ? `المستحق للمراجعة الآن: ${dueSrsCards.length} / ${progress.srsQueue.length}`
              : `Due Now: ${dueSrsCards.length} / ${progress.srsQueue.length}`}
          </span>
        </div>

        {activeSrsCard ? (
          <div className="p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#735A3D]">
              <span className="font-medium text-[#9A6012]">{activeSrsCard.sourceRef}</span>
              <span className="font-mono-tech tabular-nums">
                {lang === 'ar'
                  ? `التكرارات السابقة: ${activeSrsCard.reps}`
                  : `Prior Reps: ${activeSrsCard.reps}`}
              </span>
            </div>

            <p className="font-display text-lg sm:text-xl font-semibold text-[#23190E] leading-relaxed">
              {lang === 'ar' ? activeSrsCard.promptAr : activeSrsCard.promptEn}
            </p>

            {!srsRevealed ? (
              <button
                type="button"
                onClick={() => setSrsRevealed(true)}
                className="px-5 py-2.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'اكشف الجواب الفصيح' : 'Reveal Answer'}
              </button>
            ) : (
              <div className="space-y-4 pt-3 border-t border-[#8C5E1A]/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#FFFBF2] border border-[#8C5E1A]/20">
                  <div className="space-y-1">
                    <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#23190E]">
                      {activeSrsCard.answerAr}
                    </p>
                    {lang === 'en' && (
                      <p className="text-xs text-[#4B3A27]">{activeSrsCard.answerEn}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakArabic(activeSrsCard.answerAr, 0)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 shrink-0 self-start cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'انطق الجواب' : 'Hear Answer'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onReviewSrsCard(activeSrsCard.id, 'again');
                      setSrsRevealed(false);
                    }}
                    className="px-4 py-2 rounded-lg border border-[#B45309]/40 bg-[#FEF3C7]/70 text-xs font-medium text-[#78350F] hover:bg-[#FEF3C7] cursor-pointer"
                  >
                    {lang === 'ar' ? 'أعدها بعد ١٠ دقائق' : 'Again (10m)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onReviewSrsCard(activeSrsCard.id, 'good');
                      setSrsRevealed(false);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] cursor-pointer"
                  >
                    {lang === 'ar'
                      ? `جيدة (+${Math.min(21, Math.max(1, activeSrsCard.intervalDays * 2))} أيام)`
                      : `Good (${Math.min(21, Math.max(1, activeSrsCard.intervalDays * 2))}d)`}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onReviewSrsCard(activeSrsCard.id, 'mastered');
                      setSrsRevealed(false);
                    }}
                    className="px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] cursor-pointer"
                  >
                    {lang === 'ar'
                      ? `متقنة (+${Math.min(30, Math.max(7, activeSrsCard.intervalDays * 3))} يوماً)`
                      : `Mastered (${Math.min(30, Math.max(7, activeSrsCard.intervalDays * 3))}d)`}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-[#0F766E]/10 border border-[#0F5C6E]/30 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#0F5C6E] shrink-0" />
              <p className="text-sm text-[#0F5C6E] font-medium">
                {lang === 'ar'
                  ? 'أتممت جميع بطاقات المراجعة المستحقة اليوم! ستتجدد البطاقات تلقائياً عند حلول موعدها.'
                  : 'All due Spaced Repetition cards for today are complete! Cards will reappear automatically on schedule.'}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* CLEAR SECTION-BY-SECTION LEARNING PATHWAY */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#8C5E1A]/15 pb-4">
          <div>
            <p className="text-xs font-medium text-[#9A6012]">
              {lang === 'ar' ? 'خارطة التعلّم الموصى بها' : 'Recommended Sequential Pathway'}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#23190E] mt-1">
              {lang === 'ar'
                ? 'كيف تتنقّل بين أقسام المنصة بالترتيب الصحيح؟'
                : 'Clear Step-by-Step Pathway Across Every App Section'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onNavigateStudio('guide')}
            className="text-xs font-semibold text-[#0F5C6E] hover:underline cursor-pointer shrink-0"
          >
            {lang === 'ar' ? 'افتح الدليل الكامل والمصوّرات ←' : 'Open Full Guide & Visual Helpers →'}
          </button>
        </div>

        <div className="space-y-3">
          {PATHWAY_STEPS.map((step) => {
            const pct = Math.min(100, progress.modulesProgress[step.moduleKey] || 0);
            const isDone = pct >= 100 || progress.completedModules.includes(step.moduleKey);
            return (
              <div
                key={`pathway-${step.moduleKey}`}
                className="p-4 sm:p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/20 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-mono-tech text-sm font-bold shrink-0 ${
                      isDone
                        ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                        : 'bg-[#F3E6CC] text-[#9A6012] border border-[#8C5E1A]/25'
                    }`}
                  >
                    {step.stepNum}
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-base font-semibold text-[#23190E]">
                        {lang === 'ar' ? step.titleAr : step.titleEn}
                      </h4>
                      <span className="text-xs text-[#735A3D] font-mono-tech tabular-nums">
                        · {pct}%
                      </span>
                    </div>
                    <p className="text-sm text-[#3F3222]">
                      {lang === 'ar' ? step.goalAr : step.goalEn}
                    </p>
                    <p className="text-xs text-[#735A3D]">
                      <strong className="text-[#9A6012]">
                        {lang === 'ar' ? 'شرط الإتمام: ' : 'Completion Goal: '}
                      </strong>
                      {lang === 'ar' ? step.howToCompleteAr : step.howToCompleteEn}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (step.studioId) {
                      onNavigateStudio(step.studioId);
                    } else {
                      onOpenTrial();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors self-start lg:self-center whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {step.studioId
                      ? lang === 'ar'
                        ? 'ادخل القسم'
                        : 'Open Section'
                      : lang === 'ar'
                        ? 'ابدأ الاختبار'
                        : 'Start Trial'}
                  </span>
                  {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Featured Visual Helper Callout (الجُعْبَة وأدوات العرب) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl overflow-hidden shadow-sm">
        <div className="lg:col-span-5 min-h-[220px]">
          <ResilientImage
            src={jubahPreview.imageSrc}
            alt={lang === 'ar' ? jubahPreview.titleAr : jubahPreview.titleEn}
            className="w-full h-full object-cover"
            fallbackTitle={jubahPreview.arabicWord}
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6012]">
            <Compass className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? 'معجم المُصَوَّرات التراثية · شاهد ما يصعب تخيّله'
                : 'Visual Heritage Helpers · Picturing Classical Objects'}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-[#23190E]">
            {lang === 'ar'
              ? 'ما هي «الجُعْبَة» و«الأَدِيم» و«العَلَم» في نصوص القرن السابع؟'
              : 'What Are Al-Juʿbah, Al-Adīm, and Al-ʿAlam in 7th-Century Texts?'}
          </h3>
          <p className="text-sm text-[#4B3A27] leading-relaxed">
            {lang === 'ar'
              ? 'تظهر في الشواهد العربية أدوات مادية قديمة يصعب تصورها بمجرد القراءة. في قسم «دليل التعلّم والمصوّرات» تجد صوراً متحفية ورسوماً هندسية لكل أداة مع جذرها اللغوي ونطقها الفصيح.'
              : 'Classical examples reference tangible 7th-century tools—such as al-juʿbah (leather arrow quiver), al-adīm (tanned writing parchment), and al-ʿalam (stone waymarker). Inspect full museum visuals and schematic breakdowns in the Guide tab.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigateStudio('guide')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'تصفّح مصوّرات الجُعْبَة والأدوات' : 'Open Visual Helpers Atlas'}</span>
              {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
            </button>
            <button
              type="button"
              onClick={() => speakArabic(jubahPreview.arabicWord, 0)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'انطق: الجُعْبَة' : 'Hear: Al-Juʿbah'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
