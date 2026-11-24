import { useState } from 'react';
import { Volume2, Sliders } from 'lucide-react';
import { IRAB_SCENARIOS } from '../data/curriculum';
import { speakArabic, playOudPluck } from '../utils/audioEngine';
import { UI_COPY, UILang } from '../i18n/translations';

interface IrabStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'irab', percent: number) => void;
}

export function IrabStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: IrabStudioProps) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [variantIdx, setVariantIdx] = useState(0);
  const [exploredVariants, setExploredVariants] = useState<string[]>(['rain_valley-standard']);

  const totalVariants = IRAB_SCENARIOS.reduce((sum, s) => sum + s.variants.length, 0);
  const t = UI_COPY[lang].irab;
  const scenario = IRAB_SCENARIOS[scenarioIdx];
  const variant = scenario.variants[variantIdx] || scenario.variants[0];

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setVariantIdx(0);
    playOudPluck(idx);
  };

  const handleSelectVariant = (idx: number) => {
    setVariantIdx(idx);
    playOudPluck(idx + 2);
    const chosen = scenario.variants[idx];
    const key = `${scenario.id}-${chosen.id}`;
    if (!exploredVariants.includes(key)) {
      const next = [...exploredVariants, key];
      setExploredVariants(next);
      onEarnXp(10, lang === 'ar' ? `تحليل ${chosen.labelAr}` : `Analyzed ${chosen.label}`);
      onRecordModuleProgress?.(
        'irab',
        Math.min(100, Math.round((next.length / totalVariants) * 100))
      );
    }
  };

  return (
    <section className="space-y-8" aria-labelledby="irab-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">{t.kicker}</p>
          <h2 id="irab-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">{t.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F3E6CC] border border-[#8C5E1A]/25 rounded-lg self-start">
          {IRAB_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(idx)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === scenarioIdx
                  ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                  : 'text-[#3F3222] hover:text-[#23190E]'
              }`}
            >
              {t.lessonPrefix} {idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-semibold text-[#23190E]">
              {lang === 'ar' ? scenario.titleAr : scenario.title}
            </h3>
            <p className="text-sm text-[#5A4630] mt-1">
              {lang === 'ar' ? scenario.contextAr : scenario.context}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {scenario.variants.map((v, idx) => (
              <button
                key={v.id}
                type="button"
                onClick={() => handleSelectVariant(idx)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5 ${
                  idx === variantIdx
                    ? 'bg-[#9A6012] text-[#FFFBF2]'
                    : 'bg-[#FAF3E4] text-[#3F3222] border border-[#8C5E1A]/20 hover:border-[#9A6012]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? v.labelAr : v.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-semibold text-[#0F5C6E]">
              {lang === 'ar' ? variant.labelAr : variant.label}
            </span>
            <button
              type="button"
              onClick={() => speakArabic(variant.arabic, 2)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{t.hearSentence}</span>
            </button>
          </div>

          <div dir="rtl" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {variant.highlightedSegments.map((seg, i) => (
              <div
                key={`${variant.id}-seg-${i}`}
                className="p-5 rounded-xl bg-[#FFFBF2] border border-[#8C5E1A]/25 text-center space-y-2 shadow-sm"
              >
                <div lang="ar" className="font-arabic text-3xl sm:text-4xl text-[#23190E]">
                  {seg.text}
                </div>
                <div className="pt-2 border-t border-[#8C5E1A]/15 space-y-0.5">
                  <p className="text-xs font-semibold text-[#9A6012]">
                    {lang === 'ar' ? seg.roleAr : seg.role}
                  </p>
                  <p className="text-xs font-mono-tech text-[#0F5C6E]">
                    {lang === 'ar' ? `${seg.caseNameAr} · ${seg.ending}` : `${seg.caseName} · ${seg.ending}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#8C5E1A]/15">
            <div className="space-y-1">
              <p className="text-xs text-[#735A3D]">{t.translationLabel}</p>
              <p className="text-base font-medium text-[#23190E]">
                «{lang === 'ar' ? variant.meaningAr : variant.english}»
              </p>
              {lang === 'en' && (
                <p className="text-xs font-mono-tech text-[#9A6012]">{variant.translit}</p>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-xs text-[#735A3D]">{t.grammarMechanicsLabel}</p>
              <p className="text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? variant.grammarExplanationAr : variant.grammarExplanation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
