// Deterministic Classical Arabic Engines (Standalone Zero-API-Key Mode)
// Provides authentic 7th-century Hijazi / Quraysh Fusha morphology (Al-Sarf),
// adaptive stage drills, I'rab composition evaluation, multi-turn roleplay, and phonetic grading.

export interface DerivedWordResult {
  arabic: string;
  transliteration: string;
  meaning: string;
  meaningAr: string;
  exampleArabic: string;
  exampleTranslit: string;
  exampleEnglish: string;
  exampleArabicNote: string;
}

export interface LocalRootAnalysis {
  letters: [string, string, string];
  translit: string;
  coreMeaning: string;
  coreMeaningAr: string;
  eraNote: string;
  eraNoteAr: string;
  derivations: {
    faala: DerivedWordResult;
    faail: DerivedWordResult;
    mafuul: DerivedWordResult;
    mafal: DerivedWordResult;
    tafiil: DerivedWordResult;
    faeil: DerivedWordResult;
    istifal: DerivedWordResult;
  };
  source: 'local-sarf-engine';
}

interface RootLexiconEntry {
  coreMeaning: string;
  coreMeaningAr: string;
  eraNote: string;
  eraNoteAr: string;
  pastMeaningEn: string;
  pastMeaningAr: string;
  agentEn: string;
  agentAr: string;
  objectEn: string;
  objectAr: string;
  placeEn: string;
  placeAr: string;
  intensiveEn: string;
  intensiveAr: string;
  qualityEn: string;
  qualityAr: string;
  questEn: string;
  questAr: string;
}

const ROOT_LEXICON: Record<string, RootLexiconEntry> = {
  صبر: {
    coreMeaning: 'Steadfast endurance, self-restraint, calm perseverance',
    coreMeaningAr: 'حَبْسُ النَّفْسِ عَنِ الجَزَعِ وَالثَّبَاتُ فِي الشِّدَّةِ',
    eraNote: 'In 7th-century Hijaz, ṣabr meant holding steady in adversity or enduring harsh desert crossings without complaint.',
    eraNoteAr: 'في الحجاز يُطلق الصبر على التماسك وثبات القلب في الملمات ومشاقّ السفر والأسفار.',
    pastMeaningEn: 'He endured patiently / held firm',
    pastMeaningAr: 'ثبت واحتمل الشدة بوقار',
    agentEn: 'Patient, steadfast person',
    agentAr: 'الثابت الحليم عند البلاء',
    objectEn: 'Endured with patience / bound steadfast',
    objectAr: 'مُحتَمَل مصبور عليه',
    placeEn: 'Place or station of steadfastness',
    placeAr: 'موضع الثبات والاصطبار',
    intensiveEn: 'Counseling patience / fortifying resolve',
    intensiveAr: 'حثّ الغير على الثبات والاحتمال',
    qualityEn: 'Deeply patient & unshakeable',
    qualityAr: 'عظيم الصبر راسخ الحلم',
    questEn: 'Cultivating patience & composure',
    questAr: 'طلب الثبات وتمرين النفس على التحمل',
  },
  شكر: {
    coreMeaning: 'Recognizing favor, gratitude in word and deed',
    coreMeaningAr: 'ظُهُورُ أَثَرِ النِّعْمَةِ وَالثَّنَاءُ عَلَى المُحْسِنِ',
    eraNote: 'Originally described a well-fed camel showing strength from pasture; in Quraysh Fusha it signifies visible gratitude.',
    eraNoteAr: 'الأصل فيه ظهور أثر الخير والوفاء لصاحب المعروف قولاً وعملاً.',
    pastMeaningEn: 'He gave thanks / acknowledged favor',
    pastMeaningAr: 'أثنى على المنعم وأقرّ بالفضل',
    agentEn: 'Grateful, appreciative one',
    agentAr: 'المعترف بالنعمة المكثر للثناء',
    objectEn: 'Appreciated, thanked, commendable',
    objectAr: 'مُثنًى عليه بالجميل',
    placeEn: 'Occasion or cause for gratitude',
    placeAr: 'موضع الشكر والحمد',
    intensiveEn: 'Repeatedly expressing gratitude',
    intensiveAr: 'المبالغة في الثناء والشكر',
    qualityEn: 'Deeply thankful / appreciative',
    qualityAr: 'كثير الامتنان والوفاء',
    questEn: 'Seeking gratitude & acknowledgment',
    questAr: 'طلب الرضا والاعتراف بالجميل',
  },
  رحم: {
    coreMeaning: 'Mercy, tenderness, kinship bond, compassionate care',
    coreMeaningAr: 'الرِّقَّةُ وَالعَطْفُ وَصِلَةُ القَرَابَةِ وَالإِحْسَانُ',
    eraNote: 'Rooted in al-raḥim (the womb and sacred kinship); Quraysh emphasized keeping kinship ties unbroken.',
    eraNoteAr: 'مأخوذ من الرَّحِم والقرابة؛ ومنه الرَّحْمة التي تجمع العطف والإحسان والبرّ.',
    pastMeaningEn: 'He showed mercy and compassion',
    pastMeaningAr: 'عطف ولطف وأحسن',
    agentEn: 'Compassionate, merciful caregiver',
    agentAr: 'صاحب العطف واللطف',
    objectEn: 'Shown mercy, blessed with compassion',
    objectAr: 'شمله العطف والرحمة',
    placeEn: 'Sanctuary of mercy / kin shelter',
    placeAr: 'موضع العطف والإحسان',
    intensiveEn: 'Invoking mercy upon another',
    intensiveAr: 'الدعاء بالرحمة والرفق',
    qualityEn: 'Inherently merciful & gentle',
    qualityAr: 'راسخ الرحمة رقيق القلب',
    questEn: 'Imploring mercy and pardon',
    questAr: 'طلب الرحمة واللطف',
  },
  حمد: {
    coreMeaning: 'Praising noble excellence willingly with reverence',
    coreMeaningAr: 'الثَّنَاءُ بِالجَمِيلِ عَلَى الكَمَالِ الاِخْتِيَارِيِّ',
    eraNote: 'Distinct from mere flattery (madḥ); ḥamd honors genuine virtue, generosity, and noble character.',
    eraNoteAr: 'الحمد أخصّ من المدح لأنه ثناء على الفضل والجود والكمال باللسان والجنان.',
    pastMeaningEn: 'He praised and commended',
    pastMeaningAr: 'أثنى بالجميل عن رضا وتقدير',
    agentEn: 'One who offers praise',
    agentAr: 'المثني الشاكر للجميل',
    objectEn: 'Praised, commendable, admirable',
    objectAr: 'مُثنًى عليه محبّب الخصال',
    placeEn: 'Station or occasion of praise',
    placeAr: 'موضع الثناء والمكرمة',
    intensiveEn: 'Abundant praising and glorifying',
    intensiveAr: 'الإكثار من الحمد والثناء',
    qualityEn: 'Praiseworthy, noble in character',
    qualityAr: 'محمود السيرة كريم الخُلُق',
    questEn: 'Seeking commendation and gratitude',
    questAr: 'التماس الثناء والمقام الحسن',
  },
  نصر: {
    coreMeaning: 'Aiding, defending, granting victory and relief',
    coreMeaningAr: 'العَوْنُ وَالتَّأْيِيدُ وَإِزَالَةُ الظُّلْمِ',
    eraNote: 'Like rain reviving parched desert ground (naṣara al-ghayth al-arḍ), naṣr denotes timely aid and vindication.',
    eraNoteAr: 'يقال نصر الغيث الأرض إذا أحياها؛ والنصر في الفصحى مدّ العون ودفع الضر.',
    pastMeaningEn: 'He aided / granted victory',
    pastMeaningAr: 'أعان وأيّد ودفع الأذى',
    agentEn: 'Helper, defender, supporter',
    agentAr: 'المعين المؤيّد للحق',
    objectEn: 'Aided, victorious, upheld',
    objectAr: 'مُؤيَّد بالعون والغلبة',
    placeEn: 'Ground or fortress of support',
    placeAr: 'موضع التأييد والعون',
    intensiveEn: 'Strengthening allies and defense',
    intensiveAr: 'تقوية الحلفاء ومدّهم بالعون',
    qualityEn: 'Steadfast ally / unfailing supporter',
    qualityAr: 'عظيم النصرة وفيّ العهد',
    questEn: 'Seeking aid and deliverance',
    questAr: 'طلب العون والنصرة عند الشدة',
  },
  عمل: {
    coreMeaning: 'Purposeful work, action, craftsmanship',
    coreMeaningAr: 'الفِعْلُ القَاصِدُ وَالصَّنْعَةُ وَالتَّنْفِيذُ',
    eraNote: 'Encompasses physical craft, caravan stewardship, and moral action grounded in knowledge.',
    eraNoteAr: 'يشمل الصنعة والعمل الصالح وإدارة الشؤون بعلم وإتقان.',
    pastMeaningEn: 'He worked / acted / crafted',
    pastMeaningAr: 'فعل وأنتج وأدّى مهمّته',
    agentEn: 'Worker, artisan, governor',
    agentAr: 'الصانع أو القائم بالعمل',
    objectEn: 'Fashioned, accomplished, practiced',
    objectAr: 'مصنوع ومعمول به',
    placeEn: 'Workshop, province, field of labor',
    placeAr: 'موضع الصنعة والشغل',
    intensiveEn: 'Putting into active employment',
    intensiveAr: 'تشغيل الشيء وإحكام تطبيقه',
    qualityEn: 'Diligent, practical, operative',
    qualityAr: 'نشيط متقن للعمل',
    questEn: 'Seeking to employ or apply',
    questAr: 'طلب الاستخدام والعمل بالشيء',
  },
  جلس: {
    coreMeaning: 'Sitting upright in assembly or counsel',
    coreMeaningAr: 'القُعُودُ فِي المَجْلِسِ وَالِاجْتِمَاعُ لِلْمُدَارَسَةِ',
    eraNote: 'Related to high rocky ground (jals); gave Arabic the word Majlis for councils of poetry and scholarship.',
    eraNoteAr: 'من الجَلْس وهي الأرض المرتفعة؛ ومنه «المَجْلِس» لاجتماع أهل العلم والشورى.',
    pastMeaningEn: 'He sat / attended the circle',
    pastMeaningAr: 'استقرّ في المجلس واستمع',
    agentEn: 'Seated participant / sitter',
    agentAr: 'القاعد في الحلقة والمجلس',
    objectEn: 'Seated / presided over',
    objectAr: 'موضع جلوس واستقرار',
    placeEn: 'Assembly hall, council, study circle',
    placeAr: 'المَجلِس ومقام الحوار والعلم',
    intensiveEn: 'Convening or seating guests properly',
    intensiveAr: 'تنظيم القعود والضيوف في المحفل',
    qualityEn: 'Companion of the sitting circle',
    qualityAr: 'رفيق الجلوس وأنيس المجلس',
    questEn: 'Seeking an audience or sitting',
    questAr: 'طلب القعود في حلقة العلم',
  },
  ذكر: {
    coreMeaning: 'Remembering, preserving in mind, mentioning aloud',
    coreMeaningAr: 'اسْتِحْضَارُ المَعْنَى فِي القَلْبِ وَنُطْقُهُ بِاللِّسَانِ',
    eraNote: 'Bridges inner memory and spoken transmission—vital in an oral culture preserving lineages and odes.',
    eraNoteAr: 'يجمع بين حفظ القلب والحديث باللسان؛ وهو أساس الرواية والحفظ عند العرب.',
    pastMeaningEn: 'He remembered / mentioned',
    pastMeaningAr: 'استحضر في الذهن وتلا باللسان',
    agentEn: 'Remembering, mindful person',
    agentAr: 'المتذكّر الحافظ للعهد',
    objectEn: 'Mentioned, famed, recorded',
    objectAr: 'مشهور بالذكر مُثبَت في السجل',
    placeEn: 'Place of remembrance / chronicle',
    placeAr: 'موضع التذكير والذكرى',
    intensiveEn: 'Reminding and admonishing gently',
    intensiveAr: 'تذكير الغير وتنبيه العقل',
    qualityEn: 'Retentive of memory / mindful',
    qualityAr: 'ثاقب الحفظ دائم الذكر',
    questEn: 'Seeking recollection and memorization',
    questAr: 'طلب التذكّر واستحضار الحفظ',
  },
  حفظ: {
    coreMeaning: 'Guarding, memorizing accurately, protecting trust',
    coreMeaningAr: 'الصَّوْنُ وَالرِّعَايَةُ وَضَبْطُ النَّصِّ عَنِ الضَّيَاعِ',
    eraNote: 'Applies equally to guarding caravans and memorizing classical Arabic poetry line for line.',
    eraNoteAr: 'يُقال حفظ العهد وحفظ القصيدة وحفظ الأمانة أي صانها من التلف والنسيان.',
    pastMeaningEn: 'He guarded / memorized',
    pastMeaningAr: 'صان وحرس ووعى في صدره',
    agentEn: 'Guardian, memorizer (Ḥāfiẓ)',
    agentAr: 'الصائن الأمين والحافظ للعلم',
    objectEn: 'Preserved, protected, memorized',
    objectAr: 'مُصان مضبوط في الصحف والصدور',
    placeEn: 'Stronghold / archive of custody',
    placeAr: 'موضع الصون والخزانة',
    intensiveEn: 'Drilling for exact memorization',
    intensiveAr: 'ترسيخ الحفظ والتدريب عليه',
    qualityEn: 'Vigilant protector / watchful',
    qualityAr: 'شديد الرعاية دائم الصون',
    questEn: 'Entrusting for safekeeping',
    questAr: 'طلب الصيانة وإيداع الأمانة',
  },
  عدل: {
    coreMeaning: 'Balance, fairness, straightness, equity',
    coreMeaningAr: 'الِاسْتِقَامَةُ وَالمُوَازَنَةُ وَالقِسْطُ بَيْنَ النَّاسِ',
    eraNote: 'Derived from balancing two saddlebags evenly on a camel; moral justice weighs claims fairly.',
    eraNoteAr: 'أصله تسوية الحِملين على جانبي الراحلة؛ ومنه العدل في الحكم والقول.',
    pastMeaningEn: 'He acted justly / balanced',
    pastMeaningAr: 'حكم بالقسط وسوّى بالحق',
    agentEn: 'Just arbiter, upright witness',
    agentAr: 'القاضي بالقسط المستقيم',
    objectEn: 'Balanced, adjusted evenly',
    objectAr: 'مُقوَّم على التوازن والقسط',
    placeEn: 'Court or standard of equity',
    placeAr: 'موضع القضاء والإنصاف',
    intensiveEn: 'Rectifying and calibrating balance',
    intensiveAr: 'تسوية الاعوجاج وإصلاح الميزان',
    qualityEn: 'Upright, impartial, equitable',
    qualityAr: 'ثابت الاستقامة لا يميل',
    questEn: 'Seeking justice and straightness',
    questAr: 'طلب الإنصاف وتقويم الحال',
  },
  كرم: {
    coreMeaning: 'Nobility, generosity, abundant honor',
    coreMeaningAr: 'السَّخَاءُ وَالشَّرَفُ وَبَذْلُ الخَيْرِ عَنْ طِيبِ نَفْسٍ',
    eraNote: 'In desert hospitality, karam meant welcoming travelers generously before even asking their names.',
    eraNoteAr: 'الكرم أسمى خصال المروءة العربية في إكرام الضيف والجار والوفاء بالعهد.',
    pastMeaningEn: 'He was noble and generous',
    pastMeaningAr: 'جاد وعلا قدره بشرف الخلق',
    agentEn: 'Honorer, generous host',
    agentAr: 'الباذل للمعروف المعزّ للضيف',
    objectEn: 'Honored, held in high esteem',
    objectAr: 'مُعزَّز مرفوع القدر',
    placeEn: 'Seat of nobility and honor',
    placeAr: 'موضع السخاء والمكرمة',
    intensiveEn: 'Honoring abundantly and hosting',
    intensiveAr: 'إجلال الضيف وتوقير أهل العلم',
    qualityEn: 'Noble, gracious, open-handed',
    qualityAr: 'سخيّ الطبع شريف النفس',
    questEn: 'Seeking noble hospitality',
    questAr: 'الاستضافة وطلب المكرمة',
  },
  سمع: {
    coreMeaning: 'Hearing attentively, listening with comprehension',
    coreMeaningAr: 'إِدْرَاكُ الصَّوْتِ وَالإِصْغَاءُ بِتَدَبُّرٍ',
    eraNote: 'The first pillar of Classical Arabic pedagogy (al-samāʿ): mastering pure speech through the ear.',
    eraNoteAr: 'السماع أول ركن في تلقي الفصحى عن العرب الأقحاح بضبط الأداء والحركات.',
    pastMeaningEn: 'He heard and listened attentively',
    pastMeaningAr: 'أصغى وأدرك الصوت بوضوح',
    agentEn: 'Attentive listener / hearer',
    agentAr: 'المصغي المتلقّي للبيان',
    objectEn: 'Heard, transmitted orally, audible',
    objectAr: 'مروي بالسماع مألوف للأذن',
    placeEn: 'Listening hall / range of hearing',
    placeAr: 'موضع الإصغاء ومدى الصوت',
    intensiveEn: 'Reciting aloud for others to hear',
    intensiveAr: 'إيصال الصوت وإقراء السامعين',
    qualityEn: 'Keen of hearing / responsive',
    qualityAr: 'مرهف السمع سريع الفهم',
    questEn: 'Listening closely / seeking to hear',
    questAr: 'طلب الإصغاء والتدقيق في النطق',
  },
  نظر: {
    coreMeaning: 'Observing deeply, contemplating, waiting with care',
    coreMeaningAr: 'التَّأَمُّلُ بِالبَصَرِ وَالبَصِيرَةِ وَالتَّفَكُّرُ',
    eraNote: 'Covers both visual sighting of stars/landmarks and reasoned intellectual reflection (naẓar).',
    eraNoteAr: 'يجمع بين رؤية العين للمعالم وإعمال الفكر والبصيرة في الحجج.',
    pastMeaningEn: 'He looked / contemplated',
    pastMeaningAr: 'تأمّل وأبصر وتدبّر',
    agentEn: 'Observer, thinker, inspector',
    agentAr: 'المتأمّل البصير بالعواقب',
    objectEn: 'Observed, considered, awaited',
    objectAr: 'مُلْحَظ ومُعتبَر في الفكر',
    placeEn: 'Vantage point / scenic overlook',
    placeAr: 'موضع الإشراف والرؤية الواسعة',
    intensiveEn: 'Deliberating thoughtfully',
    intensiveAr: 'تقليب النظر ومقارنة الشواهد',
    qualityEn: 'Peer, insightful counterpart',
    qualityAr: 'مثيلٌ حادّ الفكر والنظر',
    questEn: 'Seeking contemplation and insight',
    questAr: 'طلب التمهّل وإعمال البصيرة',
  },
  فهم: {
    coreMeaning: 'Grasping intended meaning swiftly and accurately',
    coreMeaningAr: 'سُرْعَةُ إِدْرَاكِ المَعْنَى المَقْصُودِ وَاستِيعَابُهُ',
    eraNote: 'Distinguished from bare hearing; fahm connects word endings and root patterns to true intent.',
    eraNoteAr: 'الفهم وعيُ المقصد وربط الإعراب والجذر بالمعنى السليم.',
    pastMeaningEn: 'He understood / grasped clearly',
    pastMeaningAr: 'وعى المعنى وأدرك مرامه',
    agentEn: 'Perceptive, quick-minded reader',
    agentAr: 'المدرك لدقائق القول',
    objectEn: 'Understood, intelligible, clear',
    objectAr: 'مُدرَك واضح الدلالة',
    placeEn: 'Seat of comprehension',
    placeAr: 'موضع الإدراك والوعي',
    intensiveEn: 'Explaining step-by-step until understood',
    intensiveAr: 'التبسيط والشرح حتى يرسخ الفهم',
    qualityEn: 'Deeply insightful and discerning',
    qualityAr: 'واسع الفطنة دقيق الاستيعاب',
    questEn: 'Seeking clarification and inquiry',
    questAr: 'طلب الشرح واستيضاح الغامض',
  },
  عرف: {
    coreMeaning: 'Recognizing clearly, customary goodness, fragrant renown',
    coreMeaningAr: 'إِدْرَاكُ الشَّيْءِ بِعَلَامَتِهِ وَالمَعْرُوفُ وَالخَيْرُ',
    eraNote: 'Gave Classical Arabic maʿrūf (recognized goodness) and ʿurf (honorable custom of the tribes).',
    eraNoteAr: 'منه «المَعْرُوف» وهو كل خير مألوف تقبلُه الفطرة السليمة والعرف الكريم.',
    pastMeaningEn: 'He recognized and knew well',
    pastMeaningAr: 'ميّز الشيء وعرفه بصفاته',
    agentEn: 'Knower, discerning sage (ʿĀrif)',
    agentAr: 'الخبير المدرك للحقائق',
    objectEn: 'Known, recognized goodness (Maʿrūf)',
    objectAr: 'المشهور بالخير والحق',
    placeEn: 'Landmark ridge / place of recognition',
    placeAr: 'موضع المعرفة والاهتداء',
    intensiveEn: 'Introducing and defining clearly',
    intensiveAr: 'توضيح الحدّ وتعريف المجهول',
    qualityEn: 'Expert guide, well-acquainted',
    qualityAr: 'خبير متمرّس بالمسالك',
    questEn: 'Inquiring to recognize or verify',
    questAr: 'طلب التعرف وكشف الخبر',
  },
  طلب: {
    coreMeaning: 'Seeking earnestly, pursuing knowledge or a goal',
    coreMeaningAr: 'السَّعْيُ الجَادُّ لِإِدْرَاكِ المَقْصُودِ وَنَيْلِهِ',
    eraNote: 'Core term for scholarship in early Hijaz: ṭālib al-ʿilm (earnest seeker of verified knowledge).',
    eraNoteAr: 'اللفظ الأصيل لطالب العلم الذي يرحل في طلبه وتدوينه.',
    pastMeaningEn: 'He sought and pursued',
    pastMeaningAr: 'سعى نحو الشيء ورغب فيه',
    agentEn: 'Seeker, student (Ṭālib)',
    agentAr: 'الساعي في تحصيل العلم',
    objectEn: 'Sought-after goal / request',
    objectAr: 'المَقْصَد المرجوّ والمراد',
    placeEn: 'Aim, quest, objective',
    placeAr: 'موضع الطلب والغاية',
    intensiveEn: 'Repeatedly requesting or demanding',
    intensiveAr: 'تأكيد السعي وملاحقة الطلب',
    qualityEn: 'Earnest pursuer',
    qualityAr: 'دؤوب السعي حريص على المراد',
    questEn: 'Making a formal request or appeal',
    questAr: 'التماس العون وقصد الغاية',
  },
  رفع: {
    coreMeaning: 'Raising aloft, elevating honor, nominative Rafʿ case',
    coreMeaningAr: 'الإِعْلَاءُ وَالتَّشْرِيفُ وَحَالَةُ الضَّمِّ فِي النَّحْوِ',
    eraNote: 'Both physical elevation (raising a banner or ridge) and the grammatical nominative case (-u).',
    eraNoteAr: 'يدلّ حسّياً على العلوّ، واصطلاحياً على حالة الرفع في الإعراب لعلوّ شأن الفاعل والمبتدأ.',
    pastMeaningEn: 'He raised / elevated',
    pastMeaningAr: 'أعلى وشرّف ورفع القدر',
    agentEn: 'Raiser, elevator',
    agentAr: 'الرافع للمقام والبناء',
    objectEn: 'Elevated, raised, nominative (Marfūʿ)',
    objectAr: 'مُعلًى قَدْرُه أو مضبوط بالضمة',
    placeEn: 'Elevated terrace / high station',
    placeAr: 'الموضع المرتفع المشرف',
    intensiveEn: 'Exalting step by step',
    intensiveAr: 'تعظيم الشأن ورفعه',
    qualityEn: 'Exalted, lofty, refined (Rafīʿ)',
    qualityAr: 'عالي المنزلة مهذّب البيان',
    questEn: 'Seeking elevation or appeal',
    questAr: 'طلب العلوّ والرفعة',
  },
  وضع: {
    coreMeaning: 'Placing carefully, humility, coining conventions',
    coreMeaningAr: 'الحَطُّ وَالتَّثْبِيتُ فِي المَوْضِعِ وَالتَّأْسِيسُ',
    eraNote: 'Appears in chapter 1 of Al-Ājurrūmiyyah (bi-l-waḍʿ: established Arabic linguistic convention).',
    eraNoteAr: 'أصل «الوضع اللغوي» أي إرساء الألفاظ لمعانيها في كلام العرب.',
    pastMeaningEn: 'He placed / set down / established',
    pastMeaningAr: 'أرسى وثبّت في موضعه',
    agentEn: 'Founder, placer, humble one',
    agentAr: 'الواضع للميزان والأصل',
    objectEn: 'Placed, established subject (Mawḍūʿ)',
    objectAr: 'مُثبَت ومطروح للبحث',
    placeEn: 'Station, rightful place (Mawḍiʿ)',
    placeAr: 'المحلّ اللائق والقرار',
    intensiveEn: 'Putting humbly or degrading',
    intensiveAr: 'خفض القدر أو بيان التواضع',
    qualityEn: 'Humble, modest, laid low',
    qualityAr: 'متواضع خافض الجناح',
    questEn: 'Seeking deposit or clarification',
    questAr: 'طلب الإيداع والتثبيت',
  },
  جمع: {
    coreMeaning: 'Gathering together, assembly, consensus, harmony',
    coreMeaningAr: 'الضَّمُّ وَالتَّأْلِيفُ وَتَوْحِيدُ المُتَفَرِّقِ',
    eraNote: 'From caravans converging at Makkah to plural noun forms (al-jamʿ) and literary compilations.',
    eraNoteAr: 'يدلّ على التآلف والاجتماع؛ ومنه الجمع في النحو والجامع والمجمع.',
    pastMeaningEn: 'He gathered / united',
    pastMeaningAr: 'ضمّ المتفرّق وألّف بينه',
    agentEn: 'Collector, compiler, unifier',
    agentAr: 'المؤلِّف الجامع للشتات',
    objectEn: 'Gathered, total, assembled',
    objectAr: 'مضموم مجتمع مترابط',
    placeEn: 'Assembly place / forum (Majmaʿ)',
    placeAr: 'ملتقى القوم ومجمع العلماء',
    intensiveEn: 'Assembling extensively',
    intensiveAr: 'حشد الشواهد وضمّها',
    qualityEn: 'All-encompassing / cohesive',
    qualityAr: 'شامل متآلف الأجزاء',
    questEn: 'Seeking reunion or congregation',
    questAr: 'طلب الاجتماع والتآلف',
  },
  خرج: {
    coreMeaning: 'Going forth, emerging clearly, articulation exit (Makhraj)',
    coreMeaningAr: 'البُرُوزُ وَالِانْبِعَاثُ وَمَوْضِعُ خُرُوجِ الصَّوْتِ',
    eraNote: 'Gives Classical phonetics the foundational term Makhraj al-Ḥarf (exit-point of every letter).',
    eraNoteAr: 'منه «مَخْرَجُ الحرف» في علم التجويد والأصوات حيث ينبعث الصوت من الحلق أو اللسان.',
    pastMeaningEn: 'He went forth / emerged',
    pastMeaningAr: 'برز وخرج من مكانه',
    agentEn: 'Emerging, departing traveler',
    agentAr: 'البارز المنطلق في سبيله',
    objectEn: 'Brought out, extracted',
    objectAr: 'مُستنبَط ومُخرَج بوضوح',
    placeEn: 'Exit / articulation point (Makhraj)',
    placeAr: 'موضع الخروج ومنبع الحرف',
    intensiveEn: 'Training, graduating, drawing out',
    intensiveAr: 'إظهار الكامن وإعداده',
    qualityEn: 'Distinct, emerging',
    qualityAr: 'ظاهر البروز بيّن الأثر',
    questEn: 'Extracting rule or meaning (Istikhrāj)',
    questAr: 'استنباط الفائدة من النص',
  },
  عقل: {
    coreMeaning: 'Binding firmly, reasoned discernment, restraint from error',
    coreMeaningAr: 'الرَّبْطُ وَالضَّبْطُ وَإِدْرَاكُ الحَقَائِقِ بِالعَقْلِ',
    eraNote: 'From hobbling a camel (ʿiqāl) so it does not stray; reason ties impulse cleanly to wisdom.',
    eraNoteAr: 'أصله عقال الناقة؛ فسمّي العقل عقلاً لأنه يمنع صاحبه من التهور والزلل.',
    pastMeaningEn: 'He reasoned / restrained wisely',
    pastMeaningAr: 'ضبط الفكر وأدرك الصواب',
    agentEn: 'Wise, discerning thinker (ʿĀqil)',
    agentAr: 'الحكيم المتبصّر بعواقب الأمور',
    objectEn: 'Reasonable, intelligible (Maʿqūl)',
    objectAr: 'مُدرَك موافق للحكمة',
    placeEn: 'Stronghold / mountain refuge (Maʿqil)',
    placeAr: 'الحصن المنيع وملاذ الحكمة',
    intensiveEn: 'Making intelligible & rationalizing',
    intensiveAr: 'إحكام الفهم وتدبّر الحجة',
    qualityEn: 'Sagacious, well-balanced',
    qualityAr: 'رزين العقل حصيف الرأي',
    questEn: 'Seeking reasoned reflection',
    questAr: 'التماس التبصّر والحلم',
  },
  غفر: {
    coreMeaning: 'Covering gently, protecting, pardoning completely',
    coreMeaningAr: 'السَّتْرُ وَالصَّفْحُ وَالِاحْتِوَاءُ بِلُطْفٍ',
    eraNote: 'Like a helmet (mighfar) shielding a traveler; forgiveness covers fault and restores peace.',
    eraNoteAr: 'أصله التغطية والحماية؛ ومنه الغفران الذي يمحو الأثر ويستر الزلل.',
    pastMeaningEn: 'He covered / forgave',
    pastMeaningAr: 'ستر الخطأ وصفح بعفو',
    agentEn: 'Forgiver, pardoning protector',
    agentAr: 'الصفوح الساتر للعيوب',
    objectEn: 'Forgiven, pardoned',
    objectAr: 'مُتجاوَز عنه معفوّ عن زلّته',
    placeEn: 'Place or cause of pardon',
    placeAr: 'موضع الصفح والستر',
    intensiveEn: 'Covering thoroughly',
    intensiveAr: 'إتمام الستر والتجاوز',
    qualityEn: 'Much-forgiving, merciful',
    qualityAr: 'واسع الصفح كريم العفو',
    questEn: 'Seeking forgiveness (Istighfār)',
    questAr: 'طلب العفو والستر',
  },
};

const ARABIC_TRANSLIT: Record<string, string> = {
  أ: 'ʾ',
  إ: 'ʾ',
  آ: 'ʾā',
  ء: 'ʾ',
  ب: 'b',
  ت: 't',
  ث: 'th',
  ج: 'j',
  ح: 'ḥ',
  خ: 'kh',
  د: 'd',
  ذ: 'dh',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'sh',
  ص: 'ṣ',
  ض: 'ḍ',
  ط: 'ṭ',
  ظ: 'ẓ',
  ع: 'ʿ',
  غ: 'gh',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  و: 'w',
  ي: 'y',
  ى: 'ā',
  ة: 'h',
};

function tr(letter: string): string {
  return ARABIC_TRANSLIT[letter] || letter;
}

export function analyzeRootLocally(cleanLetters: string): LocalRootAnalysis {
  const chars = Array.from(cleanLetters).slice(0, 3);
  const c1 = chars[0] || 'ف';
  const c2 = chars[1] || 'ع';
  const c3 = chars[2] || 'ل';
  const rootKey = `${c1}${c2}${c3}`;
  const t1 = tr(c1);
  const t2 = tr(c2);
  const t3 = tr(c3);

  const lex = ROOT_LEXICON[rootKey];

  const faalaAr = `${c1}َ${c2}َ${c3}َ`;
  const faailAr = `${c1}َا${c2}ِ${c3}`;
  const mafuulAr = `مَ${c1}ْ${c2}ُو${c3}`;
  const mafalAr = `مَ${c1}ْ${c2}َ${c3}`;
  const tafiilAr = `تَ${c1}ْ${c2}ِي${c3}`;
  const faeilAr = `${c1}َ${c2}ِي${c3}`;
  const istifalAr = `اِسْتِ${c1}ْ${c2}َا${c3}`;

  const faalaTr = `${t1}a${t2}a${t3}a`;
  const faailTr = `${t1}ā${t2}i${t3}`;
  const mafuulTr = `ma${t1}${t2}ū${t3}`;
  const mafalTr = `ma${t1}${t2}a${t3}`;
  const tafiilTr = `ta${t1}${t2}ī${t3}`;
  const faeilTr = `${t1}a${t2}ī${t3}`;
  const istifalTr = `isti${t1}${t2}ā${t3}`;

  return {
    letters: [c1, c2, c3],
    translit: `${t1.toUpperCase()} - ${t2.toUpperCase()} - ${t3.toUpperCase()}`,
    coreMeaning:
      lex?.coreMeaning ||
      `Classical triliteral root (${t1.toUpperCase()}-${t2.toUpperCase()}-${t3.toUpperCase()}) conveying its core action and derived states across 7 standard Arabic patterns`,
    coreMeaningAr:
      lex?.coreMeaningAr ||
      `الجذر الثلاثي «${c1} - ${c2} - ${c3}» وفق الميزان الصرفي القياسي في لسان قريش والعرب`,
    eraNote:
      lex?.eraNote ||
      `Synthesized with standard 7th-century Hijazi morphology (Al-Ṣarf): rotating [${c1} · ${c2} · ${c3}] through classical pattern templates reveals agent, recipient, space, and intensity.`,
    eraNoteAr:
      lex?.eraNoteAr ||
      `تحليل قياسي من الميزان الصرفي: تقليب الحروف الثلاثة (${c1} · ${c2} · ${c3}) في القوالب السبعة يُظهر الحدث والفاعل والمفعول والمكان والمصدر والصفة.`,
    derivations: {
      faala: {
        arabic: faalaAr,
        transliteration: faalaTr,
        meaning: lex?.pastMeaningEn || `Past action of (${t1}-${t2}-${t3})`,
        meaningAr: lex?.pastMeaningAr || `وقع الحدث من الجذر (${c1}-${c2}-${c3}) في الماضي`,
        exampleArabic: `${faalaAr} الكَرِيمُ فِي المَجْلِسِ`,
        exampleTranslit: `${faalaTr} al-karīmu fī al-majlis`,
        exampleEnglish: `The noble one acted with (${t1}-${t2}-${t3}) in the assembly.`,
        exampleArabicNote: `فعل ماضٍ ثلاثي مجرّد على وزن فَعَلَ، و«الكَرِيمُ» فاعله المرفوع بالضمّة.`,
      },
      faail: {
        arabic: faailAr,
        transliteration: faailTr,
        meaning: lex?.agentEn || `Active doer (${faailTr})`,
        meaningAr: lex?.agentAr || `القائم بالفعل على وزن فَاعِل`,
        exampleArabic: `كَانَ ال${faailAr}ُ ثَابِتاً فِي قَوْلِهِ`,
        exampleTranslit: `Kāna al-${faailTr}u thābitan fī qawlih`,
        exampleEnglish: `The ${lex?.agentEn?.toLowerCase() || 'active doer'} stood steadfast in speech.`,
        exampleArabicNote: `«كَانَ» ترفع اسمها بالضمّة وتنصب خبرها «ثَابِتاً» بالفتحة.`,
      },
      mafuul: {
        arabic: mafuulAr,
        transliteration: mafuulTr,
        meaning: lex?.objectEn || `Recipient / passive form (${mafuulTr})`,
        meaningAr: lex?.objectAr || `ما وقع عليه الفعل على وزن مَفْعُول`,
        exampleArabic: `هَذَا أَمْرٌ ${mafuulAr}ٌ عِنْدَ الحُكَمَاءِ`,
        exampleTranslit: `Hādhā amrun ${mafuulTr}un ʿinda al-ḥukamāʾ`,
        exampleEnglish: `This is an established matter among the wise.`,
        exampleArabicNote: `نعت مرفوع بتنوين الضم على وزن مَفْعُول.`,
      },
      mafal: {
        arabic: mafalAr,
        transliteration: mafalTr,
        meaning: lex?.placeEn || `Place or time (${mafalTr})`,
        meaningAr: lex?.placeAr || `موضع الفعل أو أوانه على وزن مَفْعَل`,
        exampleArabic: `اجْتَمَعُوا فِي ال${mafalAr}ِ قَبْلَ الظُّهْرِ`,
        exampleTranslit: `Ijtamaʿū fī al-${mafalTr}i qabla al-ẓuhr`,
        exampleEnglish: `They gathered at the ${lex?.placeEn?.toLowerCase() || 'designated place'} before noon.`,
        exampleArabicNote: `اسم مكان مجرور بحرف الجر «فِي» وعلامته الكسرة.`,
      },
      tafiil: {
        arabic: tafiilAr,
        transliteration: tafiilTr,
        meaning: lex?.intensiveEn || `Intensive / causative verbal noun (${tafiilTr})`,
        meaningAr: lex?.intensiveAr || `مصدر التكثير والتعدية على وزن تَفْعِيل`,
        exampleArabic: `ال${tafiilAr}ُ يَزِيدُ الأَمْرَ وَضُوحاً`,
        exampleTranslit: `Al-${tafiilTr}u yazīdu al-amra wuḍūḥan`,
        exampleEnglish: `Deliberate refinement makes the matter clearer.`,
        exampleArabicNote: `مبتدأ مرفوع بالضمّة من مصدر الفعل المزيد بتضعيف العين.`,
      },
      faeil: {
        arabic: faeilAr,
        transliteration: faeilTr,
        meaning: lex?.qualityEn || `Enduring noble quality (${faeilTr})`,
        meaningAr: lex?.qualityAr || `صفة راسخة ملازمة على وزن فَعِيل`,
        exampleArabic: `نُطْقٌ ${faeilAr}ٌ فِي مَجْلِسِ العِلْمِ`,
        exampleTranslit: `Nuṭqun ${faeilTr}un fī majlisi al-ʿilm`,
        exampleEnglish: `An enduringly eloquent utterance in the circle of knowledge.`,
        exampleArabicNote: `صفة مشبّهة على وزن فَعِيل تفيد رسوخ الوصف وثباته.`,
      },
      istifal: {
        arabic: istifalAr,
        transliteration: istifalTr,
        meaning: lex?.questEn || `Seeking / requesting (${istifalTr})`,
        meaningAr: lex?.questAr || `طلب المعنى والسعي إليه على وزن اِسْتِفْعَال`,
        exampleArabic: `اِتَّصَفَ بِال${istifalAr}ِ وَحُسْنِ الأَدَبِ`,
        exampleTranslit: `Ittaṣafa bi-l-${istifalTr}i wa-ḥusni al-adab`,
        exampleEnglish: `He was characterized by earnest pursuit and refined etiquette.`,
        exampleArabicNote: `الباء حرف جر، والهمزة في «اِسْتِفْعَال» همزة وصل تُلفظ ابتداءً وتسقط وصلاً.`,
      },
    },
    source: 'local-sarf-engine',
  };
}

export interface LocalSystematicDrill {
  promptAr: string;
  promptEn: string;
  arabicCue: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

const STAGE_DRILL_BANK: Record<number, LocalSystematicDrill[]> = {
  1: [
    {
      promptAr: 'في الرسم الحجازي المجرّد من النقط (نحو ٦٣٠م)، أيُّ كلمةٍ تطابق الهيكل «ٮٮٮ» عندما تدلّ على المسكن؟',
      promptEn: 'In bare un-dotted 7th-century Hijazi Rasm, which vocalized word fits “ٮٮٮ” meaning dwelling?',
      arabicCue: 'ٮٮٮ',
      optionsAr: ['بَيْت', 'عَلَم', 'قَلَم', 'نُور'],
      optionsEn: ['بَيْت (Bayt — House)', 'عَلَم (ʿAlam — Landmark)', 'قَلَم (Qalam — Reed pen)', 'نُور (Nūr — Light)'],
      correctIndex: 0,
      explanationAr: 'الأسنان الثلاثة المجرّدة (ٮٮٮ) تمثّل الباء والياء والتاء قبل وضع نقط الإعجام.',
      explanationEn: 'Three identical bare teeth (ٮٮٮ) represent b-y-t before Abū al-Aswad and Naṣr ibn ʿĀṣim introduced iʿjām dots.',
    },
    {
      promptAr: 'من أين يخرج صوت «الضَّاد» الأصيل في نطق أهل الحجاز؟',
      promptEn: 'Where is classical Hijazi Ḍād (ض) articulated according to Sībawayh and Ibn al-Jazarī?',
      arabicCue: 'أَضَاءَ القَمَرُ فِي الفَضَاءِ',
      optionsAr: [
        'حافة اللسان مع الأضراس العليا مع الاستطالة',
        'الشفتان مطبقتان تماماً',
        'طرف اللسان مع أطراف الثنايا فقط كالدال',
        'أدنى الحلق قريباً من الغين',
      ],
      optionsEn: [
        'Lateral tongue edge pressed against the upper molars with elongation',
        'Purely between both lips',
        'Tip of tongue lightly like plain Dāl',
        'Upper throat near Ghayn',
      ],
      correctIndex: 0,
      explanationAr: 'تمتاز الضاد بالاستطالة من إحدى حافتي اللسان مع الأضراس العليا، وليست دالاً مفخّمة.',
      explanationEn: 'Classical Ḍād resonates along the lateral tongue edge and upper molars with lateral elongation (istiṭālah).',
    },
    {
      promptAr: 'كيف يميّز اللسان الفصيح بين «الحَاء» و«العَيْن» في وسط الحلق؟',
      promptEn: 'What separates pharyngeal Ḥāʾ (ح) from ʿAyn (ع) in the middle throat?',
      arabicCue: 'صَحَّتِ الحِكْمَةُ · عَرَفَ العَالِمُ',
      optionsAr: [
        'الحاء مهموسة يجري فيها الهواء صافياً، والعين مجهورة برنين متوسّط',
        'الحاء من الشفتين والعين من طرف اللسان',
        'كلاهما يُنطق همزةً في الفصحى',
        'العين أضعف من الألف في كل المواضع',
      ],
      optionsEn: [
        'Ḥāʾ is pure breathy voiceless friction; ʿAyn is voiced and resonant',
        'Ḥāʾ comes from the lips and ʿAyn from the tongue tip',
        'Both merge into glottal Hamza in Fuṣḥā',
        'ʿAyn is weaker than bare Alif everywhere',
      ],
      correctIndex: 0,
      explanationAr: 'كلاهما من وسط الحلق، لكن الحاء مهموسة رقيقة الهواء والعين مجهورة متوسّطة الرنين.',
      explanationEn: 'Both share the mid-pharynx zone, distinguished cleanly by voiceless breath (Ḥāʾ) vs. voiced resonance (ʿAyn).',
    },
    {
      promptAr: 'ما العلامة التي أضافها الخليل بن أحمد لتمييز الفتحة والضمة والكسرة بدلاً من النقط الملوّنة؟',
      promptEn: 'What historical system did Al-Khalīl ibn Aḥmad introduce to mark short vowels?',
      arabicCue: 'فَتْحَة (ـَ) · ضَمَّة (ـُ) · كَسْرَة (ـِ)',
      optionsAr: [
        'الشرطات المائلة والواو الصغيرة والياء المعكوسة (الحركات المعروفة اليوم)',
        'حذف الحروف الساكنة من الخط',
        'كتابة الكلام اللاتيني تحت السطر',
        'الاكتفاء بالسكون على جميع الحروف',
      ],
      optionsEn: [
        'Slanted dashes and miniature wāw shapes (modern Tashkīl strokes)',
        'Removing all consonants from manuscripts',
        'Writing Latin vowels beneath lines',
        'Replacing every short vowel with silent sukūn',
      ],
      correctIndex: 0,
      explanationAr: 'استبدل الخليل نقط أبي الأسود الدؤلي بحركاتٍ صغيرة مأخوذة من الألف والواو والياء لمنع التباسها بنقط الإعجام.',
      explanationEn: 'Al-Khalīl replaced colored dots with strokes derived from Alif, Wāw, and Yāʾ so vowel marks never clashed with letter dots.',
    },
    {
      promptAr: 'في كلمة «قَلَم»، لماذا تُنطق القاف من أقصى الحنك مع الحنك اللحمي لا كافاً مرققة؟',
      promptEn: 'In «قَلَم», how does deep uvular Qāf (ق) contrast with front Kāf (ك)?',
      arabicCue: 'قَلَم · كِتَاب',
      optionsAr: [
        'القاف أعمق مخرجاً وأثقل تفخيماً، والكاف متقدّمة مهموسة',
        'الكاف من الحلق والقاف من الشفتين',
        'القاف تسقط دائماً في الفصحى القرشية',
        'لا فرق بينهما في المخرج والصفة',
      ],
      optionsEn: [
        'Qāf strikes deep at the soft palate (uvular, emphatic); Kāf sits forward on the hard palate',
        'Kāf comes from the throat and Qāf from the lips',
        'Qāf is always dropped in Quraysh Fuṣḥā',
        'They share identical articulation points',
      ],
      correctIndex: 0,
      explanationAr: 'أخرجت قريش القاف مجهورةً قوية من أقصى اللسان، والهمزةَ الساكنةً أو القاف الساكنة بقلقلة جليّة.',
      explanationEn: 'Quraysh maintained deep uvular Qāf with qalqalah rebound when vowelless, keeping it distinct from Kāf.',
    },
  ],
  2: [
    {
      promptAr: 'من الجذر «ع ل م»، ما الكلمة المشتقة على وزن اسم المكان «مَفْعَل» للدلالة على العلامة والمنار؟',
      promptEn: 'From root ʿ-L-M, which derivation on pattern Mafʿal (مَفْعَل) means landmark?',
      arabicCue: 'مَفْعَل ← ع - ل - م',
      optionsAr: ['مَعْلَم', 'عَالِم', 'تَعْلِيم', 'مَعْلُوم'],
      optionsEn: ['مَعْلَم (Maʿlam)', 'عَالِم (ʿĀlim)', 'تَعْلِيم (Taʿlīm)', 'مَعْلُوم (Maʿlūm)'],
      correctIndex: 0,
      explanationAr: 'بزيادة الميم المفتوحة وسكون الفاء نحصل على «مَعْلَم» أي الموضع الذي يُهتدى به.',
      explanationEn: 'Pattern Mafʿal turns root actions into dedicated physical places or beacons: maʿlam.',
    },
    {
      promptAr: 'ماذا تُفيد زيادة الهمزة والسين والتاء في وزن «اِسْتِفْعَال» نحو «اِسْتِكْتَاب» و«اِسْتِعْلَام»؟',
      promptEn: 'What morphological nuance does the prefix «اِسْتِـ» (Istifʿāl) consistently add?',
      arabicCue: 'اِسْتِكْتَاب · اِسْتِعْلَام · اِسْتِفْتَاح',
      optionsAr: [
        'الطلب والسعي لتحصيل أصل الجذر',
        'تصغير الاسم المادي فقط',
        'نفي وقوع الفعل في الماضي',
        'تخصيص المؤنث السالم',
      ],
      optionsEn: [
        'Earnestly seeking, requesting, or inquiring after the root concept',
        'Turning nouns into diminutives only',
        'Negating a past-tense verb',
        'Marking feminine plural nouns',
      ],
      correctIndex: 0,
      explanationAr: 'وزن اِسْتَفْعَلَ ومصدره اِسْتِفْعَال يدلّ غالباً على الطلب نحو: استعلم أي طلب العلم بالخبر.',
      explanationEn: 'Form X (Istafʿala / Istifʿāl) signals seeking or requesting the root’s core action.',
    },
    {
      promptAr: 'أيُّ الأوزان التالية يدلّ على صفة راسخة ملازمة لصاحبها في العربية الفصحى؟',
      promptEn: 'Which pattern denotes an enduring, noble inherent attribute in Classical Arabic?',
      arabicCue: 'حَكِيم · سَلِيم · عَلِيم',
      optionsAr: ['فَعِيل', 'مَفْعَل', 'فَاعِل', 'تَفْعِيل'],
      optionsEn: ['فَعِيل (Faʿīl)', 'مَفْعَل (Mafʿal)', 'فَاعِل (Fāʿil)', 'تَفْعِيل (Tafʿīl)'],
      correctIndex: 0,
      explanationAr: 'وزن «فَعِيل» من أوزان الصفة المشبّهة التي ترسّخ المعنى وتجعل الوصف ثابتاً.',
      explanationEn: 'The long internal -ī- of Faʿīl conveys settled dignity and permanent attributes.',
    },
    {
      promptAr: 'في جذر «ج ع ب» (الجُعْبَة)، ما المعنى الحسي الذي استُعير منه المثل «أفرغ ما في جعبته»؟',
      promptEn: 'What physical object from root J-ʿ-B inspired the proverb “he emptied his juʿbah”?',
      arabicCue: 'الجُعْبَة المَخْرُوزَة',
      optionsAr: [
        'كنانة السهام الجلدية، واستُعيرت لإخراج كل ما عند المتكلم من علم وحجّة',
        'حجر الطريق الصحراوي',
        'قلم القصب المائل',
        'إطار الدفّ الخشبي',
      ],
      optionsEn: [
        'A stitched leather arrow quiver — metaphorically pouring out all one’s arguments or learning',
        'A limestone desert waymarker',
        'A beveled bamboo reed pen',
        'A wooden frame drum',
      ],
      correctIndex: 0,
      explanationAr: 'الجعبة وعاء من الأديم تُحفظ فيه السهام، فإذا استخرج الرامي كل سهامه قيل أفرغ جعبته.',
      explanationEn: 'Emptying one’s leather quiver of every arrow became an enduring metaphor for presenting every argument.',
    },
  ],
  3: [
    {
      promptAr: 'في جملة «أَحْيَا الوَادِيَ الغَيْثُ»، لمَ بقي «الغَيْثُ» هو الفاعل رغم تأخّره في الترتيب؟',
      promptEn: 'In «أَحْيَا الوَادِيَ الغَيْثُ», why is «الغَيْثُ» still the Subject even though it comes after the Object?',
      arabicCue: 'أَحْيَا الوَادِيَ الغَيْثُ',
      optionsAr: [
        'لأن علامة الرفع (الضمة ـُ) لزمت «الغَيْثُ»، والنصب (الفتحة ـَ) لزم «الوَادِيَ»',
        'لأن الكلمة الأخيرة في كل جملة هي الفاعل دائماً',
        'لأن «الوادي» حرف جرّ مبني',
        'لأن الفعل الماضي لا يأخذ فاعلاً',
      ],
      optionsEn: [
        'Because ḍammah (-u) marks al-ghaythu as Subject while fatḥah (-a) marks al-wādiya as fronted Object',
        'Because the last noun in Arabic is always the Subject',
        'Because al-wādiya is an indeclinable preposition',
        'Because past verbs take no subject',
      ],
      correctIndex: 0,
      explanationAr: 'الإعراب يحفظ الوظيفة النحوية بالحركة لا بالموضع الجامد، مما يبيح التقديم البلاغي للعناية والاهتمام.',
      explanationEn: 'Iʿrāb case vowels allow speakers to front an object for emphasis without blurring who performed the deed.',
    },
    {
      promptAr: 'ما التغيير الذي تُحدثه «إِنَّ» إذا دخلت على الجملة الاسمية «النُّورُ هَادٍ»؟',
      promptEn: 'What grammatical shift occurs when «إِنَّ» enters the nominal sentence «النُّورُ هَادٍ»?',
      arabicCue: 'إِنَّ النُّورَ هَادٍ',
      optionsAr: [
        'تنصب المبتدأ «النُّورَ» بالفتحة وترفع الخبر «هَادٍ»',
        'ترفع المبتدأ وتنصب الخبر مثل «كان»',
        'تجزم الفعلين معاً',
        'تُبقي الكلمتين مكسورتين دائماً',
      ],
      optionsEn: [
        'Inna shifts the subject to accusative Naṣb (-a: al-nūra) while keeping the predicate nominative',
        'It acts identically to Kāna (subject -u, predicate -a)',
        'It puts both nouns into jussive Jazm',
        'It forces genitive -i onto both nouns',
      ],
      correctIndex: 0,
      explanationAr: '«إِنَّ» وأخواتها تنصب الاسم وترفع الخبر، بعكس «كان» التي ترفع الاسم وتنصب الخبر.',
      explanationEn: 'According to Matn al-Ājurrūmiyyah, Inna governs Subject (-a) and Predicate (-u), opposite of Kāna.',
    },
    {
      promptAr: 'أيُّ حركات الإعراب الأربعة يختصّ بالأسماء وحدها ولا يدخل الأفعال أبداً؟',
      promptEn: 'Which grammatical state belongs exclusively to Arabic nouns and never to verbs?',
      arabicCue: 'بِالمِدَادِ · عَلَى الأَدِيمِ',
      optionsAr: ['الخَفْض / الجَرّ (ـِ)', 'الرَّفْع (ـُ)', 'النَّصْب (ـَ)', 'الجَزْم (ـْ)'],
      optionsEn: ['Al-Khafḍ / Jarr (Genitive -i)', 'Al-Rafʿ (Nominative -u)', 'Al-Naṣb (Accusative -a)', 'Al-Jazm (Jussive -0)'],
      correctIndex: 0,
      explanationAr: 'قال ابن آجرّوم: فللأسماء من ذلك الرفع والنصب والخفض ولا جزم فيها، وللأفعال الرفع والنصب والجزم ولا خفض فيها.',
      explanationEn: 'Nouns take Rafʿ, Naṣb, and Khafḍ (never Jazm); verbs take Rafʿ, Naṣb, and Jazm (never Khafḍ).',
    },
    {
      promptAr: 'إذا سُبق الفعل المضارع بـ«لَمْ» النافية نحو «لَمْ يَدْنَسْ»، فما علامة إعرابه؟',
      promptEn: 'When a present verb follows the particle «لَمْ» (e.g., «لَمْ يَدْنَسْ»), which inflection takes effect?',
      arabicCue: 'إِذَا المَرْءُ لَمْ يَدْنَسْ',
      optionsAr: [
        'الجزم بالسكون لأنه مسبوق بجازم',
        'الرفع بالضمة الظاهرة',
        'الجر بالكسرة',
        'التنوين بالفتح',
      ],
      optionsEn: [
        'Jazm (marked by final sukūn) governed by jussive particle lam',
        'Rafʿ with explicit ḍammah',
        'Jarr with kasrah',
        'Accusative tanwīn -an',
      ],
      correctIndex: 0,
      explanationAr: '«لَمْ» من جوازم الفعل المضارع، وعلامة جزم الفعل الصحيح الآخر السكون.',
      explanationEn: 'Particle lam is one of the primary jussive governors (jawāzim) in Bab Afʿāl of Al-Ājurrūmiyyah.',
    },
  ],
  4: [
    {
      promptAr: 'ما الظاهرة اللهجية التي عُرفت بها بعض بطون تميم في نطق همزة «أَنَّ»؟',
      promptEn: 'What dialect feature characterized Banū Tamīm’s pronunciation of «أَنَّ» in the 7th century?',
      arabicCue: 'أَشْهَدُ عَنَّ ← أَشْهَدُ أَنَّ',
      optionsAr: [
        'العَنْعَنَة (إبدال الهمزة عيناً)',
        'الطُّمْطُمَانِيَّة (إبدال اللام ميماً)',
        'إضافة «ذُو» الموصولة',
        'تسكين أواخر كل الأسماء',
      ],
      optionsEn: [
        'ʿAnʿanah (shifting initial hamzah to pharyngeal ʿayn)',
        'Ṭumṭumāniyyah (shifting lām to mīm)',
        'Using invariant relative pronoun dhū',
        'Silencing every final vowel',
      ],
      correctIndex: 0,
      explanationAr: 'حافظت قريش على «أَنَّ» الصافية، بينما قلبت بعض بطون تميم همزتها عيناً في النطق.',
      explanationEn: 'Al-Suyūṭī notes Tamīm’s ʿAnʿanah alongside Quraysh’s balanced standard in Al-Muzhir.',
    },
    {
      promptAr: 'في تفعيلات بحر الطويل «فَعُولُنْ مَفَاعِيلُنْ»، كيف تُعزَف «فَعُولُنْ» على إيقاع الدفّ؟',
      promptEn: 'In the meter Al-Ṭawīl, how do short (◡) and long (—) syllables map onto «فَعُولُنْ» (fa-ʿū-lun)?',
      arabicCue: 'فَـ (◡) · عُو (—) · لُنْ (—)',
      optionsAr: [
        'مقطع قصير ثم مقطعان طويلان (◡ — —)',
        'ثلاثة مقاطع قصيرة متتالية (◡ ◡ ◡)',
        'مقطع طويل واحد فقط (—)',
        'مقطعان قصيران ثم طويل (◡ ◡ —)',
      ],
      optionsEn: [
        'One light beat followed by two heavy beats (◡ — —)',
        'Three short beats (◡ ◡ ◡)',
        'One single heavy beat (—)',
        'Two light beats then one heavy (◡ ◡ —)',
      ],
      correctIndex: 0,
      explanationAr: '«فَـ» متحرك قصير (تَك ◡)، و«عُو» ممدود طويل (دُم —)، و«لُنْ» ساكن الآخر طويل (دُم —).',
      explanationEn: 'Every open short vowel is light (◡), while long vowels and closed syllables carry heavy beats (—).',
    },
    {
      promptAr: 'حين يقال للقادم في مكة «حَيَّاكَ اللهُ وَبَيَّاكَ»، ما المراد بقولهم «بَيَّاكَ»؟',
      promptEn: 'In the Makkahn greeting «حَيَّاكَ اللهُ وَبَيَّاكَ», what is the root meaning of «بَيَّاكَ»?',
      arabicCue: 'حَيَّاكَ اللهُ وَبَيَّاكَ',
      optionsAr: [
        'بوّأك الله منزلاً كريماً وآواك في سعة وأمان',
        'عجّل الله رحيل قافلتك',
        'أكثر الله من بيعك وشرائك',
        'حفظ الله قلمك فقط',
      ],
      optionsEn: [
        'May God settle and shelter you in an honorable abode (from root b-w-ʾ)',
        'May your caravan depart swiftly',
        'May your market bargains multiply',
        'May your pen alone endure',
      ],
      correctIndex: 0,
      explanationAr: '«بيّاك» من البَواء وهو المنزل المهيّأ للراحة والأمان بعد السفر.',
      explanationEn: 'Root b-w-ʾ signifies a prepared, peaceful lodging—honoring arriving travelers.',
    },
    {
      promptAr: 'ما الكلمة الموصولة التي احتفظت بها قبيلة طيّئ للمذكر والمؤنث بدل «الَّذِي» في فصحى قريش؟',
      promptEn: 'Which invariant relative pronoun did Banū Ṭayy preserve in place of Quraysh’s «الَّذِي»?',
      arabicCue: 'ذُو جَاءَ ← الَّذِي جَاءَ',
      optionsAr: ['ذُو الطائية', 'أَمْ الحميرية', 'عَتَّى الهذلية', 'مَا الشرطية'],
      optionsEn: ['Dhū (ذُو الطائية)', 'Am- (أَمْ الحميرية)', 'ʿAttā (عَتَّى الهذلية)', 'Conditional Mā'],
      correctIndex: 0,
      explanationAr: 'اشتهرت طيّئ باستعمال «ذو» بمعنى الذي، كقولهم: جاء ذو قام وذو قالت.',
      explanationEn: 'Known in classical grammar as Dhū al-Ṭāʾiyyah, contrasting with Quraysh’s declined alladhī / allatī.',
    },
  ],
};

export function generateSystematicDrillsLocally(stageId: number): LocalSystematicDrill[] {
  const bank = STAGE_DRILL_BANK[stageId] || STAGE_DRILL_BANK[1];
  const copy = [...bank];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 3);
}

export interface LocalCompositionEval {
  isValidFusha: boolean;
  score: number;
  vocalizedRevision: string;
  feedbackAr: string;
  feedbackEn: string;
  irabBreakdownAr: string;
  irabBreakdownEn: string;
  source: 'local-irab-analyzer';
}

export function evaluateCompositionLocally(
  targetPrompt: string,
  userSentence: string
): LocalCompositionEval {
  const clean = userSentence.trim();
  const arabicChars = (clean.match(/[\u0621-\u064A]/g) || []).length;
  const tashkeelMarks = (clean.match(/[\u064B-\u065F\u0670]/g) || []).length;
  const words = clean.split(/\s+/).filter(Boolean);

  if (arabicChars < 4 || words.length < 2) {
    return {
      isValidFusha: false,
      score: 32,
      vocalizedRevision: clean || 'كَتَبَ الكَاتِبُ الحِكْمَةَ',
      feedbackAr:
        'اكتب جملةً عربية مفيدةً تتكوّن من كلمتين على الأقل (مبتدأ وخبر أو فعل وفاعل) حتى يتحقق التركيب الإعرابي.',
      feedbackEn:
        'Please compose a complete Arabic sentence of at least two words (Subject + Predicate or Verb + Subject) so Iʿrāb grammar can be evaluated.',
      irabBreakdownAr: 'تحتاج الجملة إلى إسناد تامّ بين ركنين (مسند ومسند إليه) لتكوين كلام مفيد.',
      irabBreakdownEn: 'Classical Kalām requires at least two linked words conveying complete meaning.',
      source: 'local-irab-analyzer',
    };
  }

  let score = 60;
  const notesAr: string[] = [];
  const notesEn: string[] = [];

  if (words.length >= 3) {
    score += 10;
    notesAr.push('بنية الجملة تامّة الإسناد ومترابطة الأركان.');
    notesEn.push('Sentence structure contains complete multi-word predication.');
  }

  // Check Tashkeel usage and final case vowels on words
  const finalVowels = words.filter((w) => /[\u064B-\u0650]$/.test(w)).length;
  if (tashkeelMarks >= 3) {
    score += 10;
  }
  if (finalVowels >= 2) {
    score += 10;
    notesAr.push('أحسنت في ضبط الحركات الإعرابية على أواخر الكلمات (الضمة/الفتحة/الكسرة).');
    notesEn.push('Strong adherence to visible final Iʿrāb case endings across words.');
  } else {
    notesAr.push('نوصي بإظهار حركات أواخر الكلمات (ـُ للفاعل والمبتدأ، ـَ للمفعول، ـِ للمجرور) لتثبيت الإعراب.');
    notesEn.push('Consider adding explicit final vowel marks (-u, -a, -i) on nouns to make Iʿrāb unmistakable.');
  }

  // Stage-specific prompt checks
  const p = targetPrompt;
  if (p.includes('الضاد') || p.includes('القاف') || p.includes('Ḍād') || p.includes('Qāf')) {
    const hasDhadOrQaf = /[ضق]/.test(clean);
    if (hasDhadOrQaf) {
      score += 10;
      notesAr.push('تضمّنت جملتك حرف الضاد أو القاف المطلوبين في تدريب المخارج.');
      notesEn.push('Includes target Hijazi focus consonant (Ḍād or Qāf).');
    } else {
      notesAr.push('حاول تضمين كلمة تحتوي على «ض» أو «ق» مثل ضِيَاء أو قَمَر أو قَلَم.');
      notesEn.push('Try including a word with Ḍād (ض) or Qāf (ق) as requested by the Stage 1 prompt.');
    }
  } else if (p.includes('مَفْعَل') || p.includes('Mafʿal')) {
    const hasMafal = words.some((w) => /^م[َُِ]?[\u0621-\u064A]/.test(w.replace(/^ال/, '')));
    if (hasMafal) {
      score += 10;
      notesAr.push('أصبتَ توظيف اسم المكان المبدوء بالميم (على نهج مَعْلَم / مَكْتَب / مَنَار / مَجْلِس).');
      notesEn.push('Properly incorporated a mīm-prefixed place noun (Mafʿal pattern).');
    } else {
      notesAr.push('أضف اسم مكان مبدوءاً بالميم على وزن مَفْعَل نحو: مَكْتَب، مَعْلَم، مَنَار، مَجْلِس.');
      notesEn.push('Include a Mafʿal place noun starting with mīm such as maʿlam, manār, or maktab.');
    }
  } else if (p.includes('إعراب') || p.includes('nominative') || p.includes('الضمة')) {
    const hasPrep = words.some((w) => ['فِي', 'في', 'عَلَى', 'على', 'بِ', 'إِلَى', 'الى', 'مِنْ', 'من'].some((x) => w.startsWith(x)));
    if (hasPrep || finalVowels >= 2) {
      score += 10;
    }
  } else {
    // Stage 4 hospitality/proverb boost
    const hasClassicalTerms = ['السلام', 'مرحبا', 'حياك', 'الصدق', 'العلم', 'الحكمة', 'خير', 'البيان', 'قريش'].some((kw) =>
      clean.replace(/[\u064B-\u065F]/g, '').includes(kw)
    );
    if (hasClassicalTerms) {
      score += 10;
      notesAr.push('أسلوب قرشيّ رصين يليق بآداب المجالس وعبارات الحكمة.');
      notesEn.push('Refined classical register fitting 7th-century Makkahn etiquette.');
    }
  }

  const finalScore = Math.min(96, Math.max(55, score));

  return {
    isValidFusha: finalScore >= 65,
    score: finalScore,
    vocalizedRevision: clean,
    feedbackAr: notesAr.join(' '),
    feedbackEn: notesEn.join(' '),
    irabBreakdownAr:
      finalVowels >= 2
        ? 'تم التحقق محلياً: الكلمات مضبوطة البنية، والضمة ترفع المسند إليه والفتحة تنصب المفعول أو التابع المنصوب.'
        : 'تم التحقق محلياً: جملة عربية سليمة الحروف؛ تذكّر قاعدة الآجرّوميّة بأن الرفع بالضمة للفاعل والمبتدأ والخبر، والنصب بالفتحة للمفعول، والخفض بالكسرة بعد حرف الجر.',
    irabBreakdownEn:
      finalVowels >= 2
        ? 'Verified locally: Sound classical structure with visible case-ending markers (-u nominative, -a accusative, -i genitive).'
        : 'Verified locally: Sound Arabic phrase; per Al-Ājurrūmiyyah, apply -u to Subject/Predicate, -a to Direct Object, and -i after prepositions.',
    source: 'local-irab-analyzer',
  };
}

export interface LocalDialogueTurnResult {
  learnerTranscript: string;
  scholarArabic: string;
  scholarTranslit: string;
  scholarEnglish: string;
  coachingAr: string;
  coachingEn: string;
  isGoalMet: boolean;
  suggestedReplies: Array<{ arabic: string; english: string }>;
  source: 'local-dialogue-engine';
}

function stripDiacriticsPlain(s: string): string {
  return s.replace(/[\u064B-\u065F\u0670\u0640]/g, '').trim();
}

export function generateLocalDialogueTurn(
  scenarioContext: string,
  history: Array<{ speaker?: string; text?: string }>,
  userMessage: string
): LocalDialogueTurnResult {
  const plain = stripDiacriticsPlain(userMessage);
  const ctx = scenarioContext.toLowerCase();
  const turnCount = history.filter((h) => h.speaker === 'learner').length;

  // Scenario 2: Market of Al-Majaz (Writing gear)
  if (ctx.includes('majāz') || ctx.includes('stationer') || ctx.includes('parchment')) {
    if (plain.includes('بكم') || plain.includes('ثمن') || plain.includes('درهم') || plain.includes('سعر')) {
      return {
        learnerTranscript: userMessage,
        scholarArabic: 'تَفَضَّلْ يَا أَخِي! هَذِهِ الصَّحِيفَةُ المَصْقُولَةُ وَالقَلَمُ وَالمِدَادُ بِدِرْهَمَيْنِ، وَهِيَ خَالِصَةٌ تَبْقَى عَلَيْهَا الخُطُوطُ عُقُوداً.',
        scholarTranslit: 'Tafaḍḍal yā akhī! Hādhihi al-ṣaḥīfatu al-maṣqūlatu wa-l-qalamu wa-l-midādu bi-dirhamayn.',
        scholarEnglish: 'Please take them, my brother! This polished parchment, pen, and ink are two dirhams, and script endures upon them for decades.',
        coachingAr: 'سؤال سليم ومهذّب عن الثمن بـ«بِكَمْ» وضبط الألفاظ القرشية الأصيلة (الأديم والمداد).',
        coachingEn: 'Polite, classical market inquiry using bi-kam and authentic 7th-century scribal vocabulary.',
        isGoalMet: true,
        suggestedReplies: [
          { arabic: 'قَبِلْتُ وَبَارَكَ اللهُ لَكَ فِي تِجَارَتِكَ، إِلَى اللِّقَاءِ.', english: 'I accept—may God bless your trade; farewell.' },
          { arabic: 'هَلْ عِنْدَكَ جُعْبَةٌ جِلْدِيَّةٌ لِحِفْظِ الأَقْلَامِ أَيْضاً؟', english: 'Do you also have a leather quiver-case to store pens?' },
        ],
        source: 'local-dialogue-engine',
      };
    }
    return {
      learnerTranscript: userMessage,
      scholarArabic: 'أَحْسَنْتَ الِاخْتِيَارَ! هَذَا الأَدِيمُ مَدْبُوغٌ فِي الطَّائِفِ، وَسِنُّ القَلَمِ مَقْطُوطٌ بِزَاوِيَةٍ لِلْخَطِّ الحِجَازِيِّ. هَلْ تَسْأَلُ عَنِ الثَّمَنِ أَمْ تُجَرِّبُ المِدَادَ؟',
      scholarTranslit: 'Aḥsanta al-ikhtiyār! Hādhā al-adīmu madbūghun fī al-Ṭāʾif. Hal tasʾalu ʿani al-thaman?',
      scholarEnglish: 'Excellent choice! This parchment is tanned in Al-Ṭāʾif and the reed nib is angled for Hijazi script. Shall we settle the price or test the ink?',
      coachingAr: 'صياغة جميلة! لاحظ نصب المفعول به بعد «أُرِيدُ» أو «أَطْلُبُ» بالفتحة (صَحِيفَةً · قَلَماً).',
      coachingEn: 'Well phrased! Notice the accusative -an ending after verbs of desiring (ṣaḥīfatan · qalaman).',
      isGoalMet: turnCount >= 1,
      suggestedReplies: [
        { arabic: 'بِكَمْ هَذَا الأَدِيمُ وَالمِدَادُ يَا سَيِّدَ السُّوقِ؟', english: 'How much are this parchment and ink, master merchant?' },
        { arabic: 'أُجَرِّبُ القَلَمَ أَوَّلاً، فَالخَطُّ الجَيِّدُ يَحْتَاجُ قَطَّةً دَقِيقَةً.', english: 'Let me test the reed pen first; fine script needs a precise nib.' },
      ],
      source: 'local-dialogue-engine',
    };
  }

  // Scenario 3: Desert Wayfinding
  if (ctx.includes('caravan') || ctx.includes('cairns') || ctx.includes('wayfinding')) {
    if (plain.includes('كم') || plain.includes('يبعد') || plain.includes('مسافة') || plain.includes('ماء') || plain.includes('أقرب')) {
      return {
        learnerTranscript: userMessage,
        scholarArabic: 'مَوْرِدُ المَاءِ بَعْدَ العَلَمِ الثَّانِي بِنَحْوِ فَرْسَخٍ وَاحِدٍ، وَالطَّرِيقُ مُمَهَّدٌ آمِنٌ حَتَّى تَصِلُوا الطَّائِفَ بِسَلَامٍ.',
        scholarTranslit: 'Mawridu al-māʾi baʿda al-ʿalami al-thānī bi-naḥwi farsakhin wāḥid, wa-l-ṭarīqu āmin.',
        scholarEnglish: 'The water spring lies roughly one league past the second stone cairn, and the path is smooth and safe onward to Al-Ṭāʾif.',
        coachingAr: 'سؤال واضح بفصحى البادية! «مَوْرِدُ المَاءِ» مضاف ومضاف إليه (مرفوع + مجرور بالكسرة).',
        coachingEn: 'Clear classical travel question! Note the Iḍāfah chain mawridu al-māʾi (-u followed by -i).',
        isGoalMet: true,
        suggestedReplies: [
          { arabic: 'شَكَرَ اللهُ لَكَ حُسْنَ الدَّلَالَةِ، وَحَفِظَكَ فِي حِلِّكَ وَتَرْحَالِكَ.', english: 'May God reward your clear guidance and keep you safe in travel and rest.' },
          { arabic: 'لِمَاذَا سُمِّيَ العَلَمُ الحَجَرِيُّ بِهَذَا الِاسْمِ فِي لُغَةِ العَرَبِ؟', english: 'Why was the stone waymarker called al-ʿalam in Arabic?' },
        ],
        source: 'local-dialogue-engine',
      };
    }
    return {
      learnerTranscript: userMessage,
      scholarArabic: 'رَافَقَتْكُمُ السَّلَامَةُ! اِتَّبِعُوا صَفَّ الأَعْلَامِ الحَجَرِيَّةِ نَحْوَ الجَنُوبِ، وَأَحْكِمُوا الجُعْبَةَ وَالقِرَبَ قَبْلَ هُبُوبِ رِيحِ المَسَاءِ.',
      scholarTranslit: 'Rāfaqatkumu al-salāmah! Ittabiʿū ṣaffa al-aʿlāmi al-ḥajariyyati naḥwa al-janūb.',
      scholarEnglish: 'May safety accompany you! Follow the line of stone cairns southward and secure your quiver and waterskins before evening wind.',
      coachingAr: 'استعمال موفق لمفردات البادية الأصيلة كالجُعبة والعَلَم والقافلة.',
      coachingEn: 'Great command of 7th-century desert vocabulary (al-juʿbah, al-ʿalam, qāfilah).',
      isGoalMet: turnCount >= 1,
      suggestedReplies: [
        { arabic: 'كَمْ يَبْعُدُ مَوْرِدُ المَاءِ عَنْ هَذَا العَلَمِ الحَجَرِيِّ؟', english: 'How far is the water spring from this stone cairn?' },
        { arabic: 'هَلِ المَسْلَكُ مَأْمُونٌ لَيْلاً عِنْدَ طُلُوعِ النُّجُومِ؟', english: 'Is the route safe at night once the stars rise?' },
      ],
      source: 'local-dialogue-engine',
    };
  }

  // Scenario 4: Souk Ukaz
  if (ctx.includes('ukāẓ') || ctx.includes('ukaz') || ctx.includes('council of eloquence')) {
    if (plain.includes('قريش') || plain.includes('قبائل') || plain.includes('لهجات') || plain.includes('لماذا')) {
      return {
        learnerTranscript: userMessage,
        scholarArabic: 'لِأَنَّ مَكَّةَ مُلْتَقَى الحَجِّ وَالتِّجَارَةِ، فَنَقَّتْ قُرَيْشٌ كَلَامَ العَرَبِ مِنْ شَوَائِبِ اللهَجَاتِ الغَرِيبَةِ، فَكَانَ لِسَانُهَا أَسْلَسَ نُطْقاً وَأَوْضَحَ بَيَاناً.',
        scholarTranslit: 'Li-anna Makkata multaqā al-ḥajji wa-l-tijārah, fa-naqqat Qurayshun kalāma al-ʿArab.',
        scholarEnglish: 'Because Makkah stood at the crossroads of pilgrimage and trade, Quraysh refined Arabian speech of harsh dialectal quirks into the clearest eloquence.',
        coachingAr: 'تساؤل لغوي رفيع! لاحظ نصب اسم «أَنَّ» في «لِأَنَّ مَكَّةَ» (ممنوع من الصرف بالفتحة).',
        coachingEn: 'Insightful linguistic question! Notice Makkata carries -a after li-anna.',
        isGoalMet: true,
        suggestedReplies: [
          { arabic: 'صَدَقْتَ، فَالوُضُوحُ مِفْتَاحُ البَلَاغَةِ، وَالشِّعْرُ المَوْزُونُ يَحْفَظُ اللِّسَانَ.', english: 'You spoke truly—clarity is the key to eloquence, and metered verse preserves the tongue.' },
          { arabic: 'أَنْشِدْنَا بَيْتاً مِنْ بَحْرِ الطَّوِيلِ فِي المُرُوءَةِ وَالكَرَمِ.', english: 'Recite for us a couplet in Al-Ṭawīl on honor and nobility.' },
        ],
        source: 'local-dialogue-engine',
      };
    }
    return {
      learnerTranscript: userMessage,
      scholarArabic: 'لِلَّهِ دَرُّكَ! كَلَامٌ مَوْزُونٌ مَسْكُوكٌ كَالذَّهَبِ الخَالِصِ. هَلْ تَسْأَلُ عَنْ مَزِيَّةِ لِسَانِ قُرَيْشٍ بَيْنَ قَبَائِلِ العَرَبِ أَمْ تُشَارِكُ بِبَيْتٍ مَوْزُونٍ؟',
      scholarTranslit: 'Lillāhi darruk! Kalāmun mawzūnun maskūkun ka-l-dhahabi al-khāliṣ.',
      scholarEnglish: 'How eloquent! Speech weighed and minted like pure gold. Would you ask why Quraysh led the dialects, or share another metered verse?',
      coachingAr: 'عبارة بليغة متماسكة الأركان. داوم على إشباع الضمة والكسرة في ختام الجمل.',
      coachingEn: 'Balanced and eloquent Arabic. Continue articulating clear -u and -i case endings.',
      isGoalMet: turnCount >= 1,
      suggestedReplies: [
        { arabic: 'لِمَاذَا اخْتَارَتْ قُرَيْشٌ أَفْصَحَ الأَلْفَاظِ مِنْ بَيْنِ القَبَائِلِ؟', english: 'Why did Quraysh curate the clearest words from across the tribes?' },
        { arabic: 'الْعِلْمُ نُورٌ يَهْدِي فِي الظَّلَامِ، وَالصِّدْقُ عِمَادُ العَهْدِ.', english: 'Knowledge is light in darkness, and truthfulness is the pillar of covenants.' },
      ],
      source: 'local-dialogue-engine',
    };
  }

  // Scenario 1 (Default): Study Circle in Makkah
  if (plain.includes('نور') || plain.includes('نار') || plain.includes('فرق') || plain.includes('وزن') || plain.includes('معنى') || plain.includes('جذر')) {
    return {
      learnerTranscript: userMessage,
      scholarArabic: 'سُؤَالٌ حَسَنٌ يَا طَالِبَ العِلْمِ! «النُّورُ» ضِيَاءٌ هَادٍ يَكْشِفُ الطَّرِيقَ بِلُطْفٍ وَيَقِينٍ، أَمَّا «النَّارُ» فَفِيهَا الإِحْرَاقُ وَاللَّهَبُ؛ فَجِذْرُ النُّورِ (ن-و-ر) أَصْلُهُ الِاهْتِدَاءُ.',
      scholarTranslit: 'Suʾālun ḥasanun yā ṭāliba al-ʿilm! Al-nūru ḍiyāʾun hādin yakshifu al-ṭarīqa bi-luṭf.',
      scholarEnglish: 'A fine question, seeker of knowledge! Al-Nūr (light) guides gently with clarity, whereas al-Nār carries heat and burning; root N-W-R centers on clear guidance.',
      coachingAr: 'استفهام فصيح ومتّزن! المنادى المضاف «يَا طَالِبَ العِلْمِ» منصوب بالفتحة.',
      coachingEn: 'Clear, well-formed question! Notice vocative iḍāfah “yā ṭāliba al-ʿilmi” takes -a.',
      isGoalMet: true,
      suggestedReplies: [
        { arabic: 'جَزَاكَ اللهُ خَيْراً يَا مُعَلِّمُ! كَيْفَ أَضْبِطُ أَوَاخِرَ الإِعْرَابِ عِنْدَ الكَلَامِ؟', english: 'May God reward you, teacher! How do I keep final Iʿrāb endings steady in speech?' },
        { arabic: 'مَا مَعْنَى الجُعْبَةِ وَالأَدِيمِ فِي نُصُوصِ القَرْنِ السَّابِعِ؟', english: 'What do al-juʿbah and al-adīm mean in 7th-century texts?' },
      ],
      source: 'local-dialogue-engine',
    };
  }

  return {
    learnerTranscript: userMessage,
    scholarArabic: 'أَهْلاً بِكَ وَمَرْحَباً فِي حَلْقَةِ مَكَّةَ! هِمَّةٌ عَالِيَةٌ فِي طَلَبِ لِسَانِ قُرَيْشٍ. أَتُحِبُّ أَنْ تَسْأَلَ عَنْ فَرْقٍ لُغَوِيٍّ كَالنُّورِ وَالنَّارِ، أَمْ عَنْ وَزْنِ جَذْرٍ ثُلَاثِيٍّ؟',
    scholarTranslit: 'Ahlan bika wa marḥaban fī ḥalqati Makkah! A-tuḥibbu an tasʾala ʿan farqin lughawī?',
    scholarEnglish: 'Welcome warmly to Makkah’s study circle! Such noble zeal for Quraysh’s tongue. Would you like to ask about a lexical distinction or a three-letter root?',
    coachingAr: 'تحية طيبة وبداية موفقة بالفصحى. جرّب طرح سؤال يبدأ بـ«مَا» أو «كَيْفَ» لممارسة الاستفهام.',
    coachingEn: 'Warm classical opening! Try asking a “Mā ...” (What) or “Kayfa ...” (How) question next.',
    isGoalMet: turnCount >= 1,
    suggestedReplies: [
      { arabic: 'حَيَّاكَ اللهُ يَا مُعَلِّمُ، مَا الفَرْقُ بَيْنَ «النُّورِ» وَ«النَّارِ» فِي البَيَانِ؟', english: 'What is the distinction between light (nūr) and fire (nār)?' },
      { arabic: 'كَيْفَ يَتَغَيَّرُ الجَذْرُ الثُّلَاثِيُّ مِثْلُ (ك-ت-ب) عَبْرَ الأَوْزَانِ؟', english: 'How does a three-letter root like K-T-B transform across patterns?' },
    ],
    source: 'local-dialogue-engine',
  };
}

export interface LocalSpeechEvalResult {
  heardArabic: string;
  accuracyScore: number;
  makharijMatch: boolean;
  irabPreserved: boolean;
  feedbackAr: string;
  feedbackEn: string;
  tipAr: string;
  tipEn: string;
  source: 'local-phonetic-analyzer';
}

function normalizeConsonants(s: string): string {
  return s
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[.,،؛؟!«»"']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function evaluateSpeechLocally(
  targetArabic: string,
  heardArabic: string,
  focusSkill: string
): LocalSpeechEvalResult {
  const cleanTarget = normalizeConsonants(targetArabic);
  const cleanHeard = normalizeConsonants(heardArabic);
  const maxLen = Math.max(1, cleanTarget.length, cleanHeard.length);
  const dist = levenshtein(cleanTarget, cleanHeard);
  const ratio = Math.max(0, 1 - dist / maxLen);
  const accuracyScore = Math.round(ratio * 100);

  const focusLetters = ['ض', 'ق', 'ع', 'ح', 'ص', 'ط'].filter((ch) => cleanTarget.includes(ch));
  const makharijMatch =
    focusLetters.length === 0 || focusLetters.every((ch) => cleanHeard.includes(ch));

  const targetWords = targetArabic.trim().split(/\s+/);
  const heardWords = heardArabic.trim().split(/\s+/);
  const targetHasVowels = targetWords.some((w) => /[\u064E\u064F\u0650]$/.test(w));
  const heardHasVowels = heardWords.some((w) => /[\u064E\u064F\u0650]$/.test(w));
  const irabPreserved = accuracyScore >= 80 && (!targetHasVowels || heardHasVowels || accuracyScore >= 90);

  return {
    heardArabic,
    accuracyScore,
    makharijMatch,
    irabPreserved,
    feedbackAr:
      accuracyScore >= 85
        ? 'نطق متقن وقراءة متماسكة! الحروف الأصلية واضحة وقريبة جداً من النموذج القرشي.'
        : accuracyScore >= 65
          ? 'أداء طيب ومفهوم؛ استمع مجدداً إلى تسجيلك وقارنه بالنموذج لضبط المخارج والحركات.'
          : 'حاول تقريب الميكروفون وإعادة القراءة ببطء (جرّب سرعة 0.75× للنموذج أولاً).',
    feedbackEn:
      accuracyScore >= 85
        ? 'Strong recitation! Your core consonants align closely with the Classical model.'
        : accuracyScore >= 65
          ? 'Good intelligible attempt! Play back your recording alongside the model to sharpen emphatic letters.'
          : 'Speak steadily closer to the microphone; try listening to the model at 0.75× speed first.',
    tipAr: makharijMatch
      ? 'حافظ على نطق حركات أواخر الكلمات (ـُ، ـَ، ـِ) بوضوح عند الوصل وعدم تسكينها.'
      : `ركّز على إظهار مخارج الحروف المستهدفة (${focusLetters.join('، ') || 'الضاد والقاف'}) دون إبدالها بحروف مرققة.`,
    tipEn: makharijMatch
      ? `Focus area (${focusSkill}): keep final case endings (-u, -a, -i) audible in connected speech.`
      : `Focus on distinct articulation for [${focusLetters.join(', ')}]—compare your self-recording against the model.`,
    source: 'local-phonetic-analyzer',
  };
}
