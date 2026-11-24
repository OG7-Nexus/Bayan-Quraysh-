import { useEffect, useState } from 'react';
import { Award, BookOpen, Check, Loader2, PenTool, RefreshCw, Volume2 } from 'lucide-react';
import { speakArabic, playToneFeedback } from '../utils/audioEngine';
import { UILang } from '../i18n/translations';

interface SystematicPathStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'curriculum', percent: number) => void;
}

interface GeneratedDrill {
  promptAr: string;
  promptEn: string;
  arabicCue: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

interface CompositionEvaluation {
  isValidFusha: boolean;
  score: number;
  vocalizedRevision: string;
  feedbackAr: string;
  feedbackEn: string;
  irabBreakdownAr: string;
  irabBreakdownEn: string;
}

const STAGES = [
  {
    id: 1,
    titleAr: 'المرحلة ١: الرسم الحجازي والمخارج',
    titleEn: 'Stage 1: Hijazi Rasm & Makhārij',
    descAr: 'التمييز بين الحروف المتشابهة بلا نقط وضبط مخارج الضاد والعين والقاف.',
    descEn: 'Distinguishing un-dotted skeletal script and mastering throat/emphatic articulation.',
    compositionPromptAr: 'اكتب جملة قصيرة تتضمن كلمة تبدأ بحرف الضاد أو القاف (مثل: ضِيَاء القَمَر أو قَلَم الكَاتِب).',
    compositionPromptEn: 'Write a short Classical Arabic phrase containing Ḍād or Qāf (e.g., light of the moon or the scribe’s pen).',
  },
  {
    id: 2,
    titleAr: 'المرحلة ٢: الجذور الثلاثية والأوزان',
    titleEn: 'Stage 2: Triliteral Roots & Awzān',
    descAr: 'بناء اسم الفاعل واسم المفعول واسم المكان من الجذور القرشية الأصيلة.',
    descEn: 'Deriving active agents, passive recipients, and place nouns from 3-letter roots.',
    compositionPromptAr: 'صُغ جملة فصيحة توظف فيها اسم مكان على وزن «مَفْعَل» (مثل: مَعْلَم أو مَنَار أو مَكْتَب).',
    compositionPromptEn: 'Compose a sentence using a Place Noun on pattern Mafʿal (such as maʿlam, manār, or maktab).',
  },
  {
    id: 3,
    titleAr: 'المرحلة ٣: صناعة الإعراب والتقديم',
    titleEn: 'Stage 3: Iʿrāb & Rhetorical Word Order',
    descAr: 'ضبط الفاعل المرفوع والمفعول المنصوب والمجرور وتقديم الأهم بلاغياً.',
    descEn: 'Controlling nominative, accusative, and genitive endings across standard and fronted word orders.',
    compositionPromptAr: 'اكتب جملة فعلية تصف الطبيعة أو العلم، واضبط آخر الفاعل بالضمة والمفعول بالفتحة.',
    compositionPromptEn: 'Write a verbal sentence describing nature or knowledge with clear nominative (-u) and accusative (-a) endings.',
  },
  {
    id: 4,
    titleAr: 'المرحلة ٤: فصحى قريش وبلاغة عكاظ',
    titleEn: 'Stage 4: Quraysh Fuṣḥā & Ukaz Eloquence',
    descAr: 'مقارنة الفصحى القرشية بلهجات القبائل وصياغة عبارات الضيافة والحكمة.',
    descEn: 'Contrasting Quraysh clarity with tribal variants and crafting classical hospitality/wisdom.',
    compositionPromptAr: 'اكتب عبارة ترحيب أو حكمة على نهج أهل مكة في القرن السابع الميلادي.',
    compositionPromptEn: 'Compose a classical Makkahn greeting or proverb in 7th-century Hijazi style.',
  },
];

export function SystematicPathStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: SystematicPathStudioProps) {
  const [activeStageId, setActiveStageId] = useState<number>(1);
  const [masteryByStage, setMasteryByStage] = useState<Record<number, number>>(() => {
    try {
      const saved = localStorage.getItem('bayan_stage_mastery');
      return saved ? JSON.parse(saved) : { 1: 20, 2: 0, 3: 0, 4: 0 };
    } catch {
      return { 1: 20, 2: 0, 3: 0, 4: 0 };
    }
  });

  const [drills, setDrills] = useState<GeneratedDrill[]>([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [loadingDrills, setLoadingDrills] = useState(false);
  const [drillError, setDrillError] = useState<string | null>(null);

  const [userSentence, setUserSentence] = useState('');
  const [evaluating, setEvaluating] = useState(false);
  const [evalResult, setEvalResult] = useState<CompositionEvaluation | null>(null);
  const [evalError, setEvalError] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('bayan_stage_mastery', JSON.stringify(masteryByStage));
    } catch {
      // Ignore storage failures
    }
    const avgPct = Math.round(
      ((masteryByStage[1] || 0) +
        (masteryByStage[2] || 0) +
        (masteryByStage[3] || 0) +
        (masteryByStage[4] || 0)) /
        4
    );
    onRecordModuleProgress?.('curriculum', avgPct);
  }, [masteryByStage]);

  const activeStage = STAGES.find((s) => s.id === activeStageId) || STAGES[0];
  const currentDrill = drills[drillIdx];

  const handleFetchDrills = async (stageIdToLoad = activeStageId) => {
    setLoadingDrills(true);
    setDrillError(null);
    setSelectedChoice(null);
    try {
      const stageObj = STAGES.find((s) => s.id === stageIdToLoad) || STAGES[0];
      const res = await fetch('/api/systematic-drill', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stageId: stageIdToLoad,
          topic: stageObj.titleEn,
        }),
      });
      const data = await res.json();
      if (!res.ok || !Array.isArray(data.drills) || data.drills.length === 0) {
        throw new Error(data.error || 'Could not generate drills.');
      }
      setDrills(data.drills);
      setDrillIdx(0);
    } catch (err: unknown) {
      setDrillError(err instanceof Error ? err.message : 'Error loading drills.');
    } finally {
      setLoadingDrills(false);
    }
  };

  const handleAnswerDrill = (choiceIdx: number) => {
    if (selectedChoice !== null || !currentDrill) return;
    setSelectedChoice(choiceIdx);
    const correct = choiceIdx === currentDrill.correctIndex;
    playToneFeedback(correct);
    if (correct) {
      setMasteryByStage((prev) => ({
        ...prev,
        [activeStageId]: Math.min(100, (prev[activeStageId] || 0) + 15),
      }));
      onEarnXp(
        20,
        lang === 'ar'
          ? `إتقان المرحلة ${activeStageId}`
          : `Mastered Stage ${activeStageId} drill`
      );
    }
  };

  const handleEvaluateSentence = async () => {
    if (!userSentence.trim()) return;
    setEvaluating(true);
    setEvalError(null);
    setEvalResult(null);
    try {
      const prompt =
        lang === 'ar' ? activeStage.compositionPromptAr : activeStage.compositionPromptEn;
      const res = await fetch('/api/evaluate-composition', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetPrompt: prompt,
          userSentence: userSentence.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || typeof data.score !== 'number') {
        throw new Error(data.error || 'Evaluation failed.');
      }
      setEvalResult(data);
      playToneFeedback(data.score >= 65);
      if (data.score >= 65) {
        setMasteryByStage((prev) => ({
          ...prev,
          [activeStageId]: Math.min(100, (prev[activeStageId] || 0) + 20),
        }));
        onEarnXp(
          30,
          lang === 'ar' ? 'إنشاء جملة فصيحة' : 'Classical Arabic composition'
        );
      }
    } catch (err: unknown) {
      setEvalError(err instanceof Error ? err.message : 'Evaluation error.');
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <section className="space-y-8" aria-labelledby="systematic-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">
            {lang === 'ar'
              ? 'المسار المنهجي المتدرّج · تقييم وتوليد بالذكاء اللغوي'
              : 'Systematic Mastery Curriculum · Dynamic AI Drills & Grading'}
          </p>
          <h2
            id="systematic-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance"
          >
            {lang === 'ar'
              ? 'مسار التعلّم المنهجي: من الرسم إلى البلاغة'
              : 'Progressive 4-Stage Quraysh Fuṣḥā Curriculum'}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">
            {lang === 'ar'
              ? 'بدلاً من القراءة السطحية، يتدرّج معك المنهج عبر ٤ مراحل مترابطة بتمارين لا نهائية وتصحيح إنشائي فوري لكتابتك العربية مع نطق بصوت عربي رجالي فصيح.'
              : 'Progress systematically through 4 structured stages with unlimited dynamic drills and live classical grammar evaluation of sentences you compose.'}
          </p>
        </div>
      </div>

      {/* 4-Stage Mastery Ladder */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {STAGES.map((stage) => {
          const isActive = stage.id === activeStageId;
          const pct = masteryByStage[stage.id] || 0;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => {
                setActiveStageId(stage.id);
                setDrills([]);
                setSelectedChoice(null);
                setEvalResult(null);
              }}
              className={`text-start p-5 rounded-xl border transition-colors cursor-pointer space-y-3 ${
                isActive
                  ? 'bg-[#FFFBF2] border-[#0F5C6E] shadow-sm'
                  : 'bg-[#F7EEDB]/90 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs font-mono-tech tabular-nums">
                <span className={isActive ? 'text-[#0F5C6E] font-semibold' : 'text-[#735A3D]'}>
                  {lang === 'ar' ? `المرحلة ٠${stage.id}` : `Stage 0${stage.id}`}
                </span>
                <span className="text-[#9A6012] font-semibold">{pct}%</span>
              </div>
              <p className="font-display text-base font-semibold text-[#23190E]">
                {lang === 'ar' ? stage.titleAr.replace(/^المرحلة \d+:\s*/, '') : stage.titleEn.replace(/^Stage \d+:\s*/, '')}
              </p>
              <p className="text-xs text-[#5A4630] leading-relaxed">
                {lang === 'ar' ? stage.descAr : stage.descEn}
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#E5D3B3] overflow-hidden">
                <div
                  className="h-full bg-[#0F5C6E] transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Two-Column Active Practice: Dynamic Drills + Free Arabic Composition Lab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Unlimited Systematic Drills */}
        <div className="lg:col-span-6 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#0F5C6E]">
                {lang === 'ar' ? activeStage.titleAr : activeStage.titleEn}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#23190E] mt-0.5">
                {lang === 'ar' ? 'تمارين تطبيقية متجددة' : 'Adaptive Mastery Drills'}
              </h3>
            </div>

            <button
              type="button"
              disabled={loadingDrills}
              onClick={() => handleFetchDrills(activeStageId)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {loadingDrills ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" />
              )}
              <span>
                {loadingDrills
                  ? lang === 'ar'
                    ? 'جاري التوليد...'
                    : 'Generating...'
                  : drills.length > 0
                    ? lang === 'ar'
                      ? 'تمارين جديدة'
                      : 'New Drills'
                    : lang === 'ar'
                      ? 'ابدأ تمارين المرحلة'
                      : 'Generate Stage Drills'}
              </span>
            </button>
          </div>

          {drillError && (
            <div className="p-4 rounded-lg bg-[#B45309]/10 border border-[#B45309]/30 text-sm text-[#78350F]">
              {drillError}
            </div>
          )}

          {!currentDrill && !loadingDrills && !drillError && (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 rounded-xl bg-[#F7EEDB]/70 border border-[#8C5E1A]/15 space-y-3">
              <BookOpen className="w-7 h-7 text-[#9A6012]" />
              <p className="text-sm text-[#3F3222] max-w-md">
                {lang === 'ar'
                  ? 'اضغط على «ابدأ تمارين المرحلة» ليقوم المحرك اللغوي بتوليد أسئلة مضبوطة بالشكل مخصصة لهذه المرحلة.'
                  : 'Click “Generate Stage Drills” to receive freshly composed, fully vocalized Classical Arabic exercises tailored to this stage.'}
              </p>
            </div>
          )}

          {currentDrill && (
            <div className="space-y-5">
              <div className="flex items-center justify-between text-xs text-[#735A3D] font-mono-tech tabular-nums">
                <span>
                  {lang === 'ar'
                    ? `التمرين ${drillIdx + 1} من ${drills.length}`
                    : `Drill ${drillIdx + 1} of ${drills.length}`}
                </span>
                {currentDrill.arabicCue && (
                  <button
                    type="button"
                    onClick={() => speakArabic(currentDrill.arabicCue, 1)}
                    className="inline-flex items-center gap-1.5 text-[#0F5C6E] hover:underline cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'انطق الشاهد' : 'Hear Cue'}</span>
                  </button>
                )}
              </div>

              <p className="text-base font-medium text-[#23190E] leading-relaxed">
                {lang === 'ar' ? currentDrill.promptAr : currentDrill.promptEn}
              </p>

              {currentDrill.arabicCue && (
                <div className="p-4 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 text-center">
                  <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#23190E]">
                    {currentDrill.arabicCue}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                {(lang === 'ar' ? currentDrill.optionsAr : currentDrill.optionsEn).map((opt, idx) => {
                  const answered = selectedChoice !== null;
                  const isCorrect = idx === currentDrill.correctIndex;
                  const isPicked = idx === selectedChoice;
                  let style =
                    'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]';
                  if (answered) {
                    if (isCorrect) {
                      style = 'bg-[#0F766E]/15 border-[#0F766E] text-[#0F5C6E] font-medium';
                    } else if (isPicked) {
                      style = 'bg-[#B45309]/15 border-[#B45309] text-[#78350F]';
                    } else {
                      style = 'bg-[#F5EBD6] border-[#8C5E1A]/10 text-[#8A7356]';
                    }
                  }
                  return (
                    <button
                      key={`${drillIdx}-${idx}`}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswerDrill(idx)}
                      className={`w-full text-start px-4 py-3 rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${
                        answered ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <Check className="w-4 h-4 shrink-0 text-[#0F766E]" />}
                    </button>
                  );
                })}
              </div>

              {selectedChoice !== null && (
                <div className="p-4 rounded-lg bg-[#F7EEDB] border border-[#8C5E1A]/20 space-y-2">
                  <p className="text-xs font-semibold text-[#0F5C6E]">
                    {lang === 'ar' ? 'التحليل اللغوي' : 'Linguistic Explanation'}
                  </p>
                  <p className="text-sm text-[#3F3222] leading-relaxed">
                    {lang === 'ar' ? currentDrill.explanationAr : currentDrill.explanationEn}
                  </p>
                  {drillIdx + 1 < drills.length && (
                    <button
                      type="button"
                      onClick={() => {
                        setDrillIdx((i) => i + 1);
                        setSelectedChoice(null);
                      }}
                      className="mt-2 px-4 py-1.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] cursor-pointer"
                    >
                      {lang === 'ar' ? 'التمرين التالي' : 'Next Drill'}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Active Arabic Sentence Composition & Grammar Grading */}
        <div className="lg:col-span-6 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-medium text-[#9A6012]">
              <PenTool className="w-3.5 h-3.5" />
              <span>
                {lang === 'ar' ? 'مختبر الإنشاء والضبط النحوي' : 'Active Composition & Iʿrāb Grader'}
              </span>
            </div>
            <h3 className="font-display text-xl font-semibold text-[#23190E]">
              {lang === 'ar' ? 'اكتب جملتك بالعربية الفصحى' : 'Compose Your Classical Sentence'}
            </h3>
            <p className="text-sm text-[#5A4630]">
              {lang === 'ar' ? activeStage.compositionPromptAr : activeStage.compositionPromptEn}
            </p>
          </div>

          <div className="space-y-3">
            <textarea
              dir="rtl"
              lang="ar"
              rows={3}
              value={userSentence}
              onChange={(e) => setUserSentence(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'مثال: أشرقَ النورُ فوقَ وادي مكةَ...'
                  : 'Write an Arabic sentence here (e.g., أشرق النور فوق وادي مكة)...'
              }
              className="w-full p-4 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/30 text-[#23190E] font-arabic text-xl placeholder:text-[#8A7356] focus:outline-none focus:border-[#0F5C6E]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                disabled={evaluating || !userSentence.trim()}
                onClick={handleEvaluateSentence}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] disabled:opacity-50 transition-colors cursor-pointer"
              >
                {evaluating && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>
                  {evaluating
                    ? lang === 'ar'
                      ? 'جاري التصحيح...'
                      : 'Evaluating...'
                    : lang === 'ar'
                      ? 'صحّح جملتي واضبطها'
                      : 'Evaluate & Vocalize'}
                </span>
              </button>

              {userSentence.trim() && (
                <button
                  type="button"
                  onClick={() => speakArabic(userSentence.trim(), 0)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'استمع لجملتك' : 'Hear Your Text'}</span>
                </button>
              )}
            </div>
          </div>

          {evalError && (
            <div className="p-4 rounded-lg bg-[#B45309]/10 border border-[#B45309]/30 text-sm text-[#78350F]">
              {evalError}
            </div>
          )}

          {evalResult && (
            <div className="p-5 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/25 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5C6E]">
                  <Award className="w-4 h-4" />
                  <span>
                    {lang === 'ar'
                      ? `التقييم: ${evalResult.score}/١٠٠`
                      : `Score: ${evalResult.score}/100`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => speakArabic(evalResult.vocalizedRevision, 2)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'انطق الصيغة المضبوطة' : 'Hear Vocalized Form'}</span>
                </button>
              </div>

              <div dir="rtl" lang="ar" className="p-3.5 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/20 font-arabic text-2xl text-[#23190E]">
                {evalResult.vocalizedRevision}
              </div>

              <div className="space-y-2 text-sm text-[#3F3222]">
                <p>{lang === 'ar' ? evalResult.feedbackAr : evalResult.feedbackEn}</p>
                <p className="text-xs text-[#5A4630] pt-2 border-t border-[#8C5E1A]/15">
                  <strong className="text-[#9A6012]">
                    {lang === 'ar' ? 'الإعراب: ' : 'Iʿrāb: '}
                  </strong>
                  {lang === 'ar' ? evalResult.irabBreakdownAr : evalResult.irabBreakdownEn}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
