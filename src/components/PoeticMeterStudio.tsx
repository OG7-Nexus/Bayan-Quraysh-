import { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, Check } from 'lucide-react';
import { POETIC_METERS } from '../data/curriculum';
import { playDuffBeat, playToneFeedback, speakArabic } from '../utils/audioEngine';
import { UI_COPY, UILang } from '../i18n/translations';

interface PoeticMeterStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'meter', percent: number) => void;
}

export function PoeticMeterStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: PoeticMeterStudioProps) {
  const [selectedMeterIdx, setSelectedMeterIdx] = useState(0);
  const [solvedMeterIds, setSolvedMeterIds] = useState<string[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeBeatIdx, setActiveBeatIdx] = useState<number>(-1);
  const [tempoMs, setTempoMs] = useState<number>(POETIC_METERS[0].tempoMs);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [puzzleStatus, setPuzzleStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const timerRef = useRef<number | null>(null);

  const t = UI_COPY[lang].meter;
  const meter = POETIC_METERS[selectedMeterIdx];

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    let step = activeBeatIdx >= 0 ? activeBeatIdx : 0;
    playDuffBeat(meter.beats[step]);
    setActiveBeatIdx(step);

    timerRef.current = window.setInterval(() => {
      step = (step + 1) % meter.beats.length;
      setActiveBeatIdx(step);
      playDuffBeat(meter.beats[step]);
    }, tempoMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, meter, tempoMs]);

  const handleSelectMeter = (idx: number) => {
    setIsPlaying(false);
    setActiveBeatIdx(-1);
    setSelectedMeterIdx(idx);
    setTempoMs(POETIC_METERS[idx].tempoMs);
    setSelectedOption(null);
    setPuzzleStatus('idle');
  };

  const handlePuzzleChoice = (word: string) => {
    setSelectedOption(word);
    if (word === meter.puzzleAnswer) {
      setPuzzleStatus('correct');
      playToneFeedback(true);
      onEarnXp(
        25,
        lang === 'ar'
          ? `إتمام بيت ${meter.nameArabic}`
          : `Completed ${meter.nameEnglish} verse`
      );
      const nextSolved = solvedMeterIds.includes(meter.id)
        ? solvedMeterIds
        : [...solvedMeterIds, meter.id];
      setSolvedMeterIds(nextSolved);
      onRecordModuleProgress?.(
        'meter',
        Math.min(100, Math.round((nextSolved.length / POETIC_METERS.length) * 100))
      );
    } else {
      setPuzzleStatus('wrong');
      playToneFeedback(false);
    }
  };

  return (
    <section className="space-y-8" aria-labelledby="meter-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">{t.kicker}</p>
          <h2 id="meter-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">{t.subtitle}</p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#F3E6CC] border border-[#8C5E1A]/25 rounded-lg self-start">
          {POETIC_METERS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleSelectMeter(idx)}
              className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                idx === selectedMeterIdx
                  ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                  : 'text-[#3F3222] hover:text-[#23190E]'
              }`}
            >
              {lang === 'ar' ? m.nameArabic : m.nameEnglish.split(' (')[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#9A6012] font-semibold">
                {meter.nameArabic}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#23190E]">
                {lang === 'ar' ? meter.subtitleAr : meter.nameEnglish}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? t.pauseMeter : t.playMeter}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveBeatIdx(-1);
                }}
                className="p-2 rounded-lg border border-[#8C5E1A]/25 text-[#5A4630] hover:text-[#23190E] transition-colors cursor-pointer"
                aria-label="Reset rhythm"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/20 text-center">
            <p className="text-[11px] font-mono-tech text-[#735A3D] mb-1">{t.tafilatLabel}</p>
            <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl text-[#0F5C6E] font-semibold">
              {meter.tafilat}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-[#735A3D]">
              <span>{t.tapBeatHint}</span>
              <span className="font-mono-tech tabular-nums">
                {meter.beats.length} {t.syllablesPerHemistich}
              </span>
            </div>
            <div className="grid grid-cols-5 sm:grid-cols-7 gap-2.5">
              {meter.beats.map((beat, idx) => {
                const isActive = idx === activeBeatIdx;
                const symbol = beat === 'light' ? '◡' : '—';
                return (
                  <button
                    key={`${meter.id}-beat-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveBeatIdx(idx);
                      playDuffBeat(beat);
                    }}
                    className={`p-3 rounded-lg border text-center transition-transform cursor-pointer ${
                      isActive
                        ? 'bg-[#0F5C6E] border-[#23190E] text-[#FFFBF2] scale-105'
                        : beat === 'accent'
                          ? 'bg-[#F3E6CC] border-[#9A6012]/40 text-[#9A6012] hover:border-[#9A6012]'
                          : 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]'
                    }`}
                  >
                    <div className="text-base font-bold leading-none">{symbol}</div>
                    <div className="text-xs font-arabic mt-1.5 opacity-90">
                      {lang === 'ar' ? meter.beatLabelsAr[idx] : meter.beatLabels[idx]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-[#8C5E1A]/15 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="tempo-slider" className="text-[#5A4630] font-medium">
                {t.tempoLabel}
              </label>
              <span className="font-mono-tech text-[#9A6012] font-semibold tabular-nums">
                {tempoMs} {t.tempoUnit}
              </span>
            </div>
            <input
              id="tempo-slider"
              type="range"
              min={170}
              max={420}
              step={10}
              value={tempoMs}
              onChange={(e) => setTempoMs(Number(e.target.value))}
              className="w-full accent-[#0F5C6E] cursor-pointer"
            />
          </div>

          <div className="p-5 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/25 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#9A6012]">{t.baytLabel}</span>
              <button
                type="button"
                onClick={() => speakArabic(meter.baytArabic, 1)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C6E] hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.reciteVerse}</span>
              </button>
            </div>
            <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#23190E] leading-loose">
              {meter.baytArabic}
            </p>
            {lang === 'en' && (
              <p className="text-xs font-mono-tech text-[#0F5C6E]">{meter.baytTranslit}</p>
            )}
            <p className="text-sm text-[#3F3222]">
              {lang === 'ar' ? meter.baytMeaningAr : meter.baytEnglish}
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-5 flex-1 shadow-sm">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0F5C6E]">{t.ukazTrialKicker}</p>
              <h3 className="font-display text-xl font-semibold text-[#23190E]">
                {t.completeQafiyahTitle}
              </h3>
              <p className="text-sm text-[#5A4630]">
                {lang === 'ar' ? meter.puzzlePromptAr : meter.puzzlePrompt}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 text-center">
              <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#23190E]">
                {meter.puzzleBefore}
              </p>
            </div>

            <div className="space-y-3">
              {meter.puzzleOptions.map((opt) => {
                const isSelected = selectedOption === opt.word;
                const isCorrect = opt.word === meter.puzzleAnswer;
                let style = 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]';
                if (isSelected && puzzleStatus === 'correct') {
                  style = 'bg-[#0F766E]/15 border-[#0F766E] text-[#0F5C6E]';
                } else if (isSelected && puzzleStatus === 'wrong') {
                  style = 'bg-[#B45309]/15 border-[#B45309] text-[#78350F]';
                }
                return (
                  <button
                    key={opt.word}
                    type="button"
                    onClick={() => handlePuzzleChoice(opt.word)}
                    className={`w-full p-4 rounded-xl border text-start transition-colors cursor-pointer flex items-center justify-between gap-4 ${style}`}
                  >
                    <div className="space-y-0.5">
                      {lang === 'en' && (
                        <p className="text-xs font-mono-tech opacity-85">{opt.translit}</p>
                      )}
                      <p className="text-sm">{lang === 'ar' ? opt.meaningAr : opt.meaning}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span dir="rtl" lang="ar" className="font-arabic text-2xl">
                        {opt.word}
                      </span>
                      {isSelected && isCorrect && <Check className="w-4 h-4 text-[#0F766E]" />}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-[#F7EEDB] border border-[#8C5E1A]/15 space-y-1.5">
              <p className="text-xs font-semibold text-[#9A6012]">{t.literaryContext}</p>
              <p className="text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? meter.characterNoteAr : meter.characterNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
