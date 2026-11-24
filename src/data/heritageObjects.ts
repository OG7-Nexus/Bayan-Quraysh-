import helperAlJubahImg from '../assets/images/helper_al_jubah_quiver_1795463608676.jpg';
import helperAdimQalamImg from '../assets/images/helper_adim_qalam_scroll_1795463609012.jpg';
import helperAlamWaymarkerImg from '../assets/images/helper_alam_waymarker_1795463609648.jpg';
import helperDuffDrumImg from '../assets/images/helper_duff_drum_1795463609689.jpg';
import heroHijazAstrolabeImg from '../assets/images/hero_hijaz_astrolabe_1795454166906.jpg';

export interface HeritageObject {
  id: string;
  arabicWord: string;
  pluralAr: string;
  translit: string;
  root: string;
  titleAr: string;
  titleEn: string;
  imageSrc: string;
  quickVisualNoteAr: string;
  quickVisualNoteEn: string;
  definitionAr: string;
  definitionEn: string;
  linguisticLinkAr: string;
  linguisticLinkEn: string;
  exampleArabic: string;
  exampleMeaningAr: string;
  exampleMeaningEn: string;
  parts: {
    labelAr: string;
    labelEn: string;
    detailAr: string;
    detailEn: string;
  }[];
}

export const HERITAGE_OBJECTS: HeritageObject[] = [
  {
    id: 'jubah',
    arabicWord: 'الجُعْبَة',
    pluralAr: 'جِعَاب / جُعَب',
    translit: 'al-Juʿbah',
    root: 'ج - ع - ب',
    titleAr: 'الجُعْبَة: كنانةُ السِّهام المصنوعة من الأديم',
    titleEn: 'Al-Juʿbah: Classical Stitched Leather Quiver',
    imageSrc: helperAlJubahImg,
    quickVisualNoteAr: 'تخيّلها كحافظة أسطوانية من الجلد السميك المزخرف تُحمل لحفظ السهام وحمايتها من الرطوبة والانكسار.',
    quickVisualNoteEn: 'Picture a cylindrical stitched leather case with embossed brass rings used to hold and protect reed arrow shafts.',
    definitionAr:
      'وعاءٌ أسطواني من الأَدِيم (الجلد المدبوغ) واسعُ الفوهة ضيّقُ القاعدة أو متساويها، تُجمع فيه السِّهام وتُعلّق بحِمائل على الكتف أو تُثبّت في الرَّحْل.',
    definitionEn:
      'A cylindrical case crafted from vegetable-tanned leather (al-adīm), often reinforced with geometric brass bands, designed to gather and protect arrows.',
    linguisticLinkAr:
      'أصل الجذر «ج-ع-ب» في فصحى قريش يدلّ على الجمع والتجويف؛ ومنه اشتُق المثل العربي الفصيح في البلاغة: «أفرغ ما في جَعْبَته» أي أخرج كل ما عنده من علمٍ وحُجّة.',
    linguisticLinkEn:
      'From root J-ʿ-B (gathering/hollowing). Classical Arabic coined the enduring idiom “he emptied his juʿbah” meaning he presented all his arguments or knowledge.',
    exampleArabic: 'نَظَمَ الأَوْتَارَ وَحَفِظَ السِّهَامَ فِي الجُعْبَةِ المَخْرُوزَةِ',
    exampleMeaningAr: 'رتّب الأوتار وحفظ السهام داخل الجعبة المخروزة بالجلد.',
    exampleMeaningEn: 'He arranged the bowstrings and kept the arrows inside the stitched leather quiver.',
    parts: [
      {
        labelAr: 'فوهة الجعبة والطوق النحاسي',
        labelEn: 'Brass Collar Rim',
        detailAr: 'حلقة معدنية تحفظ استدارة الفتحة عند استلال السهم.',
        detailEn: 'Reinforced metal band preserving the circular opening.',
      },
      {
        labelAr: 'بدن الأديم المخروز',
        labelEn: 'Stitched Leather Cylinder',
        detailAr: 'جلد مبروم مخيط بخيوط متينة يقي النِّصال من الرطوبة.',
        detailEn: 'Sun-cured leather body shielding shafts from desert damp.',
      },
      {
        labelAr: 'السِّهام والنِّصال',
        labelEn: 'Reed Shafts & Bronze Points',
        detailAr: 'قضبان خشبية مستوية تُحفظ مرصوصة دون احتكاك.',
        detailEn: 'Balanced wooden shafts packed upright without friction.',
      },
    ],
  },
  {
    id: 'adim_qalam',
    arabicWord: 'الأَدِيم وَالقَلَم وَالمِدَاد',
    pluralAr: 'أُدُم · أَقْلَام · أَمِدَّة',
    translit: 'al-Adīm · al-Qalam · al-Midād',
    root: 'أ-د-م · ق-ل-م · م-د-د',
    titleAr: 'عدّة التدوين الحجازية: الأديم والقلم القصبي والمداد',
    titleEn: '7th-Century Hijazi Writing Kit: Adīm, Reed Qalam & Midād',
    imageSrc: helperAdimQalamImg,
    quickVisualNoteAr: 'قبل انتشار الورق في الحجاز، كُتبت العهود والمعلّقات على جلود مدبوغة ملساء تُسمّى «الأديم» بقلم مقصوص من القصب.',
    quickVisualNoteEn: 'Before paper reached Hijaz, treaties and manuscripts were inscribed onto smooth tanned hides (adīm) using a beveled reed nib.',
    definitionAr:
      '«الأَدِيم» هو الجلد المدبوغ المصقول المعدّ للكتابة، و«القَلَم» عودُ قصبٍ مقلوم الرأس بزاوية مائلة (القَطّة)، و«المِدَاد» الحبر الأسود المصنوع من السُّناج والصمغ العربي.',
    definitionEn:
      'Al-Adīm is smooth tanned parchment leather; al-Qalam is a carved bamboo/reed pen cut with a slanted nib; al-Midād is soot-and-gum-arabic ink held in a brass inkwell.',
    linguisticLinkAr:
      'تتكرر هذه الألفاظ في أمثلة جذر «ك-ت-ب» و«ق-ل-م» بالمنهج؛ وفهم شكل السنّة المائلة للقلم يفسّر لمَ كان الخط الحجازي مائلاً رشيقاً ومجرّداً من النقط في القرن السابع.',
    linguisticLinkEn:
      'Understanding the slanted reed nib explains why 7th-century Hijazi calligraphy slants gracefully rightward and why dots were omitted in early bare rasm.',
    exampleArabic: 'كَتَبَ الكَاتِبُ العَهْدَ عَلَى الأَدِيمِ بِالقَلَمِ وَالمِدَادِ',
    exampleMeaningAr: 'دوّن الكاتبُ الميثاقَ على الرقّ الجلدي باستخدام قلم القصب والحبر.',
    exampleMeaningEn: 'The scribe inscribed the covenant upon tanned parchment using a reed pen and ink.',
    parts: [
      {
        labelAr: 'الأَدِيم الملفوف',
        labelEn: 'Rolled Tanned Parchment (Adīm)',
        detailAr: 'صحيفة من الجلد المصقول تُربط بخيط كتان لحفظ الوثيقة.',
        detailEn: 'Polished hide folio bound with woven linen cord.',
      },
      {
        labelAr: 'القَطَّة (سنّ القلم القصبي)',
        labelEn: 'Beveled Reed Nib (Qaṭṭah)',
        detailAr: 'طرف القصب المشقوق الذي ينساب منه المداد بانتظام.',
        detailEn: 'Angled slit nib controlling ink flow along thick and hairline strokes.',
      },
      {
        labelAr: 'المحبرة النحاسية (المِدَاد)',
        labelEn: 'Octagonal Brass Inkwell',
        detailAr: 'وعاء مثمّن يحفظ الحبر الكثيف ويُغلق بغطاء محكم.',
        detailEn: 'Hinged eight-sided brass vessel holding thick black ink.',
      },
    ],
  },
  {
    id: 'alam',
    arabicWord: 'العَلَم (المَعْلَم الحجري)',
    pluralAr: 'أَعْلَام · مَعَالِم',
    translit: 'al-ʿAlam / al-Maʿlam',
    root: 'ع - ل - م',
    titleAr: 'العَلَم: الصُّوى الحجرية الهادية في الفلوات',
    titleEn: 'Al-ʿAlam: Stacked Stone Desert Waymarker Cairn',
    imageSrc: helperAlamWaymarkerImg,
    quickVisualNoteAr: 'في صحراء بلا لافتات، رصف العرب حجارة مرتفعة فوق الكثبان والآكام ليهتدي بها المسافر من بعيد.',
    quickVisualNoteEn: 'Across open desert dunes without signposts, Arabs stacked conical limestone beacons on ridge crests to guide caravans.',
    definitionAr:
      'حجارةٌ مرصوصةٌ على هيئة مخروط أو منارة فوق المرتفعات في مسالك الحجاز، تُرى من مسافة أميال لئلا يضلّ الركبُ في الرمال المتحرّكة.',
    definitionEn:
      'Tall conical stacks of weathered limestone built on prominent Hijazi ridge lines so caravans could sight the route across shifting dunes.',
    linguisticLinkAr:
      'من هذا الشيء المادي أُخذت كلمة «العِلْم» في العربية! فكما يهدي «العَلَم» الحجريّ التائهَ في الصحراء، يهدي «العِلْم» العقلَ إلى الحقيقة، و«المَعْلَم» هو موضع العلامة.',
    linguisticLinkEn:
      'This physical landmark gave birth to the word ʿIlm (knowledge)! Just as a stone ʿAlam guides travelers in sand, ʿIlm guides reason to certainty.',
    exampleArabic: 'أَقَامُوا مَعْلَماً عَلَى الرَّبْوَةِ يَهْتَدِي بِهِ السَّارِي',
    exampleMeaningAr: 'بنوا عَلَماً حجرياً بارزاً فوق التلّة يستدلّ به المسافر.',
    exampleMeaningEn: 'They erected a stone waymarker upon the crest to guide the night traveler.',
    parts: [
      {
        labelAr: 'رأس المنارة الحجرية',
        labelEn: 'Conical Sighting Crest',
        detailAr: 'أعلى نقطة تُرصد من الأفق لتحديد استقامة المسار.',
        detailEn: 'Elevated apex visible across horizon dunes.',
      },
      {
        labelAr: 'رصف الصخور المتوازن',
        labelEn: 'Interlocking Stone Courses',
        detailAr: 'حجارة ثقيلة لا تزحزحها رياح السموم والعواصف.',
        detailEn: 'Heavy stacked boulders resisting desert windstorms.',
      },
      {
        labelAr: 'تعرّجات الكثبان المحيطة',
        labelEn: 'Shifting Sand Ripples',
        detailAr: 'آثار الريح التي تمحو آثار الأقدام فيبقى العَلَم ثابتاً.',
        detailEn: 'Wind ripples erasing footprints while the cairn endures.',
      },
    ],
  },
  {
    id: 'duff',
    arabicWord: 'الدُّفّ',
    pluralAr: 'دُفُوف',
    translit: 'al-Duff',
    root: 'د - ف - ف',
    titleAr: 'الدُّفّ: إطارُ الإيقاع لوزن البحور الشعرية',
    titleEn: 'Al-Duff: Traditional Frame Drum for Poetic Meter',
    imageSrc: helperDuffDrumImg,
    quickVisualNoteAr: 'إطار خشبي مستدير أو مثمّن مشدود عليه رقّ جلد، يُضرب وسطه للنبرة الثقيلة وحافتُه للنبرة الخفيفة.',
    quickVisualNoteEn: 'A circular or octagonal wooden frame drum with taut parchment skin—struck near the center for heavy beats and on the rim for light beats.',
    definitionAr:
      'آلة إيقاع عربية قديمة تتكوّن من إطار خشبي مستدير أو مثمّن الجوانب، يُشدّ على وجهه رقّ جلديّ صافٍ دون أوتار.',
    definitionEn:
      'A classic Arabian percussion frame crafted from walnut wood with stretched natural parchment and brass pins.',
    linguisticLinkAr:
      'يُستخدم الدُّفّ في استوديو «أوزان الشعر» لمحاكاة التفعيلات: الضربة الثقيلة في الوسط (دُم — مقطع طويل) والضربة الخفيفة على الحافة (تَك ◡ مقطع قصير).',
    linguisticLinkEn:
      'Powers our Poetic Meter Studio: center strikes produce deep heavy pulses (—) while rim strikes produce crisp short beats (◡).',
    exampleArabic: 'ضَبَطَ الإِيقَاعَ عَلَى الدُّفِّ فِي تَفْعِيلَةِ الطَّوِيلِ',
    exampleMeaningAr: 'وزن حركات البحر الطويل وسكناته على إيقاع الدفّ.',
    exampleMeaningEn: 'He measured the rhythmic meter of Al-Ṭawīl upon the frame drum.',
    parts: [
      {
        labelAr: 'الإطار الخشبي المثمّن',
        labelEn: 'Inlaid Octagonal Rim',
        detailAr: 'خشب جوز مطعّم بالصدف الهندسي يعطي نبرة «تَك» الخفيفة.',
        detailEn: 'Walnut frame producing crisp light rim pulses.',
      },
      {
        labelAr: 'رقّ الجلد المشدود',
        labelEn: 'Taut Parchment Membrane',
        detailAr: 'مركز الرنين العميق لنبرة «دُم» الممدودة.',
        detailEn: 'Resonant center delivering deep heavy long-syllable beats.',
      },
      {
        labelAr: 'مسامير الشدّ النحاسية',
        labelEn: 'Brass Tension Pins',
        detailAr: 'تُثبّت الشدّ بانتظام هندسي ليصفو الصوت.',
        detailEn: 'Evenly spaced pins maintaining uniform acoustic tension.',
      },
    ],
  },
  {
    id: 'riwaq_astrolabe',
    arabicWord: 'الأَسْطُرْلَاب وَالرِّوَاق',
    pluralAr: 'أَسْطُرْلَابَات · أَرْوِقَة',
    translit: 'al-Asṭurlāb · al-Riwāq',
    root: 'س-ط-ر · ر-و-ق',
    titleAr: 'الأَسْطُرْلاب الصرفي والرِّوَاق المعماري',
    titleEn: 'The Celestial Astrolabe & Hijazi Stone Riwāq',
    imageSrc: heroHijazAstrolabeImg,
    quickVisualNoteAr: '«الرِّواق» ممرّ مسقوف محمول على أعمدة وأقواس يقي من شمس الظهيرة، و«الأَسْطُرْلاب» قرص نحاسي دوّار استلهمنا منه تدوير الأوزان.',
    quickVisualNoteEn: 'A Riwāq is a shaded sandstone colonnade arcade; the Astrolabe’s rotating rings inspired our interactive 7-pattern Root Dial.',
    definitionAr:
      '«الأَسْطُرْلاب» آلة فلكية ذات أقراص نحاسية متداخلة تدور لحساب مواضع النجوم؛ أمّا «الرِّوَاق» فهو السقف الممتد على صفّ من الأقواس الحجرية في الدور والمجالس.',
    definitionEn:
      'Al-Asṭurlāb is a rotating brass astronomical instrument of concentric dials; Al-Riwāq is a shaded stone colonnade or arcade.',
    linguisticLinkAr:
      'استعرنا حركة أقراص الأسطرلاب لبناء «مرصد الجذور»، حيث تثبت الحروف الثلاثة في المركز وتدور الأوزان السبعة حولها كالأفلاك.',
    linguisticLinkEn:
      'The rotating brass rings of the astrolabe directly model how Arabic roots sit fixed at the center while vowel patterns orbit around them.',
    exampleArabic: 'رِوَاقٌ مَنُورٌ بِالمَصَابِيحِ وَأَسْطُرْلَابٌ مَضْبُوطُ الحَلَقَاتِ',
    exampleMeaningAr: 'ممرّ حجري مضيء بالمصابيح وآلة قياس دقيقة الحلقات.',
    exampleMeaningEn: 'A colonnade illuminated by lanterns and an astrolabe of precision-calibrated rings.',
    parts: [
      {
        labelAr: 'الصفيحة الأم الثابتة',
        labelEn: 'Fixed Root Plate (Umm)',
        detailAr: 'تمثّل الجذر الثلاثي الثابت (مثل ك-ت-ب) في قلب الكلمة.',
        detailEn: 'Represents the fixed 3-consonant root at the heart of the word.',
      },
      {
        labelAr: 'العنكبوت الدوّار (الأوزان)',
        labelEn: 'Rotating Pattern Ring',
        detailAr: 'يدور ليُركّب وزن فاعل أو مفعول أو مَفْعَل فوق الجذر.',
        detailEn: 'Rotates vowel templates smoothly over the stationary root.',
      },
      {
        labelAr: 'العضادة والمؤشّر',
        labelEn: 'Alignment Pointer',
        detailAr: 'يحدّد القراءة الدقيقة والنطق الصحيح عند التوقف.',
        detailEn: 'Locks onto the exact derived Arabic word and audio output.',
      },
    ],
  },
];
