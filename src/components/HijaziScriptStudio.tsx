import { useState } from 'react';
import { Layers, Volume2, Check, RotateCcw } from 'lucide-react';
import { RASM_WORDS, MAKHARIJ_LETTERS } from '../data/curriculum';
import { speakArabic, playOudPluck, playToneFeedback } from '../utils/audioEngine';
import { ResilientImage } from './ResilientImage';
import { UI_COPY, UILang } from '../i18n/translations';
import cardHijaziManuscriptImg from '../assets/images/card_hijazi_manuscript_1795454168191.jpg';

interface HijaziScriptStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'script', percent: number) => void;
}

export function HijaziScriptStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: HijaziScriptStudioProps) {
  const [layerMode, setLayerMode] = useState<'bare' | 'dotted' | 'vocalized'>('bare');
  const [rasmIndex, setRasmIndex] = useState(0);
  const [decodedIds, setDecodedIds] = useState<string[]>([]);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);
  const [quizFeedback, setQuizFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [selectedMakhrajIndex, setSelectedMakhrajIndex] = useState(0);

  const t = UI_COPY[lang].script;
  const currentRasm = RASM_WORDS[rasmIndex];
  const currentLetter = MAKHARIJ_LETTERS[selectedMakhrajIndex];

  const rasmOptions = [
    {
      dotted: currentRasm.dottedRasm,
      translit: currentRasm.translit,
      meaning: currentRasm.meaning,
      meaningAr: currentRasm.meaningAr,
      isCorrect: true,
    },
    ...currentRasm.distractors.map((d) => ({ ...d, isCorrect: false })),
  ].sort((a, b) => a.translit.localeCompare(b.translit));

  const displayedWord =
    layerMode === 'bare'
      ? currentRasm.bareRasm
      : layerMode === 'dotted'
        ? currentRasm.dottedRasm
        : currentRasm.vocalized;

  const handleRasmGuess = (dotted: string, isCorrect: boolean) => {
    setQuizChoice(dotted);
    if (isCorrect) {
      setQuizFeedback('correct');
      setLayerMode('vocalized');
      playToneFeedback(true);
      onEarnXp(
        20,
        lang === 'ar'
          ? `فكّ رسم ${currentRasm.vocalized}`
          : `Decoded Hijazi rasm ${currentRasm.vocalized}`
      );
      const nextDecoded = decodedIds.includes(currentRasm.id)
        ? decodedIds
        : [...decodedIds, currentRasm.id];
      setDecodedIds(nextDecoded);
      onRecordModuleProgress?.(
        'script',
        Math.min(100, Math.round((nextDecoded.length / RASM_WORDS.length) * 100))
      );
    } else {
      setQuizFeedback('wrong');
      playToneFeedback(false);
    }
  };

  const handleNextRasm = () => {
    setRasmIndex((prev) => (prev + 1) % RASM_WORDS.length);
    setLayerMode('bare');
    setQuizChoice(null);
    setQuizFeedback('idle');
    playOudPluck(2);
  };

  return (
    <section className="space-y-10" aria-labelledby="script-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">{t.kicker}</p>
          <h2 id="script-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">{t.subtitle}</p>
        </div>
      </div>

      {/* Rasm Parchment Decoder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 relative rounded-xl overflow-hidden border border-[#8C5E1A]/30 bg-[#F7EEDB] flex flex-col justify-between min-h-[400px] shadow-sm">
          <ResilientImage
            src={cardHijaziManuscriptImg}
            alt={t.title}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
            fallbackTitle={t.title}
          />
          <div className="relative z-10 p-6 sm:p-8 flex flex-col justify-between h-full bg-gradient-to-b from-[#FAF3E4]/85 via-[#FAF3E4]/75 to-[#F3E6CC]/90">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9A6012]">
                <Layers className="w-4 h-4" />
                <span>
                  {layerMode === 'bare'
                    ? t.layer1Badge
                    : layerMode === 'dotted'
                      ? t.layer2Badge
                      : t.layer3Badge}
                </span>
              </span>
              <span className="text-xs font-mono-tech text-[#5A4630] tabular-nums">
                {t.folioLabel} {rasmIndex + 1}/{RASM_WORDS.length}
              </span>
            </div>

            <div className="my-8 py-8 px-6 rounded-xl bg-[#FFFBF2]/95 border border-[#8C5E1A]/30 text-center space-y-3 shadow-sm">
              <p className="text-xs text-[#735A3D]">
                {layerMode === 'bare'
                  ? t.bareDesc
                  : layerMode === 'dotted'
                    ? t.dottedDesc
                    : t.vocalizedDesc}
              </p>
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-6xl sm:text-7xl font-bold text-[#23190E] tracking-wide py-2"
              >
                {displayedWord}
              </div>
              <div className="flex items-center justify-center gap-4 text-sm">
                {layerMode === 'bare' ? (
                  <span className="text-[#735A3D]">{t.barePromptHint}</span>
                ) : (
                  <>
                    {lang === 'en' && (
                      <>
                        <span className="font-mono-tech text-[#0F5C6E]">{currentRasm.translit}</span>
                        <span className="text-[#8A7356]" aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="text-[#23190E] font-medium">
                      {lang === 'ar' ? currentRasm.meaningAr : currentRasm.meaning}
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-1 p-1 bg-[#F3E6CC] border border-[#8C5E1A]/25 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setLayerMode('bare');
                    playOudPluck(0);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layerMode === 'bare'
                      ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                      : 'text-[#3F3222] hover:text-[#23190E]'
                  }`}
                >
                  {t.layer1Title}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLayerMode('dotted');
                    playOudPluck(2);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layerMode === 'dotted'
                      ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                      : 'text-[#3F3222] hover:text-[#23190E]'
                  }`}
                >
                  {t.layer2Title}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLayerMode('vocalized');
                    playOudPluck(4);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    layerMode === 'vocalized'
                      ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                      : 'text-[#3F3222] hover:text-[#23190E]'
                  }`}
                >
                  {t.layer3Title}
                </button>
              </div>

              <button
                type="button"
                onClick={() => speakArabic(currentRasm.vocalized, 3)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#9A6012] text-xs font-medium text-[#FFFBF2] hover:bg-[#B37219] transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.hearWordBtn}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Decode Challenge */}
        <div className="lg:col-span-5 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 flex flex-col justify-between space-y-5 shadow-sm">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0F5C6E]">{t.scribeChallengeKicker}</p>
            <h3 className="font-display text-xl font-semibold text-[#23190E]">
              {t.scribeChallengeTitle}
            </h3>
            <p className="text-sm text-[#5A4630]">
              {t.scribeChallengePromptPrefix}{' '}
              <span dir="rtl" className="font-arabic text-lg text-[#9A6012] font-bold mx-1">
                {currentRasm.bareRasm}
              </span>{' '}
              {t.scribeChallengePromptMiddle} «
              <strong className="text-[#23190E] font-semibold">
                {lang === 'ar' ? currentRasm.meaningAr : currentRasm.meaning}
              </strong>».
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {rasmOptions.map((opt) => {
              const isChosen = quizChoice === opt.dotted;
              let btnClass = 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]';
              if (isChosen && quizFeedback === 'correct') {
                btnClass = 'bg-[#0F766E]/15 border-[#0F766E] text-[#0F5C6E]';
              } else if (isChosen && quizFeedback === 'wrong') {
                btnClass = 'bg-[#B45309]/15 border-[#B45309] text-[#78350F]';
              }
              return (
                <button
                  key={opt.dotted}
                  type="button"
                  onClick={() => handleRasmGuess(opt.dotted, opt.isCorrect)}
                  className={`p-4 rounded-xl border text-center transition-colors cursor-pointer space-y-1 ${btnClass}`}
                >
                  <div dir="rtl" lang="ar" className="font-arabic text-3xl leading-normal">
                    {opt.dotted}
                  </div>
                  {lang === 'en' && (
                    <div className="text-xs font-mono-tech opacity-80">{opt.translit}</div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-lg bg-[#F7EEDB] border border-[#8C5E1A]/15 space-y-2">
            <p className="text-xs font-semibold text-[#9A6012]">{t.paleographyNote}</p>
            <p className="text-sm text-[#3F3222] leading-relaxed">
              {lang === 'ar' ? currentRasm.contextHintAr : currentRasm.contextHint}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-[#735A3D]">
              {quizFeedback === 'correct' && (
                <span className="inline-flex items-center gap-1.5 text-[#0F5C6E] font-medium">
                  <Check className="w-4 h-4" /> {t.decodedCorrect}
                </span>
              )}
              {quizFeedback === 'wrong' && (
                <span className="inline-flex items-center gap-1.5 text-[#9A3412]">
                  <RotateCcw className="w-4 h-4" /> {t.decodedWrong}
                </span>
              )}
            </span>

            <button
              type="button"
              onClick={handleNextRasm}
              className="px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
            >
              {t.nextManuscript}
            </button>
          </div>
        </div>
      </div>

      {/* Makharij Acoustic Chamber */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#23190E]">{t.makharijTitle}</h3>
          <p className="text-sm text-[#5A4630] mt-1">{t.makharijSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 grid grid-cols-4 gap-3">
            {MAKHARIJ_LETTERS.map((item, idx) => {
              const isSelected = idx === selectedMakhrajIndex;
              return (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => {
                    setSelectedMakhrajIndex(idx);
                    speakArabic(item.qurayshWord, idx);
                  }}
                  className={`p-3 rounded-xl border text-center transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#0F5C6E] border-[#0F5C6E] text-[#FFFBF2]'
                      : 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]'
                  }`}
                >
                  <div dir="rtl" lang="ar" className="font-arabic text-3xl leading-none py-1">
                    {item.letter}
                  </div>
                  <div className="text-[11px] font-medium mt-1 opacity-90">
                    {lang === 'ar' ? item.nameAr : item.name}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#F7EEDB] border border-[#8C5E1A]/20 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#0F5C6E]">
                  {lang === 'ar' ? currentLetter.acousticClassAr : currentLetter.acousticClass}
                </p>
                <h4 className="font-display text-2xl font-semibold text-[#23190E] mt-0.5">
                  {lang === 'ar'
                    ? `${currentLetter.nameAr} · ${currentLetter.zoneAr}`
                    : `${currentLetter.name} (${currentLetter.translit}) · ${currentLetter.zone}`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => speakArabic(currentLetter.qurayshWord, selectedMakhrajIndex)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.hearLetterPrefix} {currentLetter.qurayshWord}</span>
              </button>
            </div>

            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-2 text-[11px] text-[#5A4630] text-center">
                {t.zones.map((zLabel) => (
                  <span key={zLabel}>{zLabel}</span>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((depth) => {
                  const active = currentLetter.zoneDepth === depth;
                  return (
                    <div
                      key={depth}
                      className={`h-3 rounded-sm transition-colors ${
                        active ? 'bg-[#0F5C6E]' : 'bg-[#E5D3B3]'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-2 border-t border-[#8C5E1A]/15">
              <div className="sm:col-span-2 text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? currentLetter.descriptionAr : currentLetter.description}
              </div>
              <div className="p-4 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/25 text-center">
                <span className="text-[11px] text-[#735A3D]">{t.classicalExemplar}</span>
                <div dir="rtl" lang="ar" className="font-arabic text-3xl text-[#9A6012] mt-1">
                  {currentLetter.qurayshWord}
                </div>
                <span className="text-xs text-[#23190E]">
                  {lang === 'ar' ? currentLetter.qurayshMeaningAr : currentLetter.qurayshMeaning}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
