import { useEffect, useState } from 'react';
import { Volume2, Check, RotateCcw, Award, Loader2, PlusCircle } from 'lucide-react';
import { ROOTS, PATTERNS, DERIVED_MATRIX, RootEntry, DerivedWord } from '../data/curriculum';
import { speakArabic, playOudPluck, playToneFeedback } from '../utils/audioEngine';
import { UI_COPY, UILang } from '../i18n/translations';

export interface RootActivityEvent {
  rootId: string;
  patternId?: string;
  forgeSolved?: boolean;
  audioHeard?: boolean;
  customRoot?: RootEntry;
}

interface RootAstrolabeStudioProps {
  lang: UILang;
  focusRootId?: string | null;
  onEarnXp: (amount: number, label: string) => void;
  onRecordRootActivity?: (event: RootActivityEvent) => void;
}

const FORGE_MISSIONS = [
  {
    rootId: 'elm',
    targetPatternId: 'mafal',
    clueEn: 'Forge the desert “waymarker or landmark” derived from the root ʿ-L-M (knowledge / sign).',
    clueAr: 'صُغ اسم المكان الدال على «الأثر والمنار الهادي في الصحراء» من الجذر (ع - ل - م).',
  },
  {
    rootId: 'hkm',
    targetPatternId: 'faeil',
    clueEn: 'Forge the enduring attribute meaning “wise, full of unerring precision” from Ḥ-K-M.',
    clueAr: 'صُغ الصفة الثابتة الدالة على «بالغ الإصابة والحكمة» من الجذر (ح - ك - م).',
  },
  {
    rootId: 'qra',
    targetPatternId: 'istifal',
    clueEn: 'Forge the Form X noun meaning “tracing patterns / inductive study” from Q-R-ʾ.',
    clueAr: 'صُغ مصدر الطلب الدال على «تتبّع الشواهد واستخلاص القاعدة» من الجذر (ق - ر - أ).',
  },
  {
    rootId: 'nwr',
    targetPatternId: 'mafal',
    clueEn: 'Forge the noun meaning “beacon or guidepost of light” from N-W-R.',
    clueAr: 'صُغ اسم المكان الدال على «موضع النور الذي يُهتدى به» من الجذر (ن - و - ر).',
  },
  {
    rootId: 'ktb',
    targetPatternId: 'faail',
    clueEn: 'Forge the active agent meaning “scribe / record-keeper” from K-T-B.',
    clueAr: 'صُغ اسم الفاعل الدال على «الذي يخطّ الصحف والوثائق» من الجذر (ك - ت - ب).',
  },
];

export function RootAstrolabeStudio({
  lang,
  focusRootId,
  onEarnXp,
  onRecordRootActivity,
}: RootAstrolabeStudioProps) {
  const [rootsList, setRootsList] = useState<RootEntry[]>(ROOTS);
  const [matrix, setMatrix] = useState<Record<string, Record<string, DerivedWord>>>(DERIVED_MATRIX);
  const [selectedRootIndex, setSelectedRootIndex] = useState(0);
  const [selectedPatternIndex, setSelectedPatternIndex] = useState(1);
  const [mode, setMode] = useState<'explore' | 'forge'>('explore');
  const [missionIdx, setMissionIdx] = useState(0);
  const [forgeResult, setForgeResult] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const [customRootInput, setCustomRootInput] = useState('');
  const [analyzingRoot, setAnalyzingRoot] = useState(false);
  const [rootError, setRootError] = useState<string | null>(null);

  useEffect(() => {
    if (!focusRootId) return;
    const foundIdx = rootsList.findIndex((r) => r.id === focusRootId);
    if (foundIdx >= 0) {
      setSelectedRootIndex(foundIdx);
      setMode('explore');
      setForgeResult('idle');
    }
  }, [focusRootId, rootsList]);

  const t = UI_COPY[lang].astrolabe;
  const activeRoot =
    mode === 'forge'
      ? rootsList.find((r) => r.id === FORGE_MISSIONS[missionIdx].rootId) || rootsList[0]
      : rootsList[selectedRootIndex] || rootsList[0];
  const activePattern = PATTERNS[selectedPatternIndex];
  const derived = matrix[activeRoot.id]?.[activePattern.id] || DERIVED_MATRIX.ktb.faail;

  const dialAngle = -(selectedPatternIndex * (360 / PATTERNS.length));

  const handleSelectRoot = (idx: number) => {
    setSelectedRootIndex(idx);
    playOudPluck(idx);
    setForgeResult('idle');
    const chosenRoot = rootsList[idx];
    if (chosenRoot) {
      onRecordRootActivity?.({ rootId: chosenRoot.id, patternId: activePattern.id });
    }
  };

  const handleSelectPattern = (idx: number) => {
    setSelectedPatternIndex(idx);
    playOudPluck(idx + 1);
    setForgeResult('idle');
    const pat = PATTERNS[idx];
    if (pat) {
      onRecordRootActivity?.({ rootId: activeRoot.id, patternId: pat.id });
    }
  };

  const handleCheckForge = () => {
    const mission = FORGE_MISSIONS[missionIdx];
    if (activePattern.id === mission.targetPatternId) {
      setForgeResult('correct');
      playToneFeedback(true);
      onEarnXp(25, lang === 'ar' ? `صياغة ${derived.arabic}` : `Forged ${derived.arabic}`);
      onRecordRootActivity?.({
        rootId: activeRoot.id,
        patternId: activePattern.id,
        forgeSolved: true,
      });
    } else {
      setForgeResult('wrong');
      playToneFeedback(false);
    }
  };

  const handleNextMission = () => {
    setMissionIdx((prev) => (prev + 1) % FORGE_MISSIONS.length);
    setForgeResult('idle');
    playOudPluck(3);
  };

  const handleAnalyzeCustomRoot = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customRootInput.trim();
    if (!cleaned) return;
    setAnalyzingRoot(true);
    setRootError(null);
    try {
      const res = await fetch('/api/root-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ root: cleaned, lang }),
      });
      const data = await res.json();
      if (!res.ok || !data.derivations || !Array.isArray(data.letters)) {
        throw new Error(data.error || 'Could not analyze root.');
      }
      const newId = `custom-${data.letters.join('')}-${Date.now()}`;
      const newRoot: RootEntry = {
        id: newId,
        letters: [data.letters[0] || 'ف', data.letters[1] || 'ع', data.letters[2] || 'ل'],
        translit: data.translit || data.letters.join(' - '),
        coreMeaning: data.coreMeaning || '',
        coreMeaningAr: data.coreMeaningAr || '',
        eraNote: data.eraNote || '',
        eraNoteAr: data.eraNoteAr || '',
      };
      setRootsList((prev) => [...prev, newRoot]);
      setMatrix((prev) => ({ ...prev, [newId]: data.derivations }));
      setSelectedRootIndex(rootsList.length);
      setMode('explore');
      setCustomRootInput('');
      playToneFeedback(true);
      onEarnXp(20, lang === 'ar' ? `تحليل جذر ${newRoot.letters.join('-')}` : `Analyzed ${newRoot.translit}`);
      onRecordRootActivity?.({
        rootId: newId,
        patternId: activePattern.id,
        customRoot: newRoot,
      });
    } catch (err: unknown) {
      setRootError(err instanceof Error ? err.message : 'Failed to analyze root.');
    } finally {
      setAnalyzingRoot(false);
    }
  };

  return (
    <section className="space-y-8" aria-labelledby="astrolabe-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">{t.kicker}</p>
          <h2 id="astrolabe-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">{t.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F3E6CC] border border-[#8C5E1A]/25 rounded-lg self-start">
          <button
            type="button"
            onClick={() => {
              setMode('explore');
              setForgeResult('idle');
            }}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'explore'
                ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                : 'text-[#3F3222] hover:text-[#23190E]'
            }`}
          >
            {t.exploreBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('forge');
              setForgeResult('idle');
            }}
            className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'forge'
                ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                : 'text-[#3F3222] hover:text-[#23190E]'
            }`}
          >
            {t.forgeBtn}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Astrolabe Stage */}
        <div className="lg:col-span-7 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          {mode === 'forge' && (
            <div className="mb-6 p-4 rounded-lg bg-[#F7EEDB] border border-[#0F5C6E]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-mono-tech text-[#0F5C6E] font-medium">
                  {t.missionLabel} {missionIdx + 1} {t.ofLabel} {FORGE_MISSIONS.length} · {t.rootWordLabel} {activeRoot.letters.join(' - ')}
                </p>
                <p className="text-sm text-[#23190E]">
                  {lang === 'ar' ? FORGE_MISSIONS[missionIdx].clueAr : FORGE_MISSIONS[missionIdx].clueEn}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCheckForge}
                  className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0F5C6E] text-[#FFFBF2] hover:bg-[#147287] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {t.verifyBtn}
                </button>
                {forgeResult === 'correct' && (
                  <button
                    type="button"
                    onClick={handleNextMission}
                    className="px-3 py-2 text-xs font-medium rounded-lg border border-[#9A6012]/40 text-[#9A6012] hover:bg-[#9A6012]/10 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {t.nextBtn}
                  </button>
                )}
              </div>
            </div>
          )}

          {forgeResult !== 'idle' && (
            <div
              className={`mb-4 px-4 py-3 rounded-lg border text-sm flex items-center gap-3 ${
                forgeResult === 'correct'
                  ? 'bg-[#0F766E]/10 border-[#0F766E]/35 text-[#0F5C6E]'
                  : 'bg-[#B45309]/10 border-[#B45309]/35 text-[#78350F]'
              }`}
            >
              {forgeResult === 'correct' ? (
                <>
                  <Award className="w-4 h-4 shrink-0" />
                  <span>
                    {t.correctPrefix} <strong>{derived.arabic}</strong> ({t.correctMeans}: {lang === 'ar' ? derived.meaningAr : derived.meaning})
                  </span>
                </>
              ) : (
                <>
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  <span>
                    {t.wrongPrefix} <strong>{derived.arabic}</strong> ({lang === 'ar' ? derived.meaningAr : derived.meaning}). {t.wrongSuffix}
                  </span>
                </>
              )}
            </div>
          )}

          {/* Central Brass & Parchment Astrolabe */}
          <div dir="ltr" className="relative mx-auto w-full max-w-[440px] aspect-square flex items-center justify-center my-2">
            <svg viewBox="0 0 400 400" className="w-full h-full select-none" aria-label={t.title}>
              <circle cx="200" cy="200" r="190" fill="none" stroke="#9A6012" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="200" cy="200" r="148" fill="#FAF3E4" stroke="#9A6012" strokeOpacity="0.4" strokeWidth="1.5" />
              <circle cx="200" cy="200" r="98" fill="#FFFBF2" stroke="#0F5C6E" strokeOpacity="0.4" strokeWidth="1.5" />

              <g
                style={{
                  transform: `rotate(${dialAngle}deg)`,
                  transformOrigin: '200px 200px',
                  transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <polygon
                  points="200,108 223,177 292,200 223,223 200,292 177,223 108,200 177,177"
                  fill="none"
                  stroke="#9A6012"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
                <polygon
                  points="135,135 200,166 265,135 234,200 265,265 200,234 135,265 166,200"
                  fill="none"
                  stroke="#0F5C6E"
                  strokeOpacity="0.25"
                  strokeWidth="1.2"
                />
              </g>

              <polygon points="200,20 192,36 208,36" fill="#0F5C6E" />

              {PATTERNS.map((pat, idx) => {
                const step = (2 * Math.PI) / PATTERNS.length;
                const theta = idx * step - Math.PI / 2 + (dialAngle * Math.PI) / 180;
                const x = 200 + 168 * Math.cos(theta);
                const y = 200 + 168 * Math.sin(theta);
                const isSelected = idx === selectedPatternIndex;

                return (
                  <g
                    key={pat.id}
                    onClick={() => handleSelectPattern(idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={lang === 'ar' ? pat.nameAr : pat.englishName}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectPattern(idx);
                      }
                    }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 27 : 22}
                      fill={isSelected ? '#0F5C6E' : '#F3E6CC'}
                      stroke={isSelected ? '#23190E' : '#9A6012'}
                      strokeOpacity={isSelected ? 0.85 : 0.45}
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                    <text
                      x={x}
                      y={y + 6}
                      textAnchor="middle"
                      className="font-arabic select-none"
                      fill={isSelected ? '#FFFBF2' : '#23190E'}
                      fontSize={isSelected ? '15' : '13'}
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {pat.arabicName}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-8 text-center">
              <span dir="rtl" className="text-xs font-arabic text-[#0F5C6E] font-semibold tracking-wider mb-1">
                {activeRoot.letters.join(' · ')}
              </span>
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-4xl sm:text-5xl font-bold text-[#23190E] leading-tight"
              >
                {derived.arabic}
              </div>
              {lang === 'en' && (
                <span className="text-xs font-mono-tech text-[#9A6012] mt-1">
                  {derived.transliteration}
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  speakArabic(derived.arabic, selectedPatternIndex);
                  onRecordRootActivity?.({
                    rootId: activeRoot.id,
                    patternId: activePattern.id,
                    audioHeard: true,
                  });
                }}
                className="pointer-events-auto mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#0F5C6E] text-xs text-[#FFFBF2] hover:bg-[#147287] transition-colors cursor-pointer"
                aria-label={`${t.listenBtn} ${derived.arabic}`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.listenBtn}</span>
              </button>
            </div>
          </div>

          {/* Root Selector + Dynamic Any-Root Analyzer */}
          <div className="pt-4 border-t border-[#8C5E1A]/20 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#5A4630]">{t.selectRootLabel}</span>
              <span className="text-xs font-mono-tech text-[#9A6012]">
                {lang === 'ar' ? activeRoot.letters.join(' - ') : activeRoot.translit}
              </span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {rootsList.map((root, idx) => {
                const isSelected = root.id === activeRoot.id;
                const locked = mode === 'forge';
                return (
                  <button
                    key={root.id}
                    type="button"
                    disabled={locked}
                    onClick={() => handleSelectRoot(idx)}
                    className={`py-2.5 px-1 rounded-lg border text-center transition-colors ${
                      locked
                        ? isSelected
                          ? 'bg-[#0F5C6E]/15 border-[#0F5C6E] text-[#23190E]'
                          : 'bg-[#F5EBD6] border-[#8C5E1A]/10 text-[#8A7356] opacity-50 cursor-not-allowed'
                        : isSelected
                          ? 'bg-[#0F5C6E] border-[#0F5C6E] text-[#FFFBF2] font-semibold cursor-pointer'
                          : 'bg-[#FAF3E4] border-[#8C5E1A]/25 text-[#23190E] hover:border-[#0F5C6E] cursor-pointer'
                    }`}
                  >
                    <div dir="rtl" lang="ar" className="font-arabic text-base leading-none">
                      {root.letters.join('')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dynamic Any-Root Input */}
            <form onSubmit={handleAnalyzeCustomRoot} className="flex flex-col sm:flex-row gap-2 pt-2">
              <input
                dir="rtl"
                lang="ar"
                type="text"
                value={customRootInput}
                onChange={(e) => setCustomRootInput(e.target.value)}
                placeholder={t.customRootPlaceholder}
                className="flex-1 px-3.5 py-2 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/30 text-sm text-[#23190E] placeholder:text-[#8A7356] focus:outline-none focus:border-[#0F5C6E]"
              />
              <button
                type="submit"
                disabled={analyzingRoot || !customRootInput.trim()}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {analyzingRoot ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <PlusCircle className="w-3.5 h-3.5" />
                )}
                <span>{analyzingRoot ? t.analyzingRootBtn : t.analyzeRootBtn}</span>
              </button>
            </form>
            {rootError && <p className="text-xs text-[#9A3412]">{rootError}</p>}
          </div>
        </div>

        {/* Concept & Context Deck */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#735A3D]">{t.derivedMeaningLabel}</p>
                <h3 className="font-display text-2xl font-semibold text-[#23190E] mt-1">
                  {lang === 'ar' ? derived.meaningAr : derived.meaning}
                </h3>
              </div>
              <div className="text-end shrink-0">
                <p className="text-xs text-[#735A3D]">{t.patternLabel}</p>
                <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#9A6012] font-semibold">
                  {activePattern.arabicName}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#8C5E1A]/15 text-sm">
              <div>
                <p className="text-xs text-[#735A3D]">{t.patternRoleLabel}</p>
                <p className="text-[#23190E] font-medium mt-0.5">
                  {lang === 'ar' ? activePattern.shortNameAr : activePattern.englishName}
                </p>
                <p className="text-xs text-[#5A4630] mt-1">
                  {lang === 'ar' ? activePattern.grammaticalRoleAr : activePattern.grammaticalRole}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{t.templateLabel}</p>
                <p dir="rtl" className="font-mono-tech text-sm text-[#0F5C6E] font-medium mt-1">
                  {activePattern.template}
                </p>
                <p className="text-xs text-[#5A4630] mt-1">
                  {lang === 'ar' ? activePattern.vowelColorNoteAr : activePattern.vowelColorNote}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#F7EEDB] border border-[#8C5E1A]/15 space-y-1.5">
              <p className="text-xs font-semibold text-[#9A6012]">
                {t.semanticsLabel} · {lang === 'ar' ? activeRoot.coreMeaningAr : activeRoot.coreMeaning}
              </p>
              <p className="text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? activeRoot.eraNoteAr : activeRoot.eraNote}
              </p>
            </div>
          </div>

          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#735A3D]">{t.usageLabel}</span>
              <button
                type="button"
                onClick={() => speakArabic(derived.exampleArabic, 4)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] hover:underline transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.hearSentenceBtn}</span>
              </button>
            </div>

            <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-[26px] text-[#23190E] leading-loose">
              {derived.exampleArabic}
            </p>
            <div className="space-y-1 pt-2 border-t border-[#8C5E1A]/15">
              {lang === 'ar' ? (
                <p className="text-sm text-[#5A4630]">{derived.exampleArabicNote}</p>
              ) : (
                <>
                  <p className="text-xs font-mono-tech text-[#0F5C6E]">{derived.exampleTranslit}</p>
                  <p className="text-sm text-[#3F3222]">{derived.exampleEnglish}</p>
                </>
              )}
            </div>
          </div>

          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-5 shadow-sm">
            <p className="text-xs font-medium text-[#735A3D] mb-3">{t.quickPatternLabel}</p>
            <div className="flex flex-wrap gap-2">
              {PATTERNS.map((pat, idx) => {
                const isSelected = idx === selectedPatternIndex;
                return (
                  <button
                    key={pat.id}
                    type="button"
                    onClick={() => handleSelectPattern(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                        : 'bg-[#F7EEDB] text-[#3F3222] border border-[#8C5E1A]/20 hover:border-[#0F5C6E]'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3" />}
                    <span>{lang === 'ar' ? pat.shortNameAr : pat.englishName.split(' (')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
