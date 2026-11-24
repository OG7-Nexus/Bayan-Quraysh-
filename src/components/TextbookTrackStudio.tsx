import { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Volume2,
} from 'lucide-react';
import { TEXTBOOK_CHAPTERS, TextbookChapter } from '../data/textbookCurriculum';
import { CORE_BIBLIOGRAPHY, getVerificationBadgeLabel } from '../data/references';
import { playOudPluck, playToneFeedback, speakArabic } from '../utils/audioEngine';
import { UILang } from '../i18n/translations';

interface TextbookTrackStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'textbook', percent: number) => void;
}

const LEVEL_BANDS: Array<{
  id: TextbookChapter['levelBand'];
  titleAr: string;
  titleEn: string;
  rangeAr: string;
  rangeEn: string;
}> = [
  {
    id: 'foundations',
    titleAr: 'المستوى الأول · التأسيس والكلمة والإعراب',
    titleEn: 'Band I · Foundations, Iʿrāb & Word Classes',
    rangeAr: 'الفصول ١ – ٤',
    rangeEn: 'Chapters 1–4',
  },
  {
    id: 'core_syntax',
    titleAr: 'المستوى الثاني · عُمَدُ الجملة ونواسخها',
    titleEn: 'Band II · Core Sentence Architecture',
    rangeAr: 'الفصول ٥ – ٨',
    rangeEn: 'Chapters 5–8',
  },
  {
    id: 'advanced_modifiers',
    titleAr: 'المستوى الثالث · التوابع والمنصوبات والمجرورات',
    titleEn: 'Band III · Modifiers, Accusatives & Genitives',
    rangeAr: 'الفصول ٩ – ١٢',
    rangeEn: 'Chapters 9–12',
  },
];

export function TextbookTrackStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: TextbookTrackStudioProps) {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [showTashkeel, setShowTashkeel] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [manhajLocked, setManhajLocked] = useState(true);
  const [showBibliography, setShowBibliography] = useState(false);
  const [lockedNoticeChapterId, setLockedNoticeChapterId] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bayan_textbook_completed');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [unlockedOverrides, setUnlockedOverrides] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bayan_textbook_unlocked');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const chapter = TEXTBOOK_CHAPTERS[chapterIdx];

  useEffect(() => {
    try {
      localStorage.setItem('bayan_textbook_completed', JSON.stringify(completedChapters));
    } catch {
      // Ignore storage errors
    }
    const pct = Math.min(
      100,
      Math.round((completedChapters.length / TEXTBOOK_CHAPTERS.length) * 100)
    );
    onRecordModuleProgress?.('textbook', pct);
  }, [completedChapters]);

  useEffect(() => {
    try {
      localStorage.setItem('bayan_textbook_unlocked', JSON.stringify(unlockedOverrides));
    } catch {
      // Ignore storage errors
    }
  }, [unlockedOverrides]);

  const isChapterUnlocked = (idx: number): boolean => {
    if (!manhajLocked || idx === 0) return true;
    const ch = TEXTBOOK_CHAPTERS[idx];
    const prev = TEXTBOOK_CHAPTERS[idx - 1];
    return completedChapters.includes(prev.id) || completedChapters.includes(ch.id) || unlockedOverrides.includes(ch.id);
  };

  const handleSelectChapter = (idx: number) => {
    const target = TEXTBOOK_CHAPTERS[idx];
    if (!isChapterUnlocked(idx)) {
      setLockedNoticeChapterId(target.id);
      return;
    }
    setLockedNoticeChapterId(null);
    setChapterIdx(idx);
    playOudPluck(idx % 6);
  };

  const handleOverrideUnlock = (targetId: string, idx: number) => {
    setUnlockedOverrides((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
    setLockedNoticeChapterId(null);
    setChapterIdx(idx);
    playOudPluck(idx % 6);
  };

  const handleSelectQuestion = (questionId: string, optionIdx: number, correctIndex: number) => {
    if (selectedAnswers[questionId] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    const isCorrect = optionIdx === correctIndex;
    playToneFeedback(isCorrect);

    if (isCorrect) {
      onEarnXp(
        20,
        lang === 'ar'
          ? `إتقان سؤال من ${chapter.chapterNumAr}`
          : `Mastered ${chapter.chapterNumEn} check`
      );
    }

    const nextAnswers = { ...selectedAnswers, [questionId]: optionIdx };
    const allAnswered = chapter.questions.every((q) => nextAnswers[q.id] !== undefined);
    const anyCorrect = chapter.questions.some((q) => nextAnswers[q.id] === q.correctIndex);
    if (allAnswered && anyCorrect && !completedChapters.includes(chapter.id)) {
      setCompletedChapters((prev) => [...prev, chapter.id]);
    }
  };

  const lockedNoticeIdx = lockedNoticeChapterId
    ? TEXTBOOK_CHAPTERS.findIndex((c) => c.id === lockedNoticeChapterId)
    : -1;

  return (
    <section className="space-y-8" aria-labelledby="textbook-heading">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">
            {lang === 'ar'
              ? 'المنهج الكامل (١٢ فصلاً) · متن الآجرّوميّة والقراءة التراثية الموثّقة'
              : 'Complete 12-Chapter Manhaj · Matn al-Ājurrūmiyyah & Graded Hijazi Prose'}
          </p>
          <h2
            id="textbook-heading"
            className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance"
          >
            {lang === 'ar'
              ? 'كتاب النحو المتدرّج ومصادر العربية الأصيلة'
              : 'Graduated Classical Textbook & Scholarly Reference Spine'}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">
            {lang === 'ar'
              ? 'ادرس أبواب الآجرّوميّة الاثني عشر بالتسلسل المنهجي، وراجع الإسناد إلى أمهات كتب النحو والمعاجم، ثم طبّق كل باب بقراءة نص حجازي مشكول أو مجرّد.'
              : 'Progress sequentially through all 12 canonical chapters of Al-Ājurrūmiyyah, inspect classical citations for every rule, and apply them immediately in vocalized or unvocalized Hijazi reading passages.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setManhajLocked((v) => !v);
              setLockedNoticeChapterId(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              manhajLocked
                ? 'bg-[#0F5C6E]/10 border-[#0F5C6E]/40 text-[#0F5C6E]'
                : 'bg-[#FFFBF2] border-[#8C5E1A]/30 text-[#5A4630]'
            }`}
          >
            {manhajLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>
              {manhajLocked
                ? lang === 'ar'
                  ? 'التدرّج الإلزامي: مفعّل'
                  : 'Sequential Manhaj Lock: On'
                : lang === 'ar'
                  ? 'الفتح الحر للفصول'
                  : 'Free Chapter Browsing'}
            </span>
          </button>

          <span className="text-xs font-mono-tech text-[#5A4630] tabular-nums">
            {lang === 'ar'
              ? `المكتمل: ${completedChapters.length} / ${TEXTBOOK_CHAPTERS.length}`
              : `Completed: ${completedChapters.length} / ${TEXTBOOK_CHAPTERS.length}`}
          </span>
        </div>
      </div>

      {/* 12-Chapter Ladder Grouped by 3 Curriculum Bands */}
      <div className="space-y-4">
        {LEVEL_BANDS.map((band) => {
          const bandChapters = TEXTBOOK_CHAPTERS.map((ch, idx) => ({ ch, idx })).filter(
            ({ ch }) => ch.levelBand === band.id
          );
          return (
            <div key={band.id} className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#9A6012]">
                  {lang === 'ar' ? band.titleAr : band.titleEn}
                </span>
                <span className="font-mono-tech text-[#735A3D]">
                  {lang === 'ar' ? band.rangeAr : band.rangeEn}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {bandChapters.map(({ ch, idx }) => {
                  const isActive = idx === chapterIdx;
                  const isDone = completedChapters.includes(ch.id);
                  const unlocked = isChapterUnlocked(idx);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => handleSelectChapter(idx)}
                      className={`text-start p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                        isActive
                          ? 'bg-[#FFFBF2] border-[#0F5C6E] shadow-sm'
                          : unlocked
                            ? 'bg-[#F7EEDB]/85 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/50'
                            : 'bg-[#EFE3CA]/65 border-[#8C5E1A]/15 text-[#735A3D]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono-tech">
                        <span className={isActive ? 'text-[#0F5C6E] font-semibold' : 'text-[#735A3D]'}>
                          {lang === 'ar' ? ch.chapterNumAr : ch.chapterNumEn}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#0F5C6E]" />
                        ) : !unlocked ? (
                          <Lock className="w-3.5 h-3.5 text-[#8A7356]" />
                        ) : null}
                      </div>
                      <p
                        className={`font-display text-sm font-semibold leading-snug ${
                          unlocked ? 'text-[#23190E]' : 'text-[#6A553B]'
                        }`}
                      >
                        {lang === 'ar' ? ch.titleAr : ch.titleEn}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Placement Override Banner when clicking a locked chapter */}
      {lockedNoticeIdx >= 0 && (
        <div className="p-4 rounded-xl bg-[#FEF3C7] border border-[#B45309]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#78350F]">
          <p className="leading-relaxed">
            {lang === 'ar'
              ? `الفصل «${TEXTBOOK_CHAPTERS[lockedNoticeIdx].titleAr}» مقفل حسب تسلسل المنهج حتى تُتمّ اختبار الفصل السابق (${TEXTBOOK_CHAPTERS[lockedNoticeIdx - 1]?.chapterNumAr}). إذا كنت متمكّناً من هذا الباب يمكنك فتحه مباشرة.`
              : `“${TEXTBOOK_CHAPTERS[lockedNoticeIdx].titleEn}” is sequentially gated until ${TEXTBOOK_CHAPTERS[lockedNoticeIdx - 1]?.chapterNumEn} is completed. If you already know this grammar foundation, you may unlock it below.`}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                handleOverrideUnlock(TEXTBOOK_CHAPTERS[lockedNoticeIdx].id, lockedNoticeIdx)
              }
              className="px-3.5 py-1.5 rounded-lg bg-[#9A6012] text-[#FFFBF2] font-medium hover:bg-[#B37219] cursor-pointer"
            >
              {lang === 'ar' ? 'فتح الفصل للمتقدّمين' : 'Placement Unlock'}
            </button>
            <button
              type="button"
              onClick={() => setLockedNoticeChapterId(null)}
              className="px-3 py-1.5 rounded-lg border border-[#B45309]/35 text-[#78350F] hover:bg-[#F7EEDB] cursor-pointer"
            >
              {lang === 'ar' ? 'إبقاء القفل' : 'Keep Locked'}
            </button>
          </div>
        </div>
      )}

      {/* Main Chapter Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Classical Matn, Scholarly Citations & Token Grammar Analysis */}
        <div className="lg:col-span-6 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-medium text-[#0F5C6E]">
                  {lang === 'ar' ? chapter.sourceBookAr : chapter.sourceBookEn}
                </span>
                <span className="text-[#8A7356]" aria-hidden="true">·</span>
                <span className="font-medium text-[#9A6012]">
                  {getVerificationBadgeLabel('primary_text', lang)}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-[#23190E]">
                {lang === 'ar' ? chapter.titleAr : chapter.titleEn}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => speakArabic(chapter.matnArabic, 0)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors shrink-0 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'استمع للمتن' : 'Hear Matn'}</span>
            </button>
          </div>

          <div className="p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 space-y-3">
            <p dir="rtl" lang="ar" className="font-arabic text-2xl sm:text-[26px] text-[#23190E] leading-[1.9]">
              «{chapter.matnArabic}»
            </p>
            {lang === 'en' && (
              <>
                <p className="text-xs font-mono-tech text-[#9A6012] leading-relaxed">
                  {chapter.matnTranslit}
                </p>
                <p className="text-sm text-[#4B3A27] leading-relaxed border-t border-[#8C5E1A]/15 pt-2.5">
                  {chapter.matnEnglish}
                </p>
              </>
            )}
          </div>

          {/* Classical Citations Strip */}
          <div className="p-4 rounded-xl bg-[#F7EEDB]/75 border border-[#8C5E1A]/20 space-y-2.5">
            <p className="text-xs font-semibold text-[#0F5C6E] flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'التوثيق والمصادر التراثية لهذا الباب' : 'Verified Classical Citations'}</span>
            </p>
            <div className="space-y-2">
              {chapter.citations.map((cit, cIdx) => (
                <div
                  key={`${chapter.id}-cit-${cIdx}`}
                  className="text-xs text-[#3F3222] border-t border-[#8C5E1A]/15 first:border-t-0 pt-2 first:pt-0 space-y-0.5"
                >
                  <p className="font-semibold text-[#23190E]">
                    {lang === 'ar' ? `${cit.bookAr} — ${cit.authorAr}` : `${cit.bookEn} — ${cit.authorEn}`}
                  </p>
                  <p className="text-[#5A4630]">
                    {lang === 'ar' ? cit.chapterRefAr : cit.chapterRefEn}
                    <span className="mx-1.5 text-[#8A7356]" aria-hidden="true">·</span>
                    <span className="text-[#9A6012] font-medium">
                      {getVerificationBadgeLabel(cit.verificationKind, lang)}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Token-by-token grammatical cards */}
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#9A6012]">
              {lang === 'ar' ? 'تفكيك القاعدة لفظةً بلفظة' : 'Word-by-Word Grammatical Anatomy'}
            </p>
            <div className="space-y-2.5">
              {chapter.tokens.map((tok) => (
                <div
                  key={tok.word}
                  className="p-4 rounded-xl bg-[#F7EEDB]/85 border border-[#8C5E1A]/20 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span dir="rtl" lang="ar" className="font-arabic text-xl font-semibold text-[#9A6012]">
                        {tok.word}
                      </span>
                      <span className="text-[#8A7356]" aria-hidden="true">·</span>
                      <span className="font-medium text-[#0F5C6E]">
                        {lang === 'ar' ? tok.roleAr : tok.roleEn}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#3F3222] leading-relaxed">
                      {lang === 'ar' ? tok.glossAr : tok.glossEn}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakArabic(tok.word, 1)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#0F5C6E]/30 text-xs text-[#0F5C6E] hover:bg-[#0F5C6E]/10 self-start shrink-0 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'انطق' : 'Hear'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Graded Reading Passage + Chapter Quiz */}
        <div className="lg:col-span-6 space-y-6">
          {/* Graded Reading Card */}
          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#9A6012]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{getVerificationBadgeLabel('pedagogical_prose', lang)}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#23190E]">
                  {lang === 'ar' ? chapter.readingTitleAr : chapter.readingTitleEn}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowTashkeel((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#8C5E1A]/30 text-xs font-medium text-[#3F3222] hover:border-[#0F5C6E] cursor-pointer"
                >
                  {showTashkeel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {showTashkeel
                      ? lang === 'ar'
                        ? 'إخفاء الحركات'
                        : 'Hide Tashkīl'
                      : lang === 'ar'
                        ? 'إظهار الحركات'
                        : 'Show Tashkīl'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => speakArabic(chapter.passageVocalized, 2)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#9A6012] text-[#FFFBF2] text-xs font-medium hover:bg-[#B37219] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'اقرأ عليّ' : 'Hear Reading'}</span>
                </button>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/25 space-y-3">
              <p dir="rtl" lang="ar" className="font-arabic text-2xl text-[#23190E] leading-[2.0]">
                {showTashkeel ? chapter.passageVocalized : chapter.passageUnvocalized}
              </p>

              {lang === 'en' && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowTranslation((v) => !v)}
                    className="text-xs font-medium text-[#0F5C6E] hover:underline cursor-pointer"
                  >
                    {showTranslation ? 'Hide English Translation' : 'Reveal English Translation'}
                  </button>
                  {showTranslation && (
                    <p className="text-sm text-[#4B3A27] leading-relaxed mt-2">
                      {chapter.passageEnglish}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Heritage Lexical Notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {chapter.heritageNotes.map((note) => (
                <div
                  key={note.termAr}
                  className="p-3.5 rounded-lg bg-[#F7EEDB]/80 border border-[#8C5E1A]/20 space-y-1"
                >
                  <p dir="rtl" lang="ar" className="font-arabic text-lg font-semibold text-[#9A6012]">
                    {note.termAr}
                  </p>
                  <p className="text-xs text-[#4B3A27] leading-relaxed">
                    {lang === 'ar' ? note.noteAr : note.noteEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Chapter Comprehension & Grammar Checks */}
          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="font-display text-lg font-semibold text-[#23190E]">
                {lang === 'ar' ? 'اختبار استيعاب الفصل' : 'Chapter Comprehension & Grammar Check'}
              </h4>
              {completedChapters.includes(chapter.id) && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C6E]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'فصل مجتاز' : 'Chapter Passed'}</span>
                </span>
              )}
            </div>

            <div className="space-y-6">
              {chapter.questions.map((q, qIndex) => {
                const picked = selectedAnswers[q.id];
                const answered = picked !== undefined;
                const opts = lang === 'ar' ? q.optionsAr : q.optionsEn;
                return (
                  <div key={q.id} className="space-y-3 pt-4 border-t border-[#8C5E1A]/15 first:border-t-0 first:pt-0">
                    <p className="text-sm sm:text-base font-medium text-[#23190E]">
                      {qIndex + 1}. {lang === 'ar' ? q.promptAr : q.promptEn}
                    </p>
                    <div className="space-y-2">
                      {opts.map((opt, idx) => {
                        const isRight = idx === q.correctIndex;
                        const isChosen = idx === picked;
                        let style =
                          'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]';
                        if (answered) {
                          if (isRight) {
                            style = 'bg-[#0F766E]/15 border-[#0F766E] text-[#0F5C6E] font-medium';
                          } else if (isChosen) {
                            style = 'bg-[#B45309]/15 border-[#B45309] text-[#78350F]';
                          } else {
                            style = 'bg-[#F5EBD6] border-[#8C5E1A]/10 text-[#8A7356]';
                          }
                        }
                        return (
                          <button
                            key={`${q.id}-${idx}`}
                            type="button"
                            disabled={answered}
                            onClick={() => handleSelectQuestion(q.id, idx, q.correctIndex)}
                            className={`w-full text-start px-4 py-2.5 rounded-lg border text-sm transition-colors flex items-center justify-between gap-2 ${
                              answered ? 'cursor-default' : 'cursor-pointer'
                            } ${style}`}
                          >
                            <span>{opt}</span>
                            {answered && isRight && <Check className="w-4 h-4 shrink-0 text-[#0F766E]" />}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <p className="text-xs text-[#3F3222] bg-[#F7EEDB] border border-[#8C5E1A]/20 rounded-lg p-3 leading-relaxed">
                        {lang === 'ar' ? q.explanationAr : q.explanationEn}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Master Scholarly Bibliography (المصادر والمراجع الأساسية) */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setShowBibliography((v) => !v)}
          className="w-full px-6 py-4 flex items-center justify-between gap-4 text-start hover:bg-[#FAF3E4]/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <BookMarked className="w-4 h-4 text-[#0F5C6E] shrink-0" />
            <div>
              <p className="font-display text-base font-semibold text-[#23190E]">
                {lang === 'ar'
                  ? 'المصادر والمراجع الأساسية المعتمدة في المنصة (٨ أمهات)'
                  : 'Core Classical Bibliography & Primary Linguistic Sources (8 Works)'}
              </p>
              <p className="text-xs text-[#5A4630]">
                {lang === 'ar'
                  ? 'متن الآجرّوميّة · كتاب سيبويه · مقاييس اللغة · لسان العرب · المزهر · المحكم · الجزرية · كتاب العين'
                  : 'Al-Ājurrūmiyyah · Al-Kitāb · Maqāyīs al-Lughah · Lisān al-ʿArab · Al-Muzhir · Al-Muḥkam · Al-Jazariyyah · Kitāb al-ʿAyn'}
              </p>
            </div>
          </div>
          {showBibliography ? (
            <ChevronUp className="w-4 h-4 text-[#735A3D] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#735A3D] shrink-0" />
          )}
        </button>

        {showBibliography && (
          <div className="px-6 pb-6 pt-2 border-t border-[#8C5E1A]/15 grid grid-cols-1 md:grid-cols-2 gap-4">
            {CORE_BIBLIOGRAPHY.map((src) => (
              <div
                key={src.id}
                className="p-4 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/20 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0F5C6E]">
                    {getVerificationBadgeLabel(src.verificationKind, lang)}
                  </span>
                  <span className="font-mono-tech text-[#735A3D]">
                    {lang === 'ar' ? src.eraAr : src.eraEn}
                  </span>
                </div>
                <p className="font-display text-base font-semibold text-[#23190E]">
                  {lang === 'ar' ? src.bookAr : src.bookEn}
                </p>
                <p className="text-xs font-medium text-[#9A6012]">
                  {lang === 'ar' ? src.authorAr : src.authorEn}
                </p>
                <p className="text-xs text-[#4B3A27] leading-relaxed">
                  {lang === 'ar' ? src.sectionAr : src.sectionEn}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
