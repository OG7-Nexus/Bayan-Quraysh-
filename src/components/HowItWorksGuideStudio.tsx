import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Compass, Headphones, Layers, Sparkles } from 'lucide-react';
import { UILang } from '../i18n/translations';
import { HeritageObjectsHelper } from './HeritageObjectsHelper';
import { NavigableStudioId } from './LearningProgressDashboard';

interface HowItWorksGuideStudioProps {
  lang: UILang;
  onNavigateStudio: (studio: NavigableStudioId) => void;
  onOpenTrial: () => void;
  onEarnXp: (amount: number, label: string) => void;
}

interface StudioPlaybook {
  id: NavigableStudioId | 'trial';
  step: string;
  nameAr: string;
  nameEn: string;
  whenToUseAr: string;
  whenToUseEn: string;
  stepsAr: string[];
  stepsEn: string[];
  mistakeToAvoidAr: string;
  mistakeToAvoidEn: string;
}

const PLAYBOOKS: StudioPlaybook[] = [
  {
    id: 'script',
    step: '٠١',
    nameAr: 'الرسم الحجازي والمخارج',
    nameEn: 'Hijazi Script & Makhārij',
    whenToUseAr: 'ابدأ به أولاً لتتعلّم كيف كُتبت الكلمات في القرن السابع بلا نقط وتضبط نطق الحروف العميقة.',
    whenToUseEn: 'Start here first to understand 7th-century un-dotted outlines (rasm) and practice hallmark Arabic throat/emphatic letters.',
    stepsAr: [
      'بدّل بين الطبقات الثلاث (الرسم المجرّد ← النقط ← الحركات) لترى تطوّر الكلمة.',
      'طابق الرسم غير المنقوط في تحدي الناسخ على اليمين.',
      'في الأسفل، اضغط على حروف الضاد والعين والقاف واستمع لنطقها الصحيح.',
    ],
    stepsEn: [
      'Toggle across the 3 historical layers (Bare Rasm → Dots → Ḥarakāt) to watch words emerge.',
      'Match the bare skeleton in the Scribe Challenge panel on the right.',
      'Click the 8 hallmark letters below to see throat/tongue depth zones and hear male narration.',
    ],
    mistakeToAvoidAr: 'لا تتعجّل باختيار النقط دون عدّ «أسنان» الكلمة وملاحظة السياق.',
    mistakeToAvoidEn: 'Don’t guess blindly—count the skeletal teeth (ٮ) and check the historical paleography note first.',
  },
  {
    id: 'astrolabe',
    step: '٠٢',
    nameAr: 'مرصد الجذور (الأَسْطُرلاب)',
    nameEn: 'Root Astrolabe',
    whenToUseAr: 'افتحه لفهم كيف تتولّد عشرات الكلمات الفصيحة من جذر ثلاثي واحد كـ(ك-ت-ب) أو أي جذر تدخله.',
    whenToUseEn: 'Use this to master how one 3-letter root generates agents, places, and concepts—or enter ANY 3 Arabic letters.',
    stepsAr: [
      'اختر جذراً من الصف السفلي، أو اكتب ٣ حروف جديدة في الخانة واضغط «حلّل الجذر».',
      'أدر حلقة الأوزان السبعة (فاعل، مفعول، مَفْعَل...) ولاحظ تغيّر المعنى والمثال.',
      'انتقل إلى وضع «تحدي الصياغة» لاختبار قدرتك على تركيب الوزن المطلوب وكسب نقاط إتقان.',
    ],
    stepsEn: [
      'Pick a starter root below or type any 3 Arabic letters to analyze live via AI.',
      'Click around the 7-pattern ring (Fāʿil, Mafʿūl, Mafʿal...) and listen to each example sentence.',
      'Switch to “Forge Challenge” mode at the top right to test deriving forms from clues.',
    ],
    mistakeToAvoidAr: 'لا تكتفِ بقراءة الكلمة المفردة؛ استمع للشاهد الفصيح لترسخ دلالة الوزن في الجملة.',
    mistakeToAvoidEn: 'Don’t stop at single words—hear the 7th-century sentence so the pattern meaning locks into context.',
  },
  {
    id: 'lexicon',
    step: '٠٣',
    nameAr: 'معجم قريش وبوصلة اللهجات',
    nameEn: 'Quraysh Lexicon & Compass',
    whenToUseAr: 'لتمييز فصحى قريش المعيارية عن لهجات القبائل الأخرى وحفظ عبارات الضيافة والمشورة.',
    whenToUseEn: 'Compare Makkahn Quraysh Fuṣḥā against regional Arabian dialects and learn living 7th-century idioms.',
    stepsAr: [
      'اضغط على النقاط الجغرافية (قريش، تميم، هذيل، طيّئ، حِمْير) في خريطة الجزيرة.',
      'قارن نطق قريش الفصيح بالنطق القبلي في البطاقتين المتقابلتين.',
      'في الأسفل، اختر عبارات مكة واستكشف الجذور الحرفية خلف كل عبارة.',
    ],
    stepsEn: [
      'Click the 5 tribal beacons across the peninsula compass (Quraysh, Tamim, Hudhayl, Tayy, Himyar).',
      'Compare Quraysh Fuṣḥā side-by-side against each regional dialect shift.',
      'Inspect the Makkahn idioms deck below to hear literal desert root meanings.',
    ],
    mistakeToAvoidAr: 'الظواهر اللهجية مثل «العنعنة» و«امْـ» تاريخية للمعرفة؛ أمّا نطقك اليومي فينبغي أن يتبع معيار قريش.',
    mistakeToAvoidEn: 'Regional shifts like am- or ʿanʿanah are historical context—model your own spoken Arabic on Quraysh.',
  },
  {
    id: 'irab',
    step: '٠٤',
    nameAr: 'صناعة الإعراب',
    nameEn: 'Iʿrāb Builder',
    whenToUseAr: 'لإتقان سبب تغيّر الضمّة والفتحة والكسرة في أواخر الكلمات وكيف تحفظ المعنى عند التقديم.',
    whenToUseEn: 'See why final vowels (-u, -a, -i) determine subject vs. object even when poetry reorders words.',
    stepsAr: [
      'اختر الدرس (الجملة الفعلية أو الجملة الاسمية مع «إنَّ»).',
      'بدّل بين أزرار الترتيب (الأصل / التقديم البلاغي / الجر) وراقب تغيّر الحركة الأخيرة.',
      'استمع للنطق الكامل لتُدرك إيقاع الحركات عند الوصل.',
    ],
    stepsEn: [
      'Choose Lesson 1 (Verbal V-S-O vs V-O-S) or Lesson 2 (Nominal sentences with Inna).',
      'Toggle word-order buttons and watch the case cards update ending vowels live.',
      'Click “Hear Sentence” to train your ear on exact final-vowel articulation.',
    ],
    mistakeToAvoidAr: 'لا تربط «الفاعل» بموقعه الأول دائماً؛ المعيار في العربية الفصحى هو الضمّة لا الترتيب.',
    mistakeToAvoidEn: 'Never assume the first noun is the subject—follow the -u (Rafʿ) ending, not word order.',
  },
  {
    id: 'meter',
    step: '٠٥',
    nameAr: 'أوزان الشعر والعروض',
    nameEn: 'Poetic Meter Studio',
    whenToUseAr: 'لتذوّق موسيقى الشعر العربي (الطويل، الكامل، الرجز) كما أنشده شعراء سوق عكاظ.',
    whenToUseEn: 'Feel the mathematical syllable pulse behind classical odes using the synthesized frame-drum (Al-Duff).',
    stepsAr: [
      'اختر أحد البحور الثلاثة ثم اضغط «شغّل الإيقاع» لسماع نبض الدفّ.',
      'اضبط سرعة الإيقاع أو انقر أي مقطع فردي للتمييز بين القصير (◡) والطويل (—).',
      'اختم بإكمال القافية المناسبة في تحدي سوق عكاظ.',
    ],
    stepsEn: [
      'Pick Al-Ṭawīl, Al-Kāmil, or Al-Rajaz and press Play Meter to hear the Duff rhythm.',
      'Adjust tempo or tap individual beat nodes to contrast short (◡) vs. long (—) syllables.',
      'Solve the Souk Ukaz rhyme challenge on the right.',
    ],
    mistakeToAvoidAr: 'اقرأ البيت بتمهّل مع الإيقاع دون تسريع المقطع الطويل.',
    mistakeToAvoidEn: 'Keep long syllables (—) full length when reciting alongside the Duff pulse.',
  },
  {
    id: 'textbook',
    step: '٠٦',
    nameAr: 'المتن النحوي والقراءة المتدرّجة',
    nameEn: 'Textbook Track & Graded Readings',
    whenToUseAr: 'ادرس قواعد الآجرّوميّة فصلاً بفصل، ثم جرّب قراءة نصوص حجازية متدرّجة بالتشكيل أو بدونه.',
    whenToUseEn: 'Study classical Al-Ājurrūmiyyah chapters in order, then practice reading Hijazi prose with toggleable Tashkīl.',
    stepsAr: [
      'ابدأ من الفصل الأول (أقسام الكلام) وتصفّح تفكيك المتن لفظةً بلفظة.',
      'اقرأ النص المرفق، ثم جرّب زر «إخفاء الحركات» لاختبار قراءتك الذاتية.',
      'أجب عن أسئلة استيعاب الفصل لإتمامه وتوثيقه في طومار الإنجاز.',
    ],
    stepsEn: [
      'Start at Chapter 1 (Speech & Its Three Pillars) and review each word-by-word grammatical gloss.',
      'Read the graded Hijazi passage, then click “Hide Tashkīl” to test unvocalized reading fluency.',
      'Solve the chapter comprehension questions to record chapter mastery.',
    ],
    mistakeToAvoidAr: 'لا تنتقل للفصل التالي قبل التمييز الواضح بين علامات الرفع والنصب والجرّ.',
    mistakeToAvoidEn: 'Make sure you clearly distinguish Rafʿ (-u), Naṣb (-a), and Jarr (-i) before advancing chapters.',
  },
  {
    id: 'immersion',
    step: '٠٧',
    nameAr: 'المحادثة والنطق (الاستماع والتكلّم)',
    nameEn: 'Speak & Converse (Roleplay, Dictation & Mic)',
    whenToUseAr: 'للانتقال من المعرفة النظرية إلى الكلام الحقيقي عبر محادثات القرن السابع، الإملاء السماعي، وتسجيل صوتك بالميكروفون.',
    whenToUseEn: 'Move from passive study to active speech via 7th-century roleplays, blind audio dictation, and live mic pronunciation feedback.',
    stepsAr: [
      'في «مجالس المحادثة»، استمع للمحاور الحجازي وأجب بالكتابة أو بصوتك عبر الميكروفون.',
      'في «الإملاء السماعي»، استمع للعبارة دون رؤية النص واكتبها مضبوطةً بالشكل.',
      'في «النطق بالميكروفون»، سجّل قراءتك لجُمل الضاد والقاف والعين وأواخر الإعراب.',
    ],
    stepsEn: [
      'In Roleplay Dialogue, listen to the Hijazi scholar and answer by typing or speaking into your mic.',
      'In Audio Dictation, listen blindly and transcribe the Arabic letters and vowels you hear.',
      'In Speaking Lab, record yourself reciting Makhārij phrases to verify throat letters and case endings.',
    ],
    mistakeToAvoidAr: 'عند التحدّث في الميكروفون، لا تُسقط حركات أواخر الكلمات كالعامية بل انطق الضمة والفتحة بوضوح.',
    mistakeToAvoidEn: 'When speaking into the mic, keep final case vowels (-u, -a, -i) audible rather than dropping them in pause.',
  },
  {
    id: 'curriculum',
    step: '٠٨',
    nameAr: 'المسار المنهجي ومختبر الإنشاء',
    nameEn: 'Systematic Path & Composition Grader',
    whenToUseAr: 'للتدريب التراكمي بأسئلة متجددة وتصحيح جملك العربية الخاصة في الإعراب والصياغة.',
    whenToUseEn: 'Generate fresh stage-calibrated drills and receive real grammatical feedback on Arabic sentences you write.',
    stepsAr: [
      'اختر المرحلة المناسبة لمستواك (من ١ إلى ٤) واضغط «ابدأ تمارين المرحلة».',
      'أجب عن الأسئلة الثلاثة واقرأ التحليل اللغوي لكل سؤال.',
      'اكتب جملة عربية من إنشائك واضغط «صحّح جملتي واضبطها» لتحصل على الشكل الكامل والإعراب.',
    ],
    stepsEn: [
      'Select Stage 1–4 and click “Generate Stage Drills” for fresh vocalized questions.',
      'Answer each drill and read the linguistic explanation.',
      'Type your own Arabic sentence in the Composition Lab to receive full Tashkeel and Iʿrāb scoring.',
    ],
    mistakeToAvoidAr: 'لا تتردد في كتابة جمل بسيطة أولاً؛ المصحح يضبطها لك بالحركات ويشرح إعرابها.',
    mistakeToAvoidEn: 'Start with concise 3–5 word Arabic sentences; the grader automatically adds full Tashkeel and explains every case.',
  },
  {
    id: 'progress',
    step: '٠٩',
    nameAr: 'طومار الإنجاز (سجل التقدّم)',
    nameEn: 'Progress Scroll Dashboard',
    whenToUseAr: 'راجعه في أي وقت لمعرفة نقاط إتقانك، الوحدات المكتملة، ومدى إتقان كل جذر قرشي.',
    whenToUseEn: 'Check this scroll anytime to review your Scholar Rank, completed modules, and individual Quraysh root mastery.',
    stepsAr: [
      'تفقّد حلقات الإتقان للجذور الثمانية (وأي جذر مخصص حلّلته).',
      'اضغط «تدرّب» تحت أي جذر ضعيف لتفتحه مباشرة في مرصد الجذور.',
      'اتبع خارطة الخطوات التسع للانتقال المنظّم.',
    ],
    stepsEn: [
      'Inspect the radial mastery rings for all 8 Quraysh roots and custom analyzed roots.',
      'Click “Practice” on any unfinished root to launch straight into the Astrolabe on that root.',
      'Follow the 7-step sequential pathway cards below the scroll.',
    ],
    mistakeToAvoidAr: 'لا تُنهِ التعلّم بالاستماع فقط؛ حلّ التحديات هو ما يرفع نسبة الإتقان إلى ١٠٠٪.',
    mistakeToAvoidEn: 'Listening alone builds partial mastery—solving Forge challenges and trials unlocks 100% completion.',
  },
];

export function HowItWorksGuideStudio({
  lang,
  onNavigateStudio,
  onOpenTrial,
  onEarnXp,
}: HowItWorksGuideStudioProps) {
  const [selectedPlaybookId, setSelectedPlaybookId] = useState<string>('script');
  const activePlaybook = PLAYBOOKS.find((p) => p.id === selectedPlaybookId) || PLAYBOOKS[0];

  return (
    <section className="space-y-10" aria-labelledby="guide-heading">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">
            {lang === 'ar'
              ? 'دليل التعلّم المنهجي · كيف يعمل التطبيق وكيف تستفيد منه دون حيرة'
              : 'User Guide & Learning Architecture · Clear Navigation Without Confusion'}
          </p>
          <h2 id="guide-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {lang === 'ar'
              ? 'كيف يعمل «بيان قريش»؟ وما أفضل خطة لتتعلّم بفاعلية؟'
              : 'How Bayan Quraysh Works & How to Use Every Studio Effectively'}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">
            {lang === 'ar'
              ? 'صُمّم هذا التبويب ليشرح لك آلية عمل المنصة، وتسلسل المراحل الموصى به يومياً، ومعاينة مُصَوَّرات الأدوات التراثية مثل «الجُعْبَة» و«الأديم» كي لا تشعر بأي تشتّت.'
              : 'Everything you need to navigate confidently: how the live AI and voice engine work, the recommended daily study loop, a studio-by-studio playbook, and visual helpers for classical objects like al-juʿbah.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateStudio('progress')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors self-start cursor-pointer shrink-0"
        >
          <span>{lang === 'ar' ? 'عرض طومار الإنجاز' : 'View Progress Scroll'}</span>
          {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* 1. HOW THE APP ACTUALLY WORKS (3 Architecture Pillars) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-[#0F5C6E]/10 border border-[#0F5C6E]/25 flex items-center justify-center text-[#0F5C6E]">
            <Headphones className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#23190E]">
            {lang === 'ar' ? '١. نطق فصيح بصوت رجالي كلاسيكي' : '1. Authentic Male Classical Audio'}
          </h3>
          <p className="text-sm text-[#4B3A27] leading-relaxed">
            {lang === 'ar'
              ? 'كل زر استماع يرسل النص المشكول إلى نموذج النطق العربي الفصيح على الخادم لتسمع الحركات والمخارج (كالضاد والقاف والعين) بدقة عالية، ويمكنك اختيار نبرة الصوت من الشريط.'
              : 'Every audio button synthesizes fully vocalized Arabic via our server-side Gemini classical male TTS voice so you hear exact tashkeel vowels and throat letters.'}
          </p>
        </div>

        <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-[#9A6012]/10 border border-[#9A6012]/25 flex items-center justify-center text-[#9A6012]">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#23190E]">
            {lang === 'ar' ? '٢. محرك لغوي مفتوح بلا حدود جامدة' : '2. Open Dynamic Morphology & Grading'}
          </h3>
          <p className="text-sm text-[#4B3A27] leading-relaxed">
            {lang === 'ar'
              ? 'المنصة ليست مجرد أمثلة ثابتة؛ يمكنك إدخال أي جذر ثلاثي في «مرصد الجذور»، أو توليد تمارين جديدة في «المسار المنهجي»، أو تصحيح جملتك العربية إعرابياً فورياً.'
              : 'You aren’t limited to starter examples: type ANY 3-letter Arabic root into the Astrolabe, generate endless stage drills, and submit sentences for live Iʿrāb grading.'}
          </p>
        </div>

        <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-[#0F5C6E]/10 border border-[#0F5C6E]/25 flex items-center justify-center text-[#0F5C6E]">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#23190E]">
            {lang === 'ar' ? '٣. طومار متابعة يربط كل الأقسام' : '3. Persistent Mastery Ledger'}
          </h3>
          <p className="text-sm text-[#4B3A27] leading-relaxed">
            {lang === 'ar'
              ? 'كل نشاط تحلّه يُحفظ تلقائياً في «طومار الإنجاز» ليرفع نقاطك، ويُظهر لك أي الجذور القرشية أتقنتها وأي الوحدات لم تزرها بعد.'
              : 'Every solved challenge updates your Progress Scroll in real time—tracking total XP, Scholar Rank, completed modules, and per-root mastery percentages.'}
          </p>
        </div>
      </div>

      {/* 2. RECOMMENDED LEARNING FLOW (15-MINUTE SESSION LOOP) */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#0F5C6E]">
              {lang === 'ar' ? 'روتين الجلسة الواحدة (١٠–١٥ دقيقة يومياً)' : 'Recommended 15-Minute Study Loop'}
            </p>
            <h3 className="font-display text-xl font-semibold text-[#23190E] mt-0.5">
              {lang === 'ar'
                ? 'كيف تدرس يومياً دون تشتّت؟ اتبع هذه الدورات الأربع'
                : 'Follow This 4-Step Flow Each Session'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onOpenTrial}
            className="px-4 py-2 rounded-lg border border-[#0F5C6E]/35 text-xs font-medium text-[#0F5C6E] hover:bg-[#0F5C6E]/10 transition-colors cursor-pointer self-start"
          >
            {lang === 'ar' ? 'اختبر مستواك الآن (٨ أسئلة)' : 'Check Baseline (8-Question Trial)'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              num: '١',
              titleAr: 'التمييز البصري والصوتي',
              titleEn: '1. Eyes & Ears',
              descAr: 'ابدأ بدقيقتين في «الرسم الحجازي»: فكّ رقعة واحدة واستمع لمخرج حرف واحد (مثل الضاد).',
              descEn: 'Spend 2 minutes in Hijazi Script: decode 1 rasm folio and practice 1 articulation letter.',
              target: 'script' as NavigableStudioId,
            },
            {
              num: '٢',
              titleAr: 'تفكيك الجذر وبناؤه',
              titleEn: '2. Root Weaving',
              descAr: 'انتقل إلى «مرصد الجذور» واختر جذراً واحداً، أدر أوزانه السبعة ثم حلّ مهمة صياغة.',
              descEn: 'Open Root Astrolabe: explore one root across its 7 patterns, then complete 1 Forge mission.',
              target: 'astrolabe' as NavigableStudioId,
            },
            {
              num: '٣',
              titleAr: 'السياق واللهجات والإعراب',
              titleEn: '3. Context & Grammar',
              descAr: 'زر «معجم قريش» أو «صناعة الإعراب» لترى كيف تضبط الحركة آخر الجملة وتفهم العبارة.',
              descEn: 'Switch to Quraysh Lexicon or Iʿrāb Builder to see how case endings lock sentence meaning.',
              target: 'irab' as NavigableStudioId,
            },
            {
              num: '٤',
              titleAr: 'التطبيق والكتابة الذاتية',
              titleEn: '4. Active Output',
              descAr: 'ادخل «المسار المنهجي» واكتب جملة قصيرة من عندك ليضبطها المحرك بالشكل والإعراب.',
              descEn: 'Finish in Systematic Path: generate a drill set and write 1 short Arabic sentence for grading.',
              target: 'curriculum' as NavigableStudioId,
            },
          ].map((card) => (
            <div
              key={card.num}
              className="p-5 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/20 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <span className="inline-flex w-7 h-7 rounded-md bg-[#0F5C6E] text-[#FFFBF2] items-center justify-center font-mono-tech text-xs font-bold">
                  {card.num}
                </span>
                <h4 className="font-display text-base font-semibold text-[#23190E]">
                  {lang === 'ar' ? card.titleAr : card.titleEn}
                </h4>
                <p className="text-xs sm:text-sm text-[#4B3A27] leading-relaxed">
                  {lang === 'ar' ? card.descAr : card.descEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateStudio(card.target)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5C6E] hover:underline cursor-pointer"
              >
                <span>{lang === 'ar' ? 'ابدأ هذه الخطوة' : 'Go to Step'}</span>
                {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. INTERACTIVE STUDIO-BY-STUDIO PLAYBOOK */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#9A6012]">
            <BookOpen className="w-4 h-4" />
            <span>{lang === 'ar' ? 'شرح مفصّل لكل قسم في التطبيق' : 'Section-by-Section Playbook'}</span>
          </div>
          <h3 className="font-display text-xl font-semibold text-[#23190E]">
            {lang === 'ar'
              ? 'اختر أي قسم لتعرف كيف تستخدمه خطوة بخطوة'
              : 'Select Any Studio to See Exact Usage Steps'}
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-2">
            {PLAYBOOKS.map((pb) => {
              const isSelected = pb.id === activePlaybook.id;
              return (
                <button
                  key={pb.id}
                  type="button"
                  onClick={() => setSelectedPlaybookId(pb.id)}
                  className={`w-full text-start px-4 py-3 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected
                      ? 'bg-[#0F5C6E] border-[#0F5C6E] text-[#FFFBF2]'
                      : 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#23190E] hover:border-[#0F5C6E]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono-tech text-xs font-bold shrink-0 ${
                        isSelected ? 'text-[#F3D18A]' : 'text-[#9A6012]'
                      }`}
                    >
                      {pb.step}
                    </span>
                    <span className="text-sm font-medium truncate">
                      {lang === 'ar' ? pb.nameAr : pb.nameEn}
                    </span>
                  </div>
                  {lang === 'ar' ? (
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0 opacity-80" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-80" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#F7EEDB] border border-[#8C5E1A]/20 rounded-xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-mono-tech text-[#9A6012] font-semibold">
                    {lang === 'ar' ? `القسم ${activePlaybook.step}` : `Section ${activePlaybook.step}`}
                  </span>
                  <h4 className="font-display text-2xl font-semibold text-[#23190E]">
                    {lang === 'ar' ? activePlaybook.nameAr : activePlaybook.nameEn}
                  </h4>
                </div>
                {activePlaybook.id !== 'trial' && (
                  <button
                    type="button"
                    onClick={() => onNavigateStudio(activePlaybook.id as NavigableStudioId)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'انتقل إلى هذا القسم' : 'Open This Studio'}</span>
                    {lang === 'ar' ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              <div className="p-4 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/20 space-y-1">
                <p className="text-xs font-semibold text-[#0F5C6E]">
                  {lang === 'ar' ? 'متى تفتحه ولماذا؟' : 'Why & When to Open It'}
                </p>
                <p className="text-sm text-[#23190E]">
                  {lang === 'ar' ? activePlaybook.whenToUseAr : activePlaybook.whenToUseEn}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold text-[#735A3D]">
                  {lang === 'ar' ? 'الخطوات العملية داخل القسم' : 'What To Do Inside'}
                </p>
                <ol className="space-y-2 text-sm text-[#3F3222]">
                  {(lang === 'ar' ? activePlaybook.stepsAr : activePlaybook.stepsEn).map((st, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded bg-[#E5D3B3] text-[#23190E] font-mono-tech text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{st}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-[#FFFBF2] border border-[#9A6012]/30 space-y-1">
              <p className="text-xs font-semibold text-[#9A6012] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'نصيحة لتجنّب الحيرة' : 'Tip to Avoid Confusion'}</span>
              </p>
              <p className="text-xs sm:text-sm text-[#3F3222]">
                {lang === 'ar' ? activePlaybook.mistakeToAvoidAr : activePlaybook.mistakeToAvoidEn}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. VISUAL HERITAGE HELPERS (الجعبة، الأديم، العلم، الدف...) */}
      <HeritageObjectsHelper lang={lang} onEarnXp={onEarnXp} />
    </section>
  );
}
