import { useEffect, useState } from 'react';
import { X, Check, RotateCcw, Award, ArrowRight, ArrowLeft, Volume2 } from 'lucide-react';
import { TRIAL_QUESTIONS } from '../data/curriculum';
import {
  AudioErrorInfo,
  clearAudioError,
  playToneFeedback,
  retryGeminiTts,
  speakArabic,
  speakWithBrowserFallback,
  subscribeAudioStatus,
} from '../utils/audioEngine';
import { UI_COPY, UILang } from '../i18n/translations';

interface DailyTrialModalProps {
  lang: UILang;
  isOpen: boolean;
  onClose: () => void;
  onCompleteTrial: (score: number, total: number) => void;
}

export function DailyTrialModal({ lang, isOpen, onClose, onCompleteTrial }: DailyTrialModalProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [audioError, setAudioError] = useState<AudioErrorInfo | null>(null);

  useEffect(() => {
    return subscribeAudioStatus(() => {}, setAudioError);
  }, []);

  if (!isOpen) return null;

  const t = UI_COPY[lang].trial;
  const question = TRIAL_QUESTIONS[currentIdx];
  const hasAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === question.correctIndex;
  const options = lang === 'ar' ? question.optionsAr : question.options;

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedIdx(idx);
    const correct = idx === question.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
    }
    playToneFeedback(correct);
  };

  const handleNext = () => {
    if (currentIdx + 1 < TRIAL_QUESTIONS.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
    } else {
      setFinished(true);
      onCompleteTrial(score, TRIAL_QUESTIONS.length);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#23190E]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
    >
      <div className="w-full max-w-2xl bg-[#FFFBF2] border border-[#8C5E1A]/35 rounded-2xl overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#8C5E1A]/20 bg-[#F7EEDB]">
          <div>
            <p className="text-xs font-mono-tech text-[#9A6012] font-semibold">
              {finished
                ? t.trialComplete
                : `${t.questionPrefix} ${currentIdx + 1} ${t.ofPrefix} ${TRIAL_QUESTIONS.length} · ${
                    lang === 'ar' ? question.categoryAr : question.category
                  }`}
            </p>
            <h2 id="trial-modal-title" className="font-display text-lg font-semibold text-[#23190E]">
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-[#5A4630] hover:text-[#23190E] hover:bg-[#8C5E1A]/10 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {!finished ? (
            <>
              <div className="space-y-4">
                <p className="text-base sm:text-lg text-[#23190E] font-medium leading-relaxed">
                  {lang === 'ar' ? question.promptAr : question.prompt}
                </p>
                {question.arabicCue && (
                  <div className="p-4 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-3xl text-[#9A6012]">
                      {question.arabicCue}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakArabic(question.arabicCue!, 0)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'انطق الشاهد' : 'Hear Cue'}</span>
                    </button>
                  </div>
                )}
              </div>

              {audioError && (
                <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#B45309]/35 text-xs text-[#78350F] space-y-2">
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

              <div className="space-y-2.5">
                {options.map((opt, idx) => {
                  let btnStyle = 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]';
                  if (hasAnswered) {
                    if (idx === question.correctIndex) {
                      btnStyle = 'bg-[#0F766E]/15 border-[#0F766E] text-[#0F5C6E] font-medium';
                    } else if (idx === selectedIdx) {
                      btnStyle = 'bg-[#B45309]/15 border-[#B45309] text-[#78350F]';
                    } else {
                      btnStyle = 'bg-[#F5EBD6] border-[#8C5E1A]/10 text-[#8A7356]';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-start px-4 py-3.5 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && idx === question.correctIndex && (
                        <Check className="w-4 h-4 shrink-0 text-[#0F766E]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="p-4 rounded-xl bg-[#F7EEDB] border border-[#8C5E1A]/20 space-y-2">
                  <p className={`text-xs font-semibold ${isCorrect ? 'text-[#0F5C6E]' : 'text-[#9A6012]'}`}>
                    {isCorrect ? t.correctInsight : t.classicalExplanation}
                  </p>
                  <p className="text-sm text-[#3F3222] leading-relaxed">
                    {lang === 'ar' ? question.explanationAr : question.explanation}
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-[#8C5E1A]/15">
                <span className="text-xs font-mono-tech text-[#5A4630] tabular-nums">
                  {t.currentScore}: {score}/{TRIAL_QUESTIONS.length}
                </span>
                <button
                  type="button"
                  disabled={!hasAnswered}
                  onClick={handleNext}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-medium transition-colors ${
                    hasAnswered
                      ? 'bg-[#0F5C6E] text-[#FFFBF2] hover:bg-[#147287] cursor-pointer'
                      : 'bg-[#E5D3B3] text-[#8A7356] cursor-not-allowed'
                  }`}
                >
                  <span>{currentIdx + 1 === TRIAL_QUESTIONS.length ? t.finishTrial : t.nextQuestion}</span>
                  {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center space-y-6 py-4">
              <div className="mx-auto w-14 h-14 rounded-2xl bg-[#9A6012]/15 border border-[#9A6012]/35 flex items-center justify-center text-[#9A6012]">
                <Award className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-mono-tech text-[#0F5C6E]">
                  {t.finalScorePrefix} · {Math.round((score / TRIAL_QUESTIONS.length) * 100)}%
                </p>
                <h3 className="font-display text-3xl font-semibold text-[#23190E] tabular-nums">
                  {score} / {TRIAL_QUESTIONS.length} {t.masteryPoints}
                </h3>
                <p className="text-sm text-[#5A4630] max-w-md mx-auto">
                  {score >= 7 ? t.feedbackHigh : score >= 5 ? t.feedbackMid : t.feedbackLow}
                </p>
              </div>
              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#9A6012]/40 text-xs font-medium text-[#9A6012] hover:bg-[#9A6012]/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.retakeBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
                >
                  {t.returnBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
