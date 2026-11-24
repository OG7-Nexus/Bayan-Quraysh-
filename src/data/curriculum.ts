export interface RootEntry {
  id: string;
  letters: [string, string, string];
  translit: string;
  coreMeaning: string;
  coreMeaningAr: string;
  eraNote: string;
  eraNoteAr: string;
}

export interface PatternEntry {
  id: string;
  arabicName: string;
  englishName: string;
  shortNameAr: string;
  nameAr: string;
  template: string;
  grammaticalRole: string;
  grammaticalRoleAr: string;
  vowelColorNote: string;
  vowelColorNoteAr: string;
}

export interface DerivedWord {
  arabic: string;
  transliteration: string;
  meaning: string;
  meaningAr: string;
  exampleArabic: string;
  exampleTranslit: string;
  exampleEnglish: string;
  exampleArabicNote: string;
}

export const ROOTS: RootEntry[] = [
  {
    id: 'ktb',
    letters: ['ك', 'ت', 'ب'],
    translit: 'K - T - B',
    coreMeaning: 'Gathering, joining together, inscribing',
    coreMeaningAr: 'الجمع والضم والتقييد بالخط',
    eraNote:
      'In 7th-century Hijaz, kataba originally meant stitching leather waterskins or binding lines together before becoming the standard verb for writing.',
    eraNoteAr:
      'في حجاز القرن السابع، دلّ الجذر «ك ت ب» في الأصل على جمع الشيء وخرز القِرب وضم الحروف بعضها إلى بعض، ثم شاع في التدوين والكتابة.',
  },
  {
    id: 'elm',
    letters: ['ع', 'ل', 'م'],
    translit: 'ʿ - L - M',
    coreMeaning: 'Distinct sign, landmark, verified knowledge',
    coreMeaningAr: 'الأثر البيّن والمعرفة اليقينية',
    eraNote:
      'Al-ʿAlam was a stone cairn guiding travelers across unmarked Hijazi desert paths; ʿilm is knowledge that guides with certainty.',
    eraNoteAr:
      '«العَلَم» في بادية الحجاز هو ما يُنصب من حجارة في الفلوات ليهتدي به المسافر، ومنه «العِلْم» لأنه يهتدى به إلى اليقين.',
  },
  {
    id: 'slm',
    letters: ['س', 'ل', 'م'],
    translit: 'S - L - M',
    coreMeaning: 'Wholeness, soundness, safety, peace',
    coreMeaningAr: 'البراءة من العيوب والأمان والتمام',
    eraNote:
      'Core of the Makkahn greeting and covenant of safety; denotes being free from defects or hostility.',
    eraNoteAr:
      'أصل التحية المكية وعقد الأمان في القرن السابع؛ يدل على الخلوص من الآفات والعدوان وسلامة الباطن والظاهر.',
  },
  {
    id: 'qra',
    letters: ['ق', 'ر', 'أ'],
    translit: 'Q - R - ʾ',
    coreMeaning: 'Gathering, reciting aloud, proclaiming',
    coreMeaningAr: 'الجمع والضم والتلاوة جهراً',
    eraNote:
      'Used by 7th-century poets when assembling verses aloud before an audience at Souk Ukaz.',
    eraNoteAr:
      'استعمله أهل الحجاز لجمع الحروف والكلمات متتابعة عند الإلقاء الجهري والإنشاد أمام المحافل في سوق عكاظ.',
  },
  {
    id: 'hkm',
    letters: ['ح', 'ك', 'م'],
    translit: 'Ḥ - K - M',
    coreMeaning: 'Restraining from folly, wise judgment, precision',
    coreMeaningAr: 'المنع من الفساد وإتقان القضاء',
    eraNote:
      'Derived from the brass bit used to steady a steed; in Qurayshi speech, hikmah is placing each word in its exact rightful station.',
    eraNoteAr:
      'مأخوذ من إحكام الشيء ومنع الزلل؛ والحكمة في لسان قريش وضع كل لفظة ومعنى في موضعه اللائق بلا إفراط ولا تفريط.',
  },
  {
    id: 'nwr',
    letters: ['ن', 'و', 'ر'],
    translit: 'N - W - R',
    coreMeaning: 'Radiant light, illumination, clarity',
    coreMeaningAr: 'الإضاءة والكشف والوضوح',
    eraNote:
      'Contrasted with nar (fire/heat); nur in classical prose signifies guiding clarity that reveals without burning.',
    eraNoteAr:
      'فرّقت العرب بين «النُّور» و«النَّار»؛ فالنور ضياء هادٍ يكشف الحقائق برفق ووضوح دون إحراق.',
  },
  {
    id: 'fth',
    letters: ['ف', 'ت', 'ح'],
    translit: 'F - T - Ḥ',
    coreMeaning: 'Opening, unlocking, decisive clarity, victory',
    coreMeaningAr: 'إزالة الإغلاق والقضاء والبيان',
    eraNote:
      'Used for unlocking stone gates, beginning an eloquent address, or resolving a deadlock.',
    eraNoteAr:
      'يُطلق على فتح الأبواب المغلقة، وعلى استهلال الخطب البليغة، وعلى الفصل في الأمر عند تضايق الخلاف.',
  },
  {
    id: 'sdq',
    letters: ['ص', 'د', 'ق'],
    translit: 'Ṣ - D - Q',
    coreMeaning: 'Hardness, firmness, truthfulness, fidelity',
    coreMeaningAr: 'الصلابة والثبات ومطابقة الواقع',
    eraNote:
      'Originally described a spear shaft that does not bend; Quraysh prized sidq as speech aligned strictly with reality.',
    eraNoteAr:
      'الأصل فيه صلابة القعود واستقامة الرمح الذي لا ينثني؛ وبذلك سمّت قريش القول المطابق للحقيقة «صِدْقاً».',
  },
];

export const PATTERNS: PatternEntry[] = [
  {
    id: 'faala',
    arabicName: 'فَعَلَ',
    englishName: 'Past Action (Form I)',
    shortNameAr: 'الفعل الماضي',
    nameAr: 'فَعَلَ (الفعل الماضي المجرّد)',
    template: '1َ + 2َ + 3َ',
    grammaticalRole: 'Completed action in the past',
    grammaticalRoleAr: 'حدث وقع وانقضى في الزمن الماضي',
    vowelColorNote: 'Three open fathah vowels mark a direct, active root deed.',
    vowelColorNoteAr: 'ثلاث حركات خفيفة تدل على مباشرة الفعل الأصلي.',
  },
  {
    id: 'faail',
    arabicName: 'فَاعِل',
    englishName: 'Active Doer (Ism Faʿil)',
    shortNameAr: 'اسم الفاعل',
    nameAr: 'فَاعِل (اسم الفاعل)',
    template: '1َا + 2ِ + 3',
    grammaticalRole: 'The agent performing the root action',
    grammaticalRoleAr: 'من قام بالفعل أو اتّصف به',
    vowelColorNote: 'Long alif after the 1st consonant marks the active agent.',
    vowelColorNoteAr: 'إدخال ألف المد بعد فاء الكلمة يدل على القائم بالحدث.',
  },
  {
    id: 'mafuul',
    arabicName: 'مَفْعُول',
    englishName: 'Passive Object (Ism Mafʿul)',
    shortNameAr: 'اسم المفعول',
    nameAr: 'مَفْعُول (اسم المفعول)',
    template: 'مَ + 1ْ + 2ُو + 3',
    grammaticalRole: 'That upon which the root action rests',
    grammaticalRoleAr: 'ما وقع عليه أثر الفعل',
    vowelColorNote: 'Prefix ma- and long u vowel enclose the root as recipient.',
    vowelColorNoteAr: 'الميم المفتوحة في الأول والواو قبل اللام تحصران من وقع عليه الفعل.',
  },
  {
    id: 'mafal',
    arabicName: 'مَفْعَل',
    englishName: 'Place or Time (Ism Makan)',
    shortNameAr: 'اسم المكان',
    nameAr: 'مَفْعَل (اسم المكان أو الزمان)',
    template: 'مَ + 1ْ + 2َ + 3',
    grammaticalRole: 'Dedicated place or occasion for the root action',
    grammaticalRoleAr: 'الموضع أو الأوان الذي يجري فيه الفعل',
    vowelColorNote: 'Opening mim (ma-) transforms an action into an architectural space.',
    vowelColorNoteAr: 'تحوّل الميم المفتوحة في المطلع الحدث إلى حيّز مكاني أو زماني.',
  },
  {
    id: 'tafiil',
    arabicName: 'تَفْعِيل',
    englishName: 'Intensive / Causative (Form II)',
    shortNameAr: 'المصدر للتكثير',
    nameAr: 'تَفْعِيل (مصدر فَعَّلَ للتكثير)',
    template: 'تَ + 1ْ + 2ِي + 3',
    grammaticalRole: 'Doing extensively, teaching, or causing in another',
    grammaticalRoleAr: 'المبالغة في الفعل أو تعديته إلى الغير',
    vowelColorNote: 'Prefix ta- with internal ya intensifies the root deed.',
    vowelColorNoteAr: 'التاء المفتوحة والياء الساكنة تمنحان المعنى تدرّجاً وتقوية.',
  },
  {
    id: 'faeil',
    arabicName: 'فَعِيل',
    englishName: 'Enduring Attribute (Sifah)',
    shortNameAr: 'الصفة المشبهة',
    nameAr: 'فَعِيل (الصفة الثابتة)',
    template: '1َ + 2ِي + 3',
    grammaticalRole: 'Permanent, noble quality inherent to the subject',
    grammaticalRoleAr: 'صفة راسخة ملازمة لصاحبها',
    vowelColorNote: 'Medial long ya creates rhythmic gravitas common in Qurayshi praise.',
    vowelColorNoteAr: 'مد الياء في الوسط يرسّخ الثبات والوقار في الوصف.',
  },
  {
    id: 'istifal',
    arabicName: 'اِسْتِفْعَال',
    englishName: 'Seeking / Requesting (Form X)',
    shortNameAr: 'مصدر الطلب',
    nameAr: 'اِسْتِفْعَال (للطلب والتحوّل)',
    template: 'اِسْتِ + 1ْ + 2َا + 3',
    grammaticalRole: 'Actively seeking, requesting, or deeming the root',
    grammaticalRoleAr: 'طلب حصول المعنى أو التحقق منه',
    vowelColorNote: 'Prefix ista- expresses earnest quest or aspiration.',
    vowelColorNoteAr: 'زيادة الألف والسين والتاء في البدء تفيد الطلب والسعي.',
  },
];

export const DERIVED_MATRIX: Record<string, Record<string, DerivedWord>> = {
  ktb: {
    faala: {
      arabic: 'كَتَبَ',
      transliteration: 'kataba',
      meaning: 'He inscribed / wrote',
      meaningAr: 'خطّ ودَوَّنَ وجمع الحروف',
      exampleArabic: 'كَتَبَ الكَاتِبُ العَهْدَ عَلَى الأَدِيمِ',
      exampleTranslit: 'Kataba al-kātibu al-ʿahda ʿalā al-adīm',
      exampleEnglish: 'The scribe inscribed the covenant upon prepared leather.',
      exampleArabicNote: 'الأَدِيم: الجلد المدبوغ الذي كانت تُدوّن عليه العهود في مكة.',
    },
    faail: {
      arabic: 'كَاتِب',
      transliteration: 'kātib',
      meaning: 'Scribe, writer, record-keeper',
      meaningAr: 'الذي يخطّ الصحف والوثائق',
      exampleArabic: 'كَانَ الكَاتِبُ أَمِينَ القَوْمِ',
      exampleTranslit: 'Kāna al-kātibu amīna al-qawm',
      exampleEnglish: 'The scribe was the trusted custodian of the tribe.',
      exampleArabicNote: 'صاحب الخط الأمين على وثائق القوم وعهودهم.',
    },
    mafuul: {
      arabic: 'مَكْتُوب',
      transliteration: 'maktūb',
      meaning: 'Inscribed, decreed, written scroll',
      meaningAr: 'مُدوَّن ومقضيّ ومثبَت في الصحيفة',
      exampleArabic: 'هَذَا عَهْدٌ مَكْتُوبٌ بِالمِدَادِ',
      exampleTranslit: 'Hādhā ʿahdun maktūbun bi-l-midād',
      exampleEnglish: 'This is a pact inscribed in ink.',
      exampleArabicNote: 'المِدَاد: الحبر الذي يُغمس فيه القلم القَصبي.',
    },
    mafal: {
      arabic: 'مَكْتَب',
      transliteration: 'maktab',
      meaning: 'Place of writing / study chamber',
      meaningAr: 'الموضع المخصص للخط وتعلّم الكتابة',
      exampleArabic: 'اجْتَمَعَ طُلَّابُ الخَطِّ فِي المَكْتَبِ',
      exampleTranslit: 'Ijtamaʿa ṭullābu al-khaṭṭi fī al-maktab',
      exampleEnglish: 'Students of calligraphy gathered in the writing chamber.',
      exampleArabicNote: 'اسم مكان على وزن مَفْعَل من الجذر ك-ت-ب.',
    },
    tafiil: {
      arabic: 'تَكْتِيب',
      transliteration: 'taktīb',
      meaning: 'Organizing into units or teaching to write',
      meaningAr: 'تنظيم الصحف أو تعليم الخط والكتابة',
      exampleArabic: 'تَكْتِيبُ الصُّحُفِ يَحْفَظُ الذِّكْرَ',
      exampleTranslit: 'Taktību al-ṣuḥufi yaḥfaẓu al-dhikr',
      exampleEnglish: 'Compiling the folios preserves remembrance.',
      exampleArabicNote: 'تعدية الجذر إلى صياغة منظّمة متقنة.',
    },
    faeil: {
      arabic: 'كَتِيب',
      transliteration: 'katīb',
      meaning: 'Closely bound / gathered unit',
      meaningAr: 'متماسك مترابط الأجزاء',
      exampleArabic: 'حَرْفٌ كَتِيبٌ مُتَمَاسِكُ البُنْيَانِ',
      exampleTranslit: 'Ḥarfun katībun mutamāsiku al-bunyān',
      exampleEnglish: 'A tightly bound script of firm structure.',
      exampleArabicNote: 'صفة تدل على الترابط والإحكام.',
    },
    istifal: {
      arabic: 'اِسْتِكْتَاب',
      transliteration: 'istiktāb',
      meaning: 'Requesting a written record or dictation',
      meaningAr: 'طلب التدوين والإملاء لتوثيق الحقوق',
      exampleArabic: 'طَلَبَ اِسْتِكْتَابَ الوَثِيقَةِ لِلأَمَانَةِ',
      exampleTranslit: 'Ṭalaba istiktāba al-wathīqati li-l-amānah',
      exampleEnglish: 'He requested the dictation of the document for trustworthiness.',
      exampleArabicNote: 'السين والتاء في المطلع تفيدان طلب الكتابة.',
    },
  },
  elm: {
    faala: {
      arabic: 'عَلِمَ',
      transliteration: 'ʿalima',
      meaning: 'He knew with certainty',
      meaningAr: 'أدرك الحقيقة إدراكاً يقينياً',
      exampleArabic: 'عَلِمَ المُسَافِرُ مَنَازِلَ النُّجُومِ',
      exampleTranslit: 'ʿAlima al-musāfiru manāzila al-nujūm',
      exampleEnglish: 'The traveler knew the stations of the stars.',
      exampleArabicNote: 'كان العرب يهتدون بمنازل النجوم في أسفار الليل.',
    },
    faail: {
      arabic: 'عَالِم',
      transliteration: 'ʿālim',
      meaning: 'Scholar, possessor of verified knowledge',
      meaningAr: 'المتبحّر في المعرفة والبصيرة',
      exampleArabic: 'العَالِمُ يَزِنُ الكَلَامَ بِالبَصِيرَةِ',
      exampleTranslit: 'Al-ʿālimu yazinu al-kalāma bi-l-baṣīrah',
      exampleEnglish: 'The scholar weighs speech with insight.',
      exampleArabicNote: 'اسم فاعل على وزن فَاعِل.',
    },
    mafuul: {
      arabic: 'مَعْلُوم',
      transliteration: 'maʿlūm',
      meaning: 'Known, established, definite',
      meaningAr: 'معروف ومحدّد لا جهالة فيه',
      exampleArabic: 'مِيقَاتُ القَافِلَةِ مَعْلُومٌ عِنْدَ الجَمِيعِ',
      exampleTranslit: 'Mīqātu al-qāfilati maʿlūmun ʿinda al-jamīʿ',
      exampleEnglish: 'The appointed time of the caravan is known to all.',
      exampleArabicNote: 'المِيقَات: الوقت المضروب للمسير.',
    },
    mafal: {
      arabic: 'مَعْلَم',
      transliteration: 'maʿlam',
      meaning: 'Landmark, desert waymarker, sign',
      meaningAr: 'الأثر الظاهر والمنار الذي يُهتدى به',
      exampleArabic: 'أَقَامُوا مَعْلَماً يَهْتَدِي بِهِ السَّارِي',
      exampleTranslit: 'Aqāmū maʿlaman yahtadī bihi al-sārī',
      exampleEnglish: 'They erected a landmark by which the night traveler is guided.',
      exampleArabicNote: 'السَّارِي: المسافر ليلاً في الصحراء.',
    },
    tafiil: {
      arabic: 'تَعْلِيم',
      transliteration: 'taʿlīm',
      meaning: 'Instruction, imparting knowledge',
      meaningAr: 'نقل المعرفة وتبصير المتعلم',
      exampleArabic: 'تَعْلِيمُ البَيَانِ رَفَعَ شَأْنَ اللِّسَانِ',
      exampleTranslit: 'Taʿlīmu al-bayāni rafaʿa shaʾna al-lisān',
      exampleEnglish: 'Teaching eloquence elevated the stature of the tongue.',
      exampleArabicNote: 'مصدر من علّم على وزن تَفْعِيل.',
    },
    faeil: {
      arabic: 'عَلِيم',
      transliteration: 'ʿalīm',
      meaning: 'Deeply erudite, All-Knowing',
      meaningAr: 'واسع العلم راسخ المعرفة',
      exampleArabic: 'هُوَ خَبِيرٌ عَلِيمٌ بِمَسَالِكِ الحِجَازِ',
      exampleTranslit: 'Huwa khabīrun ʿalīmun bi-masāliki al-Ḥijāz',
      exampleEnglish: 'He is well-acquainted and deeply knowledgeable of the paths of Hijaz.',
      exampleArabicNote: 'صيغة فَعِيل تفيد رسوخ الصفة.',
    },
    istifal: {
      arabic: 'اِسْتِعْلَام',
      transliteration: 'istiʿlām',
      meaning: 'Seeking inquiry / verifying news',
      meaningAr: 'طلب الخبر والسؤال للتثبّت',
      exampleArabic: 'بَعَثَ رِسَالَةً لِلاِسْتِعْلَامِ عَنِ الأَخْبَارِ',
      exampleTranslit: 'Baʿatha risālatan li-l-istiʿlāmi ʿani al-akhbār',
      exampleEnglish: 'He dispatched a letter to inquire after the news.',
      exampleArabicNote: 'طلب العلم بالشيء عبر الاستخبار.',
    },
  },
  slm: {
    faala: {
      arabic: 'سَلِمَ',
      transliteration: 'salima',
      meaning: 'He became safe, sound, unharmed',
      meaningAr: 'نجا وعُوفي من الأذى والعيب',
      exampleArabic: 'سَلِمَ الرَّكْبُ مِنْ عَوَاصِفِ البَيْدَاءِ',
      exampleTranslit: 'Salima al-rakbu min ʿawāṣifi al-baydāʾ',
      exampleEnglish: 'The caravan remained safe from the storms of the desert.',
      exampleArabicNote: 'البَيْدَاء: الصحراء الواسعة.',
    },
    faail: {
      arabic: 'سَالِم',
      transliteration: 'sālim',
      meaning: 'Sound, intact, safe from blemish',
      meaningAr: 'خالص من الآفات ومكتمل',
      exampleArabic: 'وَصَلَ الكِتَابُ سَالِماً بِخَتْمِهِ',
      exampleTranslit: 'Waṣala al-kitābu sāliman bi-khatmih',
      exampleEnglish: 'The letter arrived intact with its seal.',
      exampleArabicNote: 'وصف للكتاب إذا بلغ مقصده دون فضّ.',
    },
    mafuul: {
      arabic: 'مَسْلُوم',
      transliteration: 'maslūm',
      meaning: 'Delivered over in safety',
      meaningAr: 'مُودَع في أمان وسلامة',
      exampleArabic: 'بِضَاعَةٌ مَسْلُومَةٌ بِأَمَانٍ',
      exampleTranslit: 'Biḍāʿatun maslūmatun bi-amān',
      exampleEnglish: 'Goods delivered intact in security.',
      exampleArabicNote: 'مُشتق قياسي من الجذر س-ل-م.',
    },
    mafal: {
      arabic: 'مَسْلَم',
      transliteration: 'maslam',
      meaning: 'Place of peace and refuge',
      meaningAr: 'موضع الأمان والحرمة والسكينة',
      exampleArabic: 'كَانَ الحَرَمُ مَسْلَماً لِكُلِّ دَاخِلٍ',
      exampleTranslit: 'Kāna al-Ḥaramu maslaman li-kulli dākhil',
      exampleEnglish: 'The Sanctuary was a place of peace for every entrant.',
      exampleArabicNote: 'اسم مكان يدل على حرم الأمن في مكة.',
    },
    tafiil: {
      arabic: 'تَسْلِيم',
      transliteration: 'taslīm',
      meaning: 'Extending peace, greeting, entrusting',
      meaningAr: 'إلقاء تحية السلام أو تسليم الأمانة',
      exampleArabic: 'التَّسْلِيمُ بِالمَوَدَّةِ عَادَةُ الكِرَامِ',
      exampleTranslit: 'Al-taslīmu bi-l-mawaddati ʿādatu al-kirām',
      exampleEnglish: 'Greeting with peace and goodwill is the custom of the noble.',
      exampleArabicNote: 'التحيّة بالأمان أول خصال المروءة.',
    },
    faeil: {
      arabic: 'سَلِيم',
      transliteration: 'salīm',
      meaning: 'Pure, sound of heart, uncorrupted',
      meaningAr: 'نقيّ طاهر من الشوائب',
      exampleArabic: 'طَبْعٌ سَلِيمٌ وَلِسَانٌ فَصِيحٌ',
      exampleTranslit: 'Ṭabʿun salīmun wa-lisānun faṣīḥ',
      exampleEnglish: 'A sound disposition and an eloquent tongue.',
      exampleArabicNote: 'سليم الطبع من العيوب اللغوية والخلقية.',
    },
    istifal: {
      arabic: 'اِسْتِسْلَام',
      transliteration: 'istislām',
      meaning: 'Yielding peacefully, full surrender',
      meaningAr: 'الانقياد الطوعي للحق والسلم',
      exampleArabic: 'اِسْتِسْلَامٌ لِلْحَقِّ إِذَا وَضَحَ بُرْهَانُهُ',
      exampleTranslit: 'Istislāmun li-l-ḥaqqi idhā waḍaḥa burhānuh',
      exampleEnglish: 'Yielding to the truth once its proof becomes clear.',
      exampleArabicNote: 'طلب الدخول في السلم والإذعان للبرهان.',
    },
  },
  qra: {
    faala: {
      arabic: 'قَرَأَ',
      transliteration: 'qaraʾa',
      meaning: 'He recited aloud / read',
      meaningAr: 'تلا الكلمات مجتمعة بصوت جليّ',
      exampleArabic: 'قَرَأَ الرَّاوِي قَصِيدَةً فِي عُكَاظَ',
      exampleTranslit: 'Qaraʾa al-rāwī qaṣīdatan fī ʿUkāẓ',
      exampleEnglish: 'The reciter proclaimed an ode at Souk Ukaz.',
      exampleArabicNote: 'كانت القصائد تُقرأ وتُروى حفظاً وإنشاداً في عكاظ.',
    },
    faail: {
      arabic: 'قَارِئ',
      transliteration: 'qāriʾ',
      meaning: 'Reciter, reader',
      meaningAr: 'المتلو للكلام بضبط المخارج',
      exampleArabic: 'صَوْتُ القَارِئِ جَلِيُّ المَخَارِجِ',
      exampleTranslit: 'Ṣawtu al-qāriʾi jalīyu al-makhārij',
      exampleEnglish: 'The reciter’s voice has crystal-clear articulation.',
      exampleArabicNote: 'تُرسم الهمزة في آخره على ياء غير منقوطة لأنها مكسور ما قبلها.',
    },
    mafuul: {
      arabic: 'مَقْرُوء',
      transliteration: 'maqrūʾ',
      meaning: 'Read, recited, clearly legible',
      meaningAr: 'بيّن الخط يسهل تلاوته',
      exampleArabic: 'خَطٌّ مَقْرُوءٌ يَسْتَقِيمُ بِهِ اللَّفْظُ',
      exampleTranslit: 'Khaṭṭun maqrūʾun yastaqīmu bihi al-lafẓ',
      exampleEnglish: 'A legible script by which pronunciation stands straight.',
      exampleArabicNote: 'وصف للكتابة الجلية المتقنة.',
    },
    mafal: {
      arabic: 'مَقْرَأ',
      transliteration: 'maqraʾ',
      meaning: 'Gathering place for recitation',
      meaningAr: 'مجلس التلاوة والمدارسة',
      exampleArabic: 'اجْتَمَعَتِ الحَلْقَةُ فِي المَقْرَأِ قَبْلَ الفَجْرِ',
      exampleTranslit: 'Ijtamaʿati al-ḥalqatu fī al-maqraʾi qabla al-fajr',
      exampleEnglish: 'The study circle gathered at the recitation hall before dawn.',
      exampleArabicNote: 'موضع القراءة والإنشاد.',
    },
    tafiil: {
      arabic: 'تَقْرِئَة',
      transliteration: 'taqriʾah',
      meaning: 'Sending greetings or guiding recitation',
      meaningAr: 'تبليغ السلام أو إقراء المتعلم',
      exampleArabic: 'تَقْرِئَةُ السَّلَامِ مِنْ مَكَّةَ إِلَى الطَّائِفِ',
      exampleTranslit: 'Taqriʾatu al-salāmi min Makkata ilā al-Ṭāʾif',
      exampleEnglish: 'Conveying greetings of peace from Makkah to Ta’if.',
      exampleArabicNote: 'يقول العرب: أَقْرِئْهُ السَّلام، أي بلّغه إياه.',
    },
    faeil: {
      arabic: 'قَرِيء',
      transliteration: 'qarīʾ',
      meaning: 'Frequently recited / well-versed',
      meaningAr: 'متقن للقراءة مألوف الإنشاد',
      exampleArabic: 'كَلَامٌ قَرِيءٌ مَأْلُوفُ السَّمَاعِ',
      exampleTranslit: 'Kalāmun qarīʾun maʾlūfu al-samāʿ',
      exampleEnglish: 'Speech frequently recited and familiar to the ear.',
      exampleArabicNote: 'وصف من أوزان الصفة المشبهة.',
    },
    istifal: {
      arabic: 'اِسْتِقْرَاء',
      transliteration: 'istiqrāʾ',
      meaning: 'Tracing patterns / inductive study',
      meaningAr: 'تتبّع الشواهد لاستخلاص القاعدة',
      exampleArabic: 'اِسْتِقْرَاءُ لُغَةِ قُرَيْشٍ يَكْشِفُ سِرَّ البَلَاغَةِ',
      exampleTranslit: 'Istiqrāʾu lughati Qurayshin yakshifu sirra al-balāghah',
      exampleEnglish: 'Tracing the patterns of Quraysh’s language reveals the secret of eloquence.',
      exampleArabicNote: 'تتبّع أمثلة العرب في كلامهم الفصيح.',
    },
  },
  hkm: {
    faala: {
      arabic: 'حَكَمَ',
      transliteration: 'ḥakama',
      meaning: 'He judged wisely / arbitrated',
      meaningAr: 'فصل بين الخصوم بالعدل والحق',
      exampleArabic: 'حَكَمَ بَيْنَ القَبِيلَتَيْنِ بِالعَدْلِ',
      exampleTranslit: 'Ḥakama bayna al-qabīlatayni bi-l-ʿadl',
      exampleEnglish: 'He arbitrated between the two tribes with justice.',
      exampleArabicNote: 'كان التحكيم ركناً في فضّ المنازعات في الحجاز.',
    },
    faail: {
      arabic: 'حَاكِم',
      transliteration: 'ḥākim',
      meaning: 'Arbiter, decisive judge',
      meaningAr: 'القاضي الفاصل في الأمور',
      exampleArabic: 'العَقْلُ حَاكِمٌ فِي مَوَاطِنِ الشُّبْهَةِ',
      exampleTranslit: 'Al-ʿaqlu ḥākimun fī mawāṭini al-shubhah',
      exampleEnglish: 'Sound reason is an arbiter in places of doubt.',
      exampleArabicNote: 'اسم فاعل من حَكَمَ.',
    },
    mafuul: {
      arabic: 'مَحْكُوم',
      transliteration: 'maḥkūm',
      meaning: 'Well-ordered, adjudicated, precision-crafted',
      meaningAr: 'متقن البناء مضبوط القواعد',
      exampleArabic: 'بِنَاءٌ مَحْكُومُ الأَرْكَانِ',
      exampleTranslit: 'Bināʾun maḥkūmu al-arkān',
      exampleEnglish: 'An edifice whose pillars are crafted with precision.',
      exampleArabicNote: 'اسم مفعول يدل على الإتقان.',
    },
    mafal: {
      arabic: 'مَحْكَم',
      transliteration: 'maḥkam',
      meaning: 'Seat of arbitration / judgment',
      meaningAr: 'موضع الشورى وفصل القضاء',
      exampleArabic: 'دَارُ النَّدْوَةِ مَحْكَمُ أَمْرِ قُرَيْشٍ',
      exampleTranslit: 'Dāru al-Nadwati maḥkamu amri Quraysh',
      exampleEnglish: 'Dar al-Nadwah was the council seat for Quraysh’s affairs.',
      exampleArabicNote: 'كانت دار الندوة مجمع سادة قريش للمشاورة.',
    },
    tafiil: {
      arabic: 'تَحْكِيم',
      transliteration: 'taḥkīm',
      meaning: 'Appointing an arbiter / refining precision',
      meaningAr: 'تفويض حكمٍ عدلٍ أو إحكام الصنعة',
      exampleArabic: 'اتَّفَقُوا عَلَى التَّحْكِيمِ صَوْناً لِلْوِئَامِ',
      exampleTranslit: 'Ittafaqū ʿalā al-taḥkīmi ṣawnan li-l-wiʾām',
      exampleEnglish: 'They agreed upon arbitration to preserve harmony.',
      exampleArabicNote: 'تولية القاضي الفصلَ بين المتنازعين.',
    },
    faeil: {
      arabic: 'حَكِيم',
      transliteration: 'ḥakīm',
      meaning: 'Wise, full of unerring precision',
      meaningAr: 'بالغ الإصابة في القول والعمل',
      exampleArabic: 'نُطْقٌ حَكِيمٌ مُوجَزُ العِبَارَةِ',
      exampleTranslit: 'Nuṭqun ḥakīmun mūjazu al-ʿibārah',
      exampleEnglish: 'Wise speech, concise in expression.',
      exampleArabicNote: 'الحكيم من يجمع المعنى الكثير في اللفظ الوجيز.',
    },
    istifal: {
      arabic: 'اِسْتِحْكَام',
      transliteration: 'istiḥkām',
      meaning: 'Becoming firmly established & unshakeable',
      meaningAr: 'التمكّن واشتداد الوثوق والرسوخ',
      exampleArabic: 'اِسْتِحْكَامُ الرَّابِطَةِ يَدُومُ مَعَ الصِّدْقِ',
      exampleTranslit: 'Istiḥkāmu al-rābiṭati yadūmu maʿa al-ṣidq',
      exampleEnglish: 'The firm establishment of a bond endures with truthfulness.',
      exampleArabicNote: 'وصف لبلوغ الأمر غاية المتانة.',
    },
  },
  nwr: {
    faala: {
      arabic: 'نَارَ',
      transliteration: 'nāra',
      meaning: 'It shone brightly / radiated light',
      meaningAr: 'أشرق وبعث الضياء',
      exampleArabic: 'نَارَ الفَجْرُ فَوْقَ جِبَالِ مَكَّةَ',
      exampleTranslit: 'Nāra al-fajru fawqa jibāli Makkah',
      exampleEnglish: 'Dawn shone brightly above the mountains of Makkah.',
      exampleArabicNote: 'أصل الواو الوسطى قُلبت ألفاً لوقوعها مفتوحة بعد فتح.',
    },
    faail: {
      arabic: 'نَائِر',
      transliteration: 'nāʾir',
      meaning: 'Luminous, shining, radiant',
      meaningAr: 'ساطع الإشراق مضيء',
      exampleArabic: 'كَوْكَبٌ نَائِرٌ فِي سَمَاءِ الحِجَازِ',
      exampleTranslit: 'Kawkabun nāʾirun fī samāʾi al-Ḥijāz',
      exampleEnglish: 'A luminous star in the sky of Hijaz.',
      exampleArabicNote: 'تُقلب الواو همزةً في اسم الفاعل من الثلاثي الأجوف.',
    },
    mafuul: {
      arabic: 'مَنُور',
      transliteration: 'manūr',
      meaning: 'Illuminated, lit with radiance',
      meaningAr: 'مضاء بالمصابيح والأنوار',
      exampleArabic: 'رِوَاقٌ مَنُورٌ بِالمَصَابِيحِ',
      exampleTranslit: 'Riwāqun manūrun bi-l-maṣābīḥ',
      exampleEnglish: 'A colonnade illuminated by lanterns.',
      exampleArabicNote: 'الرِّوَاق: الممر المسقوف بالأعمدة والأقواس.',
    },
    mafal: {
      arabic: 'مَنَار',
      transliteration: 'manār',
      meaning: 'Beacon, lighthouse, guidepost of light',
      meaningAr: 'موضع النور الذي يهتدي به السائر',
      exampleArabic: 'اللُّغَةُ الفُصْحَى مَنَارُ البَيَانِ',
      exampleTranslit: 'Al-lughatu al-fuṣḥā manāru al-bayān',
      exampleEnglish: 'The pure Fusha tongue is the beacon of eloquence.',
      exampleArabicNote: 'اسم مكان من نَوَرَ.',
    },
    tafiil: {
      arabic: 'تَنْوِير',
      transliteration: 'tanwīr',
      meaning: 'Illumination, bringing clarity',
      meaningAr: 'إيضاح المعنى وكشف الإبهام',
      exampleArabic: 'تَنْوِيرُ المَعْنَى بِجَوْدَةِ التَّشْبِيهِ',
      exampleTranslit: 'Tanwīru al-maʿnā bi-jawdati al-tashbīh',
      exampleEnglish: 'Illuminating meaning through the excellence of metaphor.',
      exampleArabicNote: 'إظهار الحجة بإشراق البيان.',
    },
    faeil: {
      arabic: 'نَوِير',
      transliteration: 'nawīr',
      meaning: 'Brightly glowing / blossoming',
      meaningAr: 'مشرق بهيج متفتّح',
      exampleArabic: 'فَجْرٌ نَوِيرٌ يَبْعَثُ الأَمَلَ',
      exampleTranslit: 'Fajrun nawīrun yabʿathu al-amal',
      exampleEnglish: 'A brightly glowing dawn that stirs hope.',
      exampleArabicNote: 'صفة تدل على الإشراق والبهجة.',
    },
    istifal: {
      arabic: 'اِسْتِنَارَة',
      transliteration: 'istinārah',
      meaning: 'Seeking illumination & insight',
      meaningAr: 'طلب الهداية والنور الفكري',
      exampleArabic: 'اِسْتِنَارَةُ الفِكْرِ بِمُدَارَسَةِ الحِكْمَةِ',
      exampleTranslit: 'Istināratu al-fikri bi-mudārasati al-ḥikmah',
      exampleEnglish: 'Seeking illumination of thought through studying wisdom.',
      exampleArabicNote: 'يلحق آخرَها تاءٌ تعويضاً عن الألف المحذوفة في الأجوف.',
    },
  },
  fth: {
    faala: {
      arabic: 'فَتَحَ',
      transliteration: 'fataḥa',
      meaning: 'He opened / unlocked / granted clarity',
      meaningAr: 'أزال الإغلاق أو استهلّ القول',
      exampleArabic: 'فَتَحَ الحِوَارَ بِثَنَاءٍ جَمِيلٍ',
      exampleTranslit: 'Fataḥa al-ḥiwāra bi-thanāʾin jamīl',
      exampleEnglish: 'He opened the discourse with gracious praise.',
      exampleArabicNote: 'يُقال فتح الباب وفتح القول.',
    },
    faail: {
      arabic: 'فَاتِح',
      transliteration: 'fātiḥ',
      meaning: 'Opener, pioneer, initiator',
      meaningAr: 'البادئ والمزيل للأقفال',
      exampleArabic: 'فَاتِحُ البَابِ إِلَى مَعَارِفِ الأَوَّلِينَ',
      exampleTranslit: 'Fātiḥu al-bābi ilā maʿārifi al-awwalīn',
      exampleEnglish: 'Opener of the door to the knowledge of the ancients.',
      exampleArabicNote: 'اسم فاعل على وزن فَاعِل.',
    },
    mafuul: {
      arabic: 'مَفْتُوح',
      transliteration: 'maftūḥ',
      meaning: 'Opened, unsealed, accessible',
      meaningAr: 'مشرَع مُيسَّر الدخول',
      exampleArabic: 'بَابُ الضِّيَافَةِ مَفْتُوحٌ لِلْقَادِمِينَ',
      exampleTranslit: 'Bābu al-ḍiyāfati maftūḥun li-l-qādimīn',
      exampleEnglish: 'The gate of hospitality stands open for arriving guests.',
      exampleArabicNote: 'كناية عربية عن الكرم المعهود.',
    },
    mafal: {
      arabic: 'مَفْتَح',
      transliteration: 'maftaḥ',
      meaning: 'Treasure vault / opening portal',
      meaningAr: 'موضع الفتح ومخزن النفائس',
      exampleArabic: 'مَفْتَحُ الخَيْرِ فِي صِدْقِ النِّيَّةِ',
      exampleTranslit: 'Maftaḥu al-khayri fī ṣidqi al-nīyah',
      exampleEnglish: 'The portal of goodness lies in sincerity of intention.',
      exampleArabicNote: 'المفتح: مدخل كل باب ومغلق.',
    },
    tafiil: {
      arabic: 'تَفْتِيح',
      transliteration: 'taftīḥ',
      meaning: 'Gradual unfolding / opening wide',
      meaningAr: 'تفكيك المغاليق وفتحها تباعاً',
      exampleArabic: 'تَفْتِيحُ المَغَالِيقِ بِالصَّبْرِ وَالأَنَاةِ',
      exampleTranslit: 'Taftīḥu al-maghālīqi bi-l-ṣabri wa-l-anāh',
      exampleEnglish: 'Unfolding locked matters through patience and deliberation.',
      exampleArabicNote: 'الأَنَاة: التمهّل والرفق في التدبير.',
    },
    faeil: {
      arabic: 'فَتِيح',
      transliteration: 'fatīḥ',
      meaning: 'Wide-open, unblocked, generous',
      meaningAr: 'واسع منفرج رحب',
      exampleArabic: 'طَرِيقٌ فَتِيحٌ بَيْنَ الوَادِي وَالجَبَلِ',
      exampleTranslit: 'Ṭarīqun fatīḥun bayna al-wādī wa-l-jabal',
      exampleEnglish: 'A wide-open pass between the valley and the mountain.',
      exampleArabicNote: 'فجّ واسع يسهل فيه المسير.',
    },
    istifal: {
      arabic: 'اِسْتِفْتَاح',
      transliteration: 'istiftāḥ',
      meaning: 'Seeking an auspicious opening',
      meaningAr: 'طلب الخير في مستهل العمل أو الخطاب',
      exampleArabic: 'اِسْتِفْتَاحُ الكَلَامِ بِالتَّحِيَّةِ وَالثَّنَاءِ',
      exampleTranslit: 'Istiftāḥu al-kalāmi bi-l-taḥīyati wa-l-thanāʾ',
      exampleEnglish: 'Opening speech by seeking blessings with greeting and praise.',
      exampleArabicNote: 'الابتداء بحمد الله وطلب التوفيق.',
    },
  },
  sdq: {
    faala: {
      arabic: 'صَدَقَ',
      transliteration: 'ṣadaqa',
      meaning: 'He spoke the truth / kept his word',
      meaningAr: 'وافق قولُه الحقَّ ووفّى بعهده',
      exampleArabic: 'صَدَقَ القَوْلُ حِينَ وَافَقَ الفِعْلَ',
      exampleTranslit: 'Ṣadaqa al-qawlu ḥīna wāfaqa al-fiʿl',
      exampleEnglish: 'Speech rang true when it matched deed.',
      exampleArabicNote: 'الصدق عند العرب تمام المطابقة بين اللسان والعمل.',
    },
    faail: {
      arabic: 'صَادِق',
      transliteration: 'ṣādiq',
      meaning: 'Truthful, steadfast, authentic',
      meaningAr: 'ثابت القول وفيّ الوعد',
      exampleArabic: 'الوَعْدُ الصَّادِقُ دَيْنٌ عَلَى الكَرِيمِ',
      exampleTranslit: 'Al-waʿdu al-ṣādiqu daynun ʿalā al-karīm',
      exampleEnglish: 'A truthful promise is a debt upon the noble.',
      exampleArabicNote: 'مثل سائر في المروءة العربية.',
    },
    mafuul: {
      arabic: 'مَصْدُوق',
      transliteration: 'maṣdūq',
      meaning: 'Confirmed as true, trusted',
      meaningAr: 'مُثبَت صدقُه موثوق الرواية',
      exampleArabic: 'خَبَرٌ مَصْدُوقٌ تَنَاقَلَتْهُ الرُّوَاةُ',
      exampleTranslit: 'Khabarun maṣdūqun tanāqalathu al-ruwāh',
      exampleEnglish: 'A verified report transmitted by narrators.',
      exampleArabicNote: 'ما أجمع الرواة على صحته.',
    },
    mafal: {
      arabic: 'مَصْدَق',
      transliteration: 'maṣdaq',
      meaning: 'Proof-ground / verification of truth',
      meaningAr: 'الموضع الذي يتبيّن فيه صدق الدعوى',
      exampleArabic: 'مَصْدَقُ المَوَدَّةِ عِنْدَ الشَّدَائِدِ',
      exampleTranslit: 'Maṣdaqu al-mawaddati ʿinda al-shadāʾid',
      exampleEnglish: 'The proving-ground of affection is during times of hardship.',
      exampleArabicNote: 'محكّ الاختبار وإثبات الحق.',
    },
    tafiil: {
      arabic: 'تَصْدِيق',
      transliteration: 'taṣdīq',
      meaning: 'Affirming truth, attesting, believing',
      meaningAr: 'الإقرار بصحة القول وتثبيته',
      exampleArabic: 'التَّصْدِيقُ يُثْبِتُ العَقْدَ وَالمِيثَاقَ',
      exampleTranslit: 'Al-taṣdīqu yuthbitu al-ʿaqda wa-l-mīthāq',
      exampleEnglish: 'Affirmation ratifies the contract and covenant.',
      exampleArabicNote: 'التصديق بالشيء قبوله يقيناً.',
    },
    faeil: {
      arabic: 'صَدِيق',
      transliteration: 'ṣadīq',
      meaning: 'True companion / faithful confidant',
      meaningAr: 'الرفيق الذي يَصدُقك الود والنصيحة',
      exampleArabic: 'الصَّدِيقُ مَنْ صَدَقَكَ النُّصْحَ',
      exampleTranslit: 'Al-ṣadīqu man ṣadaqaka al-nuṣḥ',
      exampleEnglish: 'A true companion is one who gives you sincere counsel.',
      exampleArabicNote: 'حكمة عربية مأثورة في الصداقة.',
    },
    istifal: {
      arabic: 'اِسْتِصْدَاق',
      transliteration: 'istiṣdāq',
      meaning: 'Seeking verification or trustworthiness',
      meaningAr: 'طلب التثبت من صدق القول أو الشهادة',
      exampleArabic: 'اِسْتِصْدَاقُ الشَّهَادَةِ قَبْلَ البَتِّ',
      exampleTranslit: 'Istiṣdāqu al-shahādati qabla al-batt',
      exampleEnglish: 'Verifying the testimony before issuing a ruling.',
      exampleArabicNote: 'البَتّ: القطع بالحكم.',
    },
  },
};

export interface DialectRegion {
  id: string;
  tribe: string;
  tribeAr: string;
  region: string;
  regionAr: string;
  coordinates: { x: number; y: number };
  phenomenon: string;
  phenomenonAr: string;
  qurayshForm: string;
  qurayshTranslit: string;
  tribalForm: string;
  tribalTranslit: string;
  meaning: string;
  meaningAr: string;
  linguisticInsight: string;
  linguisticInsightAr: string;
}

export const DIALECT_REGIONS: DialectRegion[] = [
  {
    id: 'quraysh',
    tribe: 'Quraysh',
    tribeAr: 'قُرَيْش',
    region: 'Makkah & Western Hijaz',
    regionAr: 'مكة المكرمة وغرب الحجاز',
    coordinates: { x: 168, y: 215 },
    phenomenon: 'Al-Tafṣīḥ & Tashīl (Benchmark Clarity)',
    phenomenonAr: 'التفصيح والتسهيل (معيار البلاغة)',
    qurayshForm: 'بِئْرٌ · مُؤْمِنٌ · أَنَّ',
    qurayshTranslit: 'biʾrun · muʾminun · anna',
    tribalForm: 'بِيرٌ (تسهيل الهمز) · أَنَّ',
    tribalTranslit: 'bīrun · mūminun · anna',
    meaning: 'Well · Faithful · Indeed that',
    meaningAr: 'بئر ماء · مؤمن · حرف توكيد',
    linguisticInsight:
      'Stationed at the pilgrimage crossroads, Quraysh curated the clearest vocabulary from visiting caravans while softening jarring glottal stops and avoiding harsh consonant shifts.',
    linguisticInsightAr:
      'بموقعها في ملتقى الحج والتجارة، انتقت قريش أصفى مفردات القبائل، ومالت إلى تسهيل الهمزات الثقيلة مع الحفاظ على جلاء الحروف وسلامة الوزن.',
  },
  {
    id: 'tamim',
    tribe: 'Banu Tamim',
    tribeAr: 'بَنُو تَمِيم',
    region: 'Najd Plateau',
    regionAr: 'هضبة نجد',
    coordinates: { x: 280, y: 155 },
    phenomenon: 'ʿAnʿanah & Full Hamzah Realization',
    phenomenonAr: 'العنعنة وتحقيق الهمز',
    qurayshForm: 'أَشْهَدُ أَنَّ',
    qurayshTranslit: 'ashhadu anna',
    tribalForm: 'أَشْهَدُ عَنَّ',
    tribalTranslit: 'ashhadu ʿanna',
    meaning: 'I bear witness that...',
    meaningAr: 'أشهدُ أنّ...',
    linguisticInsight:
      'Tamim pronounced initial hamzah in "anna" as a deep pharyngeal ʿayn (ʿanna) and strongly articulated medial hamzahs where Hijazi speakers glided smoothly.',
    linguisticInsightAr:
      'عُرفت بعض بطون تميم بإبدال همزة «أنَّ» عيناً فيقولون «عَنَّ» (وتسمى العنعنة)، كما اشتُهروا بتحقيق الهمزة الساكنة والمتوسطة بشدة بخلاف أهل الحجاز.',
  },
  {
    id: 'hudhayl',
    tribe: 'Banu Hudhayl',
    tribeAr: 'بَنُو هُذَيْل',
    region: 'Sarat Mountains (Near Ta’if)',
    regionAr: 'جبال السراة (قرب الطائف)',
    coordinates: { x: 202, y: 255 },
    phenomenon: 'Faḥfaḥah (Ḥāʾ → ʿAyn Shift)',
    phenomenonAr: 'الفحفحة (قلب الحاء عيناً في «حتّى»)',
    qurayshForm: 'حَتَّى حِينٍ',
    qurayshTranslit: 'ḥattā ḥīnin',
    tribalForm: 'عَتَّى حِينٍ',
    tribalTranslit: 'ʿattā ḥīnin',
    meaning: 'Until a time',
    meaningAr: 'إلى وقتٍ معلوم',
    linguisticInsight:
      'Celebrated for heroic desert poetry, Hudhayl sometimes shifted the breathy Ḥāʾ in particles like "ḥattā" to ʿAyn ("ʿattā").',
    linguisticInsightAr:
      'رغم فصاحة هذيل الشعرية العالية، ورد في لهجتها إبدال الحاء عيناً في لفظة «حتّى» فتُنطق «عتّى»، وهي الظاهرة المسماة في كتب اللغة بالفحفحة.',
  },
  {
    id: 'tayy',
    tribe: 'Banu Tayy',
    tribeAr: 'بَنُو طَيِّئ',
    region: 'Ha’il & Northern Sham Trade Route',
    regionAr: 'حائل وطريق تجارة الشام الشمالي',
    coordinates: { x: 205, y: 92 },
    phenomenon: 'Dhū al-Ṭāʾiyyah (Relative Pronoun)',
    phenomenonAr: '«ذُو» الطائية الموصولة',
    qurayshForm: 'الَّذِي جَاءَ',
    qurayshTranslit: 'alladhī jāʾa',
    tribalForm: 'ذُو جَاءَ',
    tribalTranslit: 'dhū jāʾa',
    meaning: 'That which came',
    meaningAr: 'الذي قدم وأقبل',
    linguisticInsight:
      'While Quraysh used "alladhī" as the relative pronoun, Banu Tayy famously preserved the archaic Semitic "dhū" invariant across gender and number.',
    linguisticInsightAr:
      'بينما استعملت قريش «الذي والتي»، حافظت طيّئ في الشمال على استعمال «ذُو» اسماً موصولاً موحداً للمذكر والمؤنث في نحو: «جاء ذو قال كذا».',
  },
  {
    id: 'himyar',
    tribe: 'Himyar & Azd',
    tribeAr: 'حِمْيَر والأَزْد',
    region: 'Southern Arabia (Yemen)',
    regionAr: 'جنوب الجزيرة (اليمن)',
    coordinates: { x: 255, y: 315 },
    phenomenon: 'Ṭumṭumāniyyah (Am- Definite Article)',
    phenomenonAr: 'الطمطمانية (إبدال لام التعريف ميماً)',
    qurayshForm: 'لَيْسَ مِنَ البِرِّ الصِّيَامُ فِي السَّفَرِ',
    qurayshTranslit: 'laysa mina l-birri al-ṣiyāmu fī al-safar',
    tribalForm: 'لَيْسَ مِنَ امْبِرِّ امْصِيَامُ فِي امْسَفَرِ',
    tribalTranslit: 'laysa mina m-birri m-ṣiyāmu fī m-safar',
    meaning: 'Fasting while traveling is not part of righteousness',
    meaningAr: 'حديث تاريخي شهير ورد فيه التخاطب بلهجة أهل اليمن',
    linguisticInsight:
      'In a famous 7th-century historical exchange, southern tribes used "am-" instead of "al-" for the definite article—a dialect still heard in parts of highland Arabia.',
    linguisticInsightAr:
      'استعملت قبائل جنوب الجزيرة أداة التعريف «أمـ» بدلاً من «الـ»، وقد خُوطب وفدٌ منهم في القرن السابع بهذه اللهجة إكراماً لبيانهم.',
  },
];

export interface BazaarPhrase {
  id: string;
  arabic: string;
  translit: string;
  english: string;
  meaningAr: string;
  literalRoot: string;
  literalRootAr: string;
  context: string;
  contextAr: string;
}

export const BAZAAR_PHRASES: BazaarPhrase[] = [
  {
    id: 'marhaban',
    arabic: 'مَرْحَباً وَأَهْلاً وَسَهْلاً',
    translit: 'Marḥaban wa ahlan wa sahlan',
    english: 'Welcome in warmth and ease',
    meaningAr: 'حَلَلْتَ في سَعَةٍ وأهلٍ وموضعٍ ممهَّد',
    literalRoot: 'ر-ح-ب (spaciousness) · أ-ه-ل (kinship) · س-ه-ل (level ground)',
    literalRootAr: 'ر-ح-ب (السعة والرحابة) · أ-ه-ل (الأنس والقرابة) · س-ه-ل (الأرض اللينة)',
    context: 'Spoken to arriving travelers: “You have reached a spacious court, kinfolk, and smooth terrain.”',
    contextAr: 'تحية الضيف القادم في مكة: أي قد أتيتَ مكاناً رحباً لا ضيق فيه، وبين أهلٍ كرام، وعلى أرض سهلة ميسّرة.',
  },
  {
    id: 'hayyak',
    arabic: 'حَيَّاكَ اللهُ وَبَيَّاكَ',
    translit: 'Ḥayyāka Allāhu wa bayyāk',
    english: 'May God grant you life and shelter',
    meaningAr: 'أدام الله حياتك وبوّأك منزلاً كريماً',
    literalRoot: 'ح-ي-ي (life) · ب-و-أ (settled abode)',
    literalRootAr: 'ح-ي-ي (الحياة والعافية) · ب-و-أ (المكان المهيّأ للسكينة)',
    context: 'High-register 7th-century Hijazi greeting invoking vitality and hospitable dwelling.',
    contextAr: 'تحية حجازية رفيعة في القرن السابع تدعو للقاء بالخير والحياة وطيب المقام.',
  },
  {
    id: 'sadaqta',
    arabic: 'صَدَقْتَ وَبَرَرْتَ',
    translit: 'Ṣadaqta wa barart',
    english: 'You have spoken truth and acted nobly',
    meaningAr: 'أصبتَ الحق في قولك واتّسعتَ في البر والإحسان',
    literalRoot: 'ص-د-ق (firm truth) · ب-ر-ر (expansive goodness)',
    literalRootAr: 'ص-د-ق (ثبات الحق) · ب-ر-ر (السعة في الخير)',
    context: 'Used in Makkahn councils to affirm an accurate witness or wise counsel.',
    contextAr: 'عبارة ثناء وإقرار كانت تُقال في مجالس مكة للشاهد الأمين وصاحب الرأي السديد.',
  },
  {
    id: 'la_basa',
    arabic: 'لَا بَأْسَ عَلَيْكَ، طَهُورٌ إِنْ شَاءَ اللهُ',
    translit: 'Lā baʾsa ʿalayka, ṭahūrun in shāʾa Allāh',
    english: 'No harm rests upon you; a purification if God wills',
    meaningAr: 'لا خوف ولا شدة دائمة، بل تطهير وعافية بإذن الله',
    literalRoot: 'ب-أ-س (hardship) · ط-ه-ر (purity)',
    literalRootAr: 'ب-أ-س (الشدة والمكروه) · ط-ه-ر (النقاء والصفاء)',
    context: 'Authentic 7th-century phrase of reassurance in illness or trial.',
    contextAr: 'عبارة مأثورة من القرن السابع لتطييب الخاطر عند العارض الصحي أو الشدة.',
  },
  {
    id: 'anama',
    arabic: 'أَنْعَمَ اللهُ بِكَ عَيْناً',
    translit: 'Anʿama Allāhu bika ʿaynan',
    english: 'May God delight and cool your eye with favor',
    meaningAr: 'أقرّ الله العين سروراً بمقدمك ولقائك',
    literalRoot: 'ن-ع-م (blessing) · ع-ي-ن (eye / spring)',
    literalRootAr: 'ن-ع-م (النعمة والبهجة) · ع-ي-ن (البصر وينبوع الماء)',
    context: 'Pre-Islamic & early Islamic poetic idiom expressing honor and joy upon meeting.',
    contextAr: 'تعبير بليغ شاع في الجاهلية وصدر الإسلام يجمع بين النعيم وقرة العين عند اللقاء.',
  },
];

export interface RasmWord {
  id: string;
  bareRasm: string;
  dottedRasm: string;
  vocalized: string;
  translit: string;
  meaning: string;
  meaningAr: string;
  contextHint: string;
  contextHintAr: string;
  distractors: { dotted: string; translit: string; meaning: string; meaningAr: string }[];
}

export const RASM_WORDS: RasmWord[] = [
  {
    id: 'bayt',
    bareRasm: 'ٮٮٮ',
    dottedRasm: 'بيت',
    vocalized: 'بَيْت',
    translit: 'bayt',
    meaning: 'House / Tent / Poetic Couplet',
    meaningAr: 'المسكن أو البيت الشعري',
    contextHint:
      'Same 3 skeletal teeth (ٮٮٮ) can form بَيْت (house), بِنْت (daughter), or تَبَتَّ (settled) depending on dots!',
    contextHintAr:
      'ثلاث سنّات متشابهة في الرسم الحجازي (ٮٮٮ) قد تُقرأ «بَيْت» أو «بِنْت» أو «ثَبَتَ» بحسب موضع النقط والسياق!',
    distractors: [
      { dotted: 'بنت', translit: 'bint', meaning: 'Daughter / Girl', meaningAr: 'ابنة' },
      { dotted: 'تبت', translit: 'tabat', meaning: 'Settle / Abide', meaningAr: 'ثبت واستقر' },
      { dotted: 'ثبت', translit: 'thabata', meaning: 'Stood firm', meaningAr: 'رسخ وثبت' },
    ],
  },
  {
    id: 'kitab',
    bareRasm: 'كٮاٮ',
    dottedRasm: 'كتاب',
    vocalized: 'كِتَاب',
    translit: 'kitāb',
    meaning: 'Inscribed book / Decree',
    meaningAr: 'الكتاب المسطور والوثيقة',
    contextHint:
      'Notice the medial and final teeth have zero dots in 7th-century Hijazi codices; readers knew the root K-T-B by shape and syntax.',
    contextHintAr:
      'لاحظ خلوّ السنّة الوسطى والأخيرة من النقط في الرقاع الحجازية؛ فقد اعتمد القارئ على معرفة الجذر (ك-ت-ب) وسياق الجملة.',
    distractors: [
      { dotted: 'كباب', translit: 'kabāb', meaning: 'Roasted pieces', meaningAr: 'شواء' },
      { dotted: 'كنان', translit: 'kinān', meaning: 'Covering / Shelter', meaningAr: 'ستر ووقاية' },
      { dotted: 'كيات', translit: 'kayyāt', meaning: 'Marks / Brands', meaningAr: 'وسوم' },
    ],
  },
  {
    id: 'hikmah',
    bareRasm: 'حكمه',
    dottedRasm: 'حكمة',
    vocalized: 'حِكْمَة',
    translit: 'ḥikmah',
    meaning: 'Wisdom / Sound judgment',
    meaningAr: 'الحِكْمة وسداد الرأي',
    contextHint:
      'Initial ح looks identical to ج and خ without dots, and final ة had no two dots in early Hijazi script.',
    contextHintAr:
      'في الرسم الأول تتطابق صورة الحاء مع الجيم والخاء تماماً، وتُكتب التاء المربوطة هاءً مجرّدة بلا نقطتين.',
    distractors: [
      { dotted: 'جكمة', translit: 'jakmah', meaning: 'Non-word root', meaningAr: 'لفظ مهمل' },
      { dotted: 'حلمة', translit: 'ḥalmah', meaning: 'Knot / Tip', meaningAr: 'طرف أو عقدة' },
      { dotted: 'حكمه', translit: 'ḥukmuh', meaning: 'His ruling', meaningAr: 'قضاؤه وحكمه' },
    ],
  },
  {
    id: 'qalam',
    bareRasm: 'ٯلم',
    dottedRasm: 'قلم',
    vocalized: 'قَلَم',
    translit: 'qalam',
    meaning: 'Reed pen',
    meaningAr: 'أداة الخط المبرية من القصب',
    contextHint:
      'Early 7th-century scripts wrote both Qaf (ٯ) and Fa (ڡ) with an identical loop, distinguished only by context or a single tail stroke.',
    contextHintAr:
      'تتّحد القاف والفاء في أوائل الرقاع برأس دائري مجرّد من النقط (ٯ)، ويميّز السياق العربي بين «قلم» و«فلم».',
    distractors: [
      { dotted: 'فلم', translit: 'fa-lam', meaning: 'So not...', meaningAr: 'حرف عطف ونفي' },
      { dotted: 'ظلم', translit: 'ẓulm', meaning: 'Darkness / Injustice', meaningAr: 'جور وظلام' },
      { dotted: 'علم', translit: 'ʿilm', meaning: 'Knowledge', meaningAr: 'معرفة ويقين' },
    ],
  },
];

export interface MakhrajLetter {
  letter: string;
  name: string;
  nameAr: string;
  translit: string;
  zone: string;
  zoneAr: string;
  zoneDepth: number;
  acousticClass: string;
  acousticClassAr: string;
  description: string;
  descriptionAr: string;
  qurayshWord: string;
  qurayshMeaning: string;
  qurayshMeaningAr: string;
}

export const MAKHARIJ_LETTERS: MakhrajLetter[] = [
  {
    letter: 'ض',
    name: 'Ḍād',
    nameAr: 'الضَّاد',
    translit: 'ḍ',
    zone: 'Lateral Tongue Edge & Upper Molars',
    zoneAr: 'حافة اللسان مع الأضراس العليا',
    zoneDepth: 3,
    acousticClass: 'Istiṭālah (Elongated Emphatic)',
    acousticClassAr: 'استطالة وتفخيم وجهر',
    description:
      'Arabic is famously called “Lughat al-Ḍād.” Classical 7th-century Quraysh articulated it by pressing either lateral edge of the tongue against the upper molar ridge.',
    descriptionAr:
      'لُقّبت العربية بـ«لغة الضاد»؛ فقد أخرجتها قريش من إحدى حافتي اللسان مع التصاقها بالأضراس العليا مع جريان مستطيل للصوت.',
    qurayshWord: 'ضِيَاء',
    qurayshMeaning: 'Brilliance / Luminous glow',
    qurayshMeaningAr: 'نور ساطع وإشراق',
  },
  {
    letter: 'ع',
    name: 'ʿAyn',
    nameAr: 'العَيْن',
    translit: 'ʿ',
    zone: 'Middle Throat (Pharynx)',
    zoneAr: 'وسط الحلق',
    zoneDepth: 4,
    acousticClass: 'Bayniyyah (Resonant Pharyngeal)',
    acousticClassAr: 'توسّط وجهر ورنين حلقي',
    description:
      'Produced deep in the mid-pharynx with gentle muscular constriction—warm and resonant, never forced into a harsh scrape.',
    descriptionAr:
      'تخرج من وسط الحلق بنعومة ورنين متزن بين الشدة والرخاوة، دون تكلّف أو تقطيع.',
    qurayshWord: 'عَهْد',
    qurayshMeaning: 'Solemn covenant / Era',
    qurayshMeaningAr: 'ميثاق موثّق أو زمن',
  },
  {
    letter: 'ق',
    name: 'Qāf',
    nameAr: 'القَاف',
    translit: 'q',
    zone: 'Deepest Tongue Root & Soft Palate',
    zoneAr: 'أقصى اللسان مع الحنك اللحمي',
    zoneDepth: 4,
    acousticClass: 'Qalqalah (Resonant Uvular Stop)',
    acousticClassAr: 'شدة وجهر وقلقلة عند السكون',
    description:
      'Deep uvular stop at the soft palate. When vowelless (sākin), 7th-century Hijazi speakers released it with a subtle rebounding echo (qalqalah).',
    descriptionAr:
      'تخرج من أقصى اللسان مع ما يحاذيه من الحنك الأعلى، وإذا سُكّنت انطلقت بقلقلة واضحة تمنع انحباسها.',
    qurayshWord: 'قَمَر',
    qurayshMeaning: 'Moon',
    qurayshMeaningAr: 'الكوكب المنير ليلاً',
  },
  {
    letter: 'ح',
    name: 'Ḥāʾ',
    nameAr: 'الحَاء',
    translit: 'ḥ',
    zone: 'Middle Throat (Unvoiced)',
    zoneAr: 'وسط الحلق (مهموسة)',
    zoneDepth: 4,
    acousticClass: 'Hams (Pure Breath Friction)',
    acousticClassAr: 'همس ورخاوة ونقاء هوائي',
    description:
      'A crisp, warm rush of unvoiced breath across the mid-throat—completely free of the uvular rasping of خ.',
    descriptionAr:
      'جريان هواء نقي دافئ عبر وسط الحلق بلا جهر وبلا خشونة الخاء.',
    qurayshWord: 'حِكْمَة',
    qurayshMeaning: 'Wisdom',
    qurayshMeaningAr: 'إصابة الحق وسداد الفهم',
  },
  {
    letter: 'غ',
    name: 'Ghayn',
    nameAr: 'الغَيْن',
    translit: 'gh',
    zone: 'Upper Throat (Uvular Ridge)',
    zoneAr: 'أدنى الحلق',
    zoneDepth: 4,
    acousticClass: 'Rakhāwah (Voiced Uvular Fricative)',
    acousticClassAr: 'رخاوة واستعلاء وجهر',
    description:
      'Smooth, voiced resonance at the top of the throat, balanced cleanly with Tafkhīm (elevation of the tongue back).',
    descriptionAr:
      'تخرج من أدنى الحلق مما يلي الفم مع جريان الصوت وارتفاع أقصى اللسان تفخيماً.',
    qurayshWord: 'غَيْث',
    qurayshMeaning: 'Life-giving rain',
    qurayshMeaningAr: 'مطر الرحمة والخصب',
  },
  {
    letter: 'ص',
    name: 'Ṣād',
    nameAr: 'الصَّاد',
    translit: 'ṣ',
    zone: 'Tongue Tip & Lower Incisor Plate',
    zoneAr: 'منتهى طرف اللسان وفويق الثنايا السفلى',
    zoneDepth: 2,
    acousticClass: 'Ṣafīr & Iṭbāq (Emphatic Whistle)',
    acousticClassAr: 'صفير وإطباق واستعلاء',
    description:
      'Shares the sibilant front channel of س, but the back of the tongue rises toward the palate to create an acoustic chamber.',
    descriptionAr:
      'تشترك مع السين في المخرج والصفير، وتنفرد بارتفاع اللسان وإطباقه نحو الحنك الأعلى.',
    qurayshWord: 'صَفَاء',
    qurayshMeaning: 'Serene clarity',
    qurayshMeaningAr: 'نقاء وخلوص من الكدر',
  },
  {
    letter: 'ط',
    name: 'Ṭāʾ',
    nameAr: 'الطَّاء',
    translit: 'ṭ',
    zone: 'Tongue Tip & Upper Gum Ridge',
    zoneAr: 'طرف اللسان وأصول الثنايا العليا',
    zoneDepth: 2,
    acousticClass: 'Shiddah & Iṭbāq (Emphatic Stop)',
    acousticClassAr: 'شدة وإطباق وجهر (أقوى الحروف)',
    description:
      'The most emphatic stop in Classical Arabic—anchored firmly against the alveolar ridge while raising the tongue body.',
    descriptionAr:
      'تُعد الطاء أقوى حروف العربية لاجتماع الجهر والشدة والاستعلاء والإطباق فيها.',
    qurayshWord: 'طَرِيق',
    qurayshMeaning: 'Beaten highway / Path',
    qurayshMeaningAr: 'المسلك الواضح الممهّد',
  },
  {
    letter: 'خ',
    name: 'Khāʾ',
    nameAr: 'الخَاء',
    translit: 'kh',
    zone: 'Upper Throat / Uvula',
    zoneAr: 'أدنى الحلق',
    zoneDepth: 4,
    acousticClass: 'Istiʿlāʾ (Elevated Fricative)',
    acousticClassAr: 'همس ورخاوة واستعلاء',
    description:
      'Articulated high in the throat near the uvula, distinctly separated from the deeper, breathy Ḥāʾ.',
    descriptionAr:
      'مخرجها أعلى الحلق قريباً من اللهاة، وتمتاز بتفخيم يميّزها عن الحاء الرقيقة.',
    qurayshWord: 'خَيْر',
    qurayshMeaning: 'Abundant good',
    qurayshMeaningAr: 'الفضل والبركة الوافرة',
  },
];

export interface PoeticMeter {
  id: string;
  nameArabic: string;
  nameEnglish: string;
  subtitleAr: string;
  tafilat: string;
  beats: ('heavy' | 'light' | 'accent')[];
  beatLabels: string[];
  beatLabelsAr: string[];
  tempoMs: number;
  baytArabic: string;
  baytTranslit: string;
  baytEnglish: string;
  baytMeaningAr: string;
  characterNote: string;
  characterNoteAr: string;
  puzzlePrompt: string;
  puzzlePromptAr: string;
  puzzleBefore: string;
  puzzleAnswer: string;
  puzzleOptions: { word: string; translit: string; meaning: string; meaningAr: string }[];
}

export const POETIC_METERS: PoeticMeter[] = [
  {
    id: 'tawil',
    nameArabic: 'بَحْرُ الطَّوِيل',
    nameEnglish: 'Al-Ṭawīl (The Long Meter)',
    subtitleAr: 'بحر الطَّويل (عماد المعلقات)',
    tafilat: 'فَعُولُنْ مَفَاعِيلُنْ فَعُولُنْ مَفَاعِيلُنْ',
    beats: ['light', 'heavy', 'heavy', 'light', 'heavy', 'accent', 'heavy', 'light', 'heavy', 'heavy', 'light', 'heavy', 'accent', 'heavy'],
    beatLabels: ['fa', 'ʿū', 'lun', 'ma', 'fā', 'ʿī', 'lun', 'fa', 'ʿū', 'lun', 'ma', 'fā', 'ʿī', 'lun'],
    beatLabelsAr: ['فَ', 'عُو', 'لُنْ', 'مَ', 'فَا', 'عِي', 'لُنْ', 'فَ', 'عُو', 'لُنْ', 'مَ', 'فَا', 'عِي', 'لُنْ'],
    tempoMs: 280,
    baytArabic: 'إِذَا المَرْءُ لَمْ يَدْنَسْ مِنَ اللُّؤْمِ عِرْضُهُ · فَكُلُّ رِدَاءٍ يَرْتَدِيهِ جَمِيلُ',
    baytTranslit: 'Idhā l-marʾu lam yadnas mina l-luʾmi ʿirḍuhū · fa-kullu ridāʾin yartadīhi jamīlu',
    baytEnglish: 'When a person’s honor remains unsullied by baseness, then every cloak worn upon it is noble.',
    baytMeaningAr: 'من صان كرامته عن الدناءة زانته كل خصلة يتحلّى بها.',
    characterNote:
      'Al-Samawʾal (6th/7th c.) — Al-Ṭawīl carries nearly one-third of all classical Muʿallaqāt odes, prized for solemn dignity.',
    characterNoteAr:
      'للسموءل — يحمل بحر الطويل نحو ثلث شعر المعلقات والديوان العربي لوقاره واتساع نفسه.',
    puzzlePrompt: 'Complete the famous hemistich of Al-Ṭawīl to preserve both rhyme (-īlu) and rhythmic meter:',
    puzzlePromptAr: 'أكمل شطر بحر الطويل بما يحفظ رويّ اللام المضمومة والوزن الصحيح:',
    puzzleBefore: 'فَكُلُّ رِدَاءٍ يَرْتَدِيهِ ...',
    puzzleAnswer: 'جَمِيلُ',
    puzzleOptions: [
      { word: 'جَمِيلُ', translit: 'jamīlu', meaning: 'noble / beautiful (matches ∪ — —)', meaningAr: 'حسن كريم (يوافق فَعُولُنْ والروي)' },
      { word: 'حَسَنٌ', translit: 'ḥasanun', meaning: 'good (breaks long-ending rhyme)', meaningAr: 'يكسر القافية المضمومة والمد' },
      { word: 'طَوِيلَةٌ', translit: 'ṭawīlatun', meaning: 'long (wrong gender & syllable count)', meaningAr: 'تخالف التذكير وتزيد في الوزن' },
    ],
  },
  {
    id: 'kamil',
    nameArabic: 'بَحْرُ الكَامِل',
    nameEnglish: 'Al-Kāmil (The Complete Meter)',
    subtitleAr: 'بحر الكَامِل (المتدفّق)',
    tafilat: 'مُتَفَاعِلُنْ مُتَفَاعِلُنْ مُتَفَاعِلُنْ',
    beats: ['light', 'light', 'heavy', 'light', 'accent', 'light', 'light', 'heavy', 'light', 'accent', 'light', 'light', 'heavy', 'light', 'accent'],
    beatLabels: ['mu', 'ta', 'fā', 'ʿi', 'lun', 'mu', 'ta', 'fā', 'ʿi', 'lun', 'mu', 'ta', 'fā', 'ʿi', 'lun'],
    beatLabelsAr: ['مُ', 'تَ', 'فَا', 'عِ', 'لُنْ', 'مُ', 'تَ', 'فَا', 'عِ', 'لُنْ', 'مُ', 'تَ', 'فَا', 'عِ', 'لُنْ'],
    tempoMs: 245,
    baytArabic: 'وَلَقَدْ ذَكَرْتُكِ وَالنَّوَازِلُ جَمَّةٌ · وَالدَّارُ تَسْقِيهَا الغُيُومُ السُّكَّبُ',
    baytTranslit: 'Wa-laqad dhakartuki wa-l-nawāzilu jammatun · wa-l-dāru tasqīhā l-ghuyūmu l-sukkabu',
    baytEnglish: 'I remembered you while trials were manifold, and pouring clouds watered the quiet courtyard.',
    baytMeaningAr: 'ذُكرت المودّة وسط الشدائد كما يسقي الغيث المنسكب الديار.',
    characterNote:
      'Flowing triple-foot pulse often chosen by 7th-century poets at Souk Ukaz for vivid imagery and emotional resonance.',
    characterNoteAr:
      'يمتاز بحر الكامل بتدفقه الموسيقي الذي أحبّه شعراء عكاظ في الفخر والحماسة والوصف.',
    puzzlePrompt: 'Select the closing word that completes the rhythmic cadence (— ∪ —) of Al-Kāmil:',
    puzzlePromptAr: 'اختر القافية التي تتمم تفعيلة «مُتَفَاعِلُنْ» في ختام البيت:',
    puzzleBefore: 'وَالدَّارُ تَسْقِيهَا الغُيُومُ ...',
    puzzleAnswer: 'السُّكَّبُ',
    puzzleOptions: [
      { word: 'السُّكَّبُ', translit: 'al-sukkabu', meaning: 'pouring rain-clouds (matches meter)', meaningAr: 'المنهمرة الغزيرة (توافق الوزن)' },
      { word: 'المَاءُ', translit: 'al-māʾu', meaning: 'the water (too short for foot)', meaningAr: 'مقصّرة عن تمام التفعيلة' },
      { word: 'البَارِدَةُ', translit: 'al-bāridatu', meaning: 'the cold (excess syllables)', meaningAr: 'زائدة المقاطع عن البحر' },
    ],
  },
  {
    id: 'rajaz',
    nameArabic: 'بَحْرُ الرَّجَز',
    nameEnglish: 'Al-Rajaz (The Caravan Cadence)',
    subtitleAr: 'بحر الرَّجَز (حُداء القوافل)',
    tafilat: 'مُسْتَفْعِلُنْ مُسْتَفْعِلُنْ مُسْتَفْعِلُنْ',
    beats: ['heavy', 'heavy', 'light', 'accent', 'heavy', 'heavy', 'light', 'accent', 'heavy', 'heavy', 'light', 'accent'],
    beatLabels: ['mus', 'taf', 'ʿi', 'lun', 'mus', 'taf', 'ʿi', 'lun', 'mus', 'taf', 'ʿi', 'lun'],
    beatLabelsAr: ['مُسْ', 'تَفْ', 'عِ', 'لُنْ', 'مُسْ', 'تَفْ', 'عِ', 'لُنْ', 'مُسْ', 'تَفْ', 'عِ', 'لُنْ'],
    tempoMs: 260,
    baytArabic: 'الحَمْدُ لِلَّهِ العَلِيِّ الأَجْلَلِ · الوَاهِبِ الفَضْلَ الوَسِيعَ المُجْزِلِ',
    baytTranslit: 'Al-ḥamdu lillāhi l-ʿaliyyi l-ajlali · al-wāhibi l-faḍla l-wasīʿa l-mujzali',
    baytEnglish: 'All praise belongs to God, the Exalted, Most Majestic, Bestower of vast and abundant grace.',
    baytMeaningAr: 'ثناء موزون على الله العليّ الجليل الذي يهب الفضل الواسع الجزيل.',
    characterNote:
      'The oldest rhythmic chant of the Arabian desert—spoken while drawing water, marching under stars, or crafting mnemonic verses.',
    characterNoteAr:
      'أقدم أوزان العرب في الحداء والسير وتقريب العلوم، يجمع بين الخفة والانضباط الإيقاعي.',
    puzzlePrompt: 'Choose the rhyming word ending in -li that honors the steady marching pulse:',
    puzzlePromptAr: 'اختر اللفظة المنتهية باللام المكسورة لتوافق قافية الشطر الأول:',
    puzzleBefore: 'الوَاهِبِ الفَضْلَ الوَسِيعَ ...',
    puzzleAnswer: 'المُجْزِلِ',
    puzzleOptions: [
      { word: 'المُجْزِلِ', translit: 'al-mujzali', meaning: 'generous / abundant (matches -ajlali)', meaningAr: 'العظيم العطاء (يوافق الوزن والروي)' },
      { word: 'الكَثِيرُ', translit: 'al-kathīru', meaning: 'the many (breaks genitive -i rhyme)', meaningAr: 'تخالف الكسرة والروي' },
      { word: 'جَزِيلاً', translit: 'jazīlan', meaning: 'abundantly (breaks definite match)', meaningAr: 'منصوبة لا تتبع المضاف إليه' },
    ],
  },
];

export interface IrabScenario {
  id: string;
  title: string;
  titleAr: string;
  context: string;
  contextAr: string;
  variants: {
    id: string;
    label: string;
    labelAr: string;
    arabic: string;
    highlightedSegments: {
      text: string;
      role: string;
      roleAr: string;
      caseName: string;
      caseNameAr: string;
      ending: string;
    }[];
    translit: string;
    english: string;
    meaningAr: string;
    grammarExplanation: string;
    grammarExplanationAr: string;
  }[];
}

export const IRAB_SCENARIOS: IrabScenario[] = [
  {
    id: 'rain_valley',
    title: 'Subject vs. Object via Vowel Endings',
    titleAr: 'تمييز الفاعل والمفعول بالحركة الإعرابية',
    context: 'Notice how swapping -u (Rafʿ) and -a (Naṣb) preserves meaning even when the words reverse order!',
    contextAr: 'انظر كيف تحفظ الضمّة والفتحة المعنى الدقيق حتى عند تقديم المفعول وتأخير الفاعل!',
    variants: [
      {
        id: 'standard',
        label: 'Standard Order (V-S-O)',
        labelAr: 'الترتيب الأصل (فعل + فاعل + مفعول)',
        arabic: 'أَحْيَا الغَيْثُ الوَادِيَ',
        highlightedSegments: [
          { text: 'أَحْيَا', role: 'Verb', roleAr: 'فعل ماضٍ', caseName: 'Māḍī', caseNameAr: 'مبني', ending: '—' },
          { text: 'الغَيْثُ', role: 'Subject (Doer)', roleAr: 'فاعل مرفوع', caseName: 'Rafʿ (-u)', caseNameAr: 'الرفع بالضمة', ending: 'ـُ' },
          { text: 'الوَادِيَ', role: 'Object (Recipient)', roleAr: 'مفعول به منصوب', caseName: 'Naṣb (-a)', caseNameAr: 'النصب بالفتحة', ending: 'ـَ' },
        ],
        translit: 'Aḥyā al-ghaythu al-wādiya',
        english: 'The rain revived the valley.',
        meaningAr: 'أنعش المطرُ أرضَ الوادي وأخصبها.',
        grammarExplanation:
          'الغَيْثُ carries ḍammah (-u), marking it unmistakably as the subject (al-fāʿil) reviving the valley.',
        grammarExplanationAr:
          'الضمّة على آخر «الغَيْثُ» تحدّد أنه الفاعل الذي أجرى الإحياء، والفتحة على «الوَادِيَ» تعيّن وقوع الفعل عليه.',
      },
      {
        id: 'inverted',
        label: 'Poetic Fronting (V-O-S)',
        labelAr: 'التقديم البلاغي (فعل + مفعول + فاعل)',
        arabic: 'أَحْيَا الوَادِيَ الغَيْثُ',
        highlightedSegments: [
          { text: 'أَحْيَا', role: 'Verb', roleAr: 'فعل ماضٍ', caseName: 'Māḍī', caseNameAr: 'مبني', ending: '—' },
          { text: 'الوَادِيَ', role: 'Object (Fronted)', roleAr: 'مفعول مقدَّم', caseName: 'Naṣb (-a)', caseNameAr: 'النصب بالفتحة', ending: 'ـَ' },
          { text: 'الغَيْثُ', role: 'Subject (Delayed)', roleAr: 'فاعل مؤخَّر', caseName: 'Rafʿ (-u)', caseNameAr: 'الرفع بالضمة', ending: 'ـُ' },
        ],
        translit: 'Aḥyā al-wādiya al-ghaythu',
        english: 'It was the valley that the rain revived.',
        meaningAr: 'تخصيص العناية بالوادي مع بقاء الغيث هو المُحيي.',
        grammarExplanation:
          'Even though الوَادِيَ comes first, its fatḥah (-a) proves it is still the object! In 7th-century Quraysh rhetoric, fronting places focus on the recipient.',
        grammarExplanationAr:
          'رغم تقدّم «الوَادِيَ» في اللفظ، ظلت الفتحةُ دليلاً على كونه مفعولاً به، بينما احتفظ «الغَيْثُ» بالضمة الدالة على الفاعلية.',
      },
      {
        id: 'jarr',
        label: 'Prepositional Genitive (Jarr)',
        labelAr: 'الجر بحرف الباء',
        arabic: 'حَيِيَ الوَادِي بِالغَيْثِ',
        highlightedSegments: [
          { text: 'حَيِيَ', role: 'Verb', roleAr: 'فعل ماضٍ', caseName: 'Māḍī', caseNameAr: 'مبني', ending: '—' },
          { text: 'الوَادِي', role: 'Subject', roleAr: 'فاعل مرفوع', caseName: 'Rafʿ (Implied)', caseNameAr: 'ضمة مقدرة', ending: '—' },
          { text: 'بِالغَيْثِ', role: 'Prepositional Phrase', roleAr: 'جار ومجرور', caseName: 'Jarr (-i)', caseNameAr: 'الجر بالكسرة', ending: 'ـِ' },
        ],
        translit: 'Ḥayiya al-wādī bi-l-ghaythi',
        english: 'The valley came alive through the rain.',
        meaningAr: 'ازدهر الوادي بسبب نزول الغيث.',
        grammarExplanation:
          'The prefix particle بِـ (bi-, "by/through") forces kasrah (-i) onto الغَيْثِ—signaling the genitive case (majrūr).',
        grammarExplanationAr:
          'دخول باء السببية (بِـ) أوجب الكسرة في آخر «الغَيْثِ» لبيان السبب والواسطة.',
      },
    ],
  },
  {
    id: 'light_courtyard',
    title: 'Nominative Pillar & Definite Agreement',
    titleAr: 'الجملة الاسمية وأثر «إنَّ» التوكيدية',
    context: 'In nominal sentences (Jumla Ismiyyah), Quraysh Fusha uses Rafʿ (-u) on both Subject and Predicate.',
    contextAr: 'في الجملة الاسمية يرتفع المبتدأ والخبر بالضمة، ثم تنسخ «إنَّ» حكم المبتدأ فتجعله منصوباً للتوكيد.',
    variants: [
      {
        id: 'nominal',
        label: 'Nominal Truth (Mubtadaʾ + Khabar)',
        labelAr: 'المبتدأ والخبر',
        arabic: 'النُّورُ هَادٍ فِي الظُّلُمَاتِ',
        highlightedSegments: [
          { text: 'النُّورُ', role: 'Subject Topic', roleAr: 'مبتدأ مرفوع', caseName: 'Rafʿ (-u)', caseNameAr: 'الرفع بالضمة', ending: 'ـُ' },
          { text: 'هَادٍ', role: 'Predicate', roleAr: 'خبر مرفوع', caseName: 'Rafʿ (Tanwīn)', caseNameAr: 'ضمة مقدرة', ending: 'ـٍ' },
          { text: 'فِي الظُّلُمَاتِ', role: 'Prepositional', roleAr: 'جار ومجرور', caseName: 'Jarr (-i)', caseNameAr: 'الجر بالكسرة', ending: 'ـِ' },
        ],
        translit: 'Al-nūru hādin fī al-ẓulumāti',
        english: 'Light is a guide within the darknesses.',
        meaningAr: 'النور مرشدٌ ودليل وسط الظلمات.',
        grammarExplanation:
          'No "is" verb is needed in Arabic! The definite noun النُّورُ (-u) paired with indefinite هَادٍ creates a complete present-tense statement.',
        grammarExplanationAr:
          'تتكوّن الجملة الاسمية التامة في العربية من المبتدأ المعرفة «النُّورُ» والخبر النكرة «هَادٍ» دون حاجة لفعل رابط.',
      },
      {
        id: 'inna',
        label: 'Emphatic Inna (إِنَّ)',
        labelAr: 'دخول «إِنَّ» المؤكِّدة',
        arabic: 'إِنَّ النُّورَ هَادٍ فِي الظُّلُمَاتِ',
        highlightedSegments: [
          { text: 'إِنَّ', role: 'Emphatic Particle', roleAr: 'حرف توكيد ونصب', caseName: 'Ḥarf Mushabbah', caseNameAr: 'ناسخ', ending: '—' },
          { text: 'النُّورَ', role: 'Ism Inna', roleAr: 'اسم إنَّ منصوب', caseName: 'Naṣb (-a)', caseNameAr: 'النصب بالفتحة', ending: 'ـَ' },
          { text: 'هَادٍ', role: 'Khabar Inna', roleAr: 'خبر إنَّ مرفوع', caseName: 'Rafʿ', caseNameAr: 'الرفع المقدر', ending: 'ـٍ' },
        ],
        translit: 'Inna al-nūra hādin fī al-ẓulumāti',
        english: 'Verily, light is indeed a guide within the darknesses.',
        meaningAr: 'توكيد جازم بأن النور هادٍ وسط الظلمات.',
        grammarExplanation:
          'Adding إِنَّ ("verily/indeed") shifts the topic النُّورُ from Rafʿ (-u) to Naṣb (-a) while leaving the predicate in Rafʿ!',
        grammarExplanationAr:
          'حرف التوكيد «إِنَّ» نصب الاسم الأول «النُّورَ» بالفتحة وأبقى الخبر «هَادٍ» على رفعه لتقوية الحكم في ذهن السامع.',
      },
    ],
  },
];

export interface TrialQuestion {
  id: string;
  category: string;
  categoryAr: string;
  prompt: string;
  promptAr: string;
  arabicCue?: string;
  options: string[];
  optionsAr: string[];
  correctIndex: number;
  explanation: string;
  explanationAr: string;
}

export const TRIAL_QUESTIONS: TrialQuestion[] = [
  {
    id: 'q1',
    category: 'Root Morphology',
    categoryAr: 'الاشتقاق الصرفي',
    prompt: 'If the root ع - ل - م (ʿ-L-M) denotes verified knowledge, what does the place pattern مَفْعَل (Mafʿal) produce?',
    promptAr: 'إذا دلّ الجذر «ع - ل - م» على الأثر البيّن والمعرفة، فما الكلمة المشتقة منه على وزن اسم المكان «مَفْعَل»؟',
    arabicCue: 'مَفْعَل ← ع - ل - م',
    options: ['مَعْلَم (Landmark / Waymarker)', 'عَالِم (Scholar)', 'تَعْلِيم (Instruction)', 'مَعْلُوم (Known fact)'],
    optionsAr: ['مَعْلَم (الأثر والمنار الهادي)', 'عَالِم (اسم الفاعل)', 'تَعْلِيم (المصدر)', 'مَعْلُوم (اسم المفعول)'],
    correctIndex: 0,
    explanation:
      'Adding prefix مَـ in the pattern مَفْعَل produces مَعْلَم (maʿlam)—literally a physical landmark or desert signpost that guides travelers.',
    explanationAr:
      'بزيادة الميم المفتوحة على الجذر في وزن «مَفْعَل» ينتج «مَعْلَم»، وهو الأثر أو العلامة التي يُهتدى بها في الطريق.',
  },
  {
    id: 'q2',
    category: 'Quraysh vs. Tribal Dialects',
    categoryAr: 'لهجات القرن السابع',
    prompt: 'Which 7th-century Arabian dialect famously replaced the definite article "Al-" with "Am-" (e.g., am-birr)?',
    promptAr: 'أيُّ قبائل الجزيرة في القرن السابع اشتُهرت بإبدال لام التعريف ميماً (أمـ) كما في «امْبِرّ»؟',
    arabicCue: 'لَيْسَ مِنَ امْبِرِّ امْصِيَامُ',
    options: ['Banu Tamim', 'Himyar (Southern Arabia)', 'Banu Hudhayl', 'Banu Tayy'],
    optionsAr: ['بنو تميم', 'حِمْيَر وأزد الجنوب (اليمن)', 'بنو هذيل', 'بنو طيّئ'],
    correctIndex: 1,
    explanation:
      'Himyar and Azd tribes in southern Arabia used the "am-" definite article (Ṭumṭumāniyyah), contrasted with Quraysh Fusha’s clear "al-".',
    explanationAr:
      'استعملت حِمْير وقبائل من جنوب الجزيرة «أمـ» للتعريف (الطمطمانية)، بخلاف فصحى قريش التي ثبتت على «الـ».',
  },
  {
    id: 'q3',
    category: '7th-Century Hijazi Rasm',
    categoryAr: 'الرسم الحجازي',
    prompt: 'In an un-dotted 7th-century Hijazi manuscript, which sequence shows the bare skeletal shape (rasm) of كِتَاب (Kitāb)?',
    promptAr: 'في رقاع القرن السابع المجرّدة من النقط والحركات، ما الرسم الهيكلي الصحيح لكلمة «كِتَاب»؟',
    arabicCue: 'كِتَاب',
    options: ['كٮاٮ', 'مٮاٮ', 'ٯٮاٮ', 'حٮاٮ'],
    optionsAr: ['كٮاٮ', 'مٮاٮ', 'ٯٮاٮ', 'حٮاٮ'],
    correctIndex: 0,
    explanation:
      'Without iʿjām dots, both ت (t) and ب (b) appear as identical single teeth (ٮ), giving كٮاٮ.',
    explanationAr:
      'عند تجريد الكلمة من النقط تتطابق التاء والباء في رسم سنّة واحدة (ٮ)، فتُكتب «كٮاٮ».',
  },
  {
    id: 'q4',
    category: 'Bazaar Idioms',
    categoryAr: 'عبارات مكة المأثورة',
    prompt: 'When a 7th-century Makkahn host says “مَرْحَباً” (Marḥaban), what is the literal meaning of its root ر-ح-ب?',
    promptAr: 'حين يحيّي أهل مكة القادم بقولهم «مَرْحَباً»، ما الدلالة الحرفية للجذر «ر - ح - ب»؟',
    arabicCue: 'مَرْحَباً وَأَهْلاً وَسَهْلاً',
    options: [
      'You have arrived at a spacious, welcoming place',
      'May your journey end swiftly',
      'Peace be upon your caravan',
      'May your ink never run dry',
    ],
    optionsAr: [
      'أتيتَ مكاناً فسيحاً رحباً لا ضيق فيه',
      'عجّل الله قضاء حاجتك',
      'سلمت قافلتك من السفر',
      'بارك الله في مداد قلمك',
    ],
    correctIndex: 0,
    explanation:
      'From رَحْب (spaciousness): telling a guest “Marḥaban” meant “you have plenty of room here—you are never a burden.”',
    explanationAr:
      'المَرحب من الرَّحْب أي السعة؛ فقول المضيف للضيف «مرحباً» يعني حللتَ في سعة ورحابة صدر ومكان.',
  },
  {
    id: 'q5',
    category: 'Iʿrāb & Case Endings',
    categoryAr: 'الإعراب والحركات',
    prompt: 'In “أَحْيَا الوَادِيَ الغَيْثُ”, which word is the SUBJECT performing the action?',
    promptAr: 'في جملة «أَحْيَا الوَادِيَ الغَيْثُ»، أيّ الكلمتين هي الفاعل الذي أجرى الإحياء؟',
    arabicCue: 'أَحْيَا الوَادِيَ الغَيْثُ',
    options: ['الغَيْثُ (marked with -u)', 'الوَادِيَ (marked with -a)', 'أَحْيَا (the verb)', 'Both nouns share subject role'],
    optionsAr: ['الغَيْثُ (لأنها مرفوعة بالضمّة)', 'الوَادِيَ (لأنها تقدّمت في الجملة)', 'أَحْيَا (لأنها الفعل)', 'كلاهما فاعل مشترك'],
    correctIndex: 0,
    explanation:
      'Even though الوَادِيَ appears earlier in the sentence, its final fatḥah (-a) marks it as the object; الغَيْثُ carries ḍammah (-u), proving it is the subject.',
    explanationAr:
      'تقدّم «الوَادِيَ» لفظاً لكنه منصوب بالفتحة على المفعولية، وظل «الغَيْثُ» مرفوعاً بالضمة دلالةً على أنه الفاعل.',
  },
  {
    id: 'q6',
    category: 'Makhārij al-Ḥurūf',
    categoryAr: 'مخارج الحروف',
    prompt: 'Where is the classical 7th-century articulation point (makhraj) of the emphatic letter ض (Ḍād)?',
    promptAr: 'أين يقع المخرج الأصيل لحرف «الضَّاد» في نطق أهل الحجاز الفصيح؟',
    arabicCue: 'ضِيَاء',
    options: [
      'Lateral edge of the tongue against the upper molars',
      'Purely between the upper and lower lips',
      'Deepest root of the throat',
      'Tip of the tongue against the lower front teeth only',
    ],
    optionsAr: [
      'إحدى حافتي اللسان مع التصاقها بالأضراس العليا',
      'بين الشفتين فقط',
      'أقصى الحلق من جهة الصدر',
      'طرف اللسان مع الثنايا السفلى فقط',
    ],
    correctIndex: 0,
    explanation:
      'Classical Arabic is called Lughat al-Ḍād because its authentic articulation—pressing the tongue’s lateral edge along the upper molars—is uniquely preserved in Arabic.',
    explanationAr:
      'تُسمى العربية لغة الضاد لتفرّدها بمخرجه الأصيل من حافة اللسان مع الأضراس العليا مع الاستطالة.',
  },
  {
    id: 'q7',
    category: 'Souk Ukaz Poetic Meter',
    categoryAr: 'أوزان الشعر والعروض',
    prompt: 'Which classical poetic meter accounts for nearly a third of the Muʿallaqāt and starts with فَعُولُنْ مَفَاعِيلُنْ?',
    promptAr: 'ما البحر الشعري الذي يمثّل نحو ثلث المعلقات وتفعيلته «فَعُولُنْ مَفَاعِيلُنْ»؟',
    arabicCue: 'فَعُولُنْ مَفَاعِيلُنْ فَعُولُنْ مَفَاعِيلُنْ',
    options: ['Al-Ṭawīl (The Long)', 'Al-Rajaz (Caravan Cadence)', 'Al-Kāmil (The Complete)', 'Al-Mutadārik'],
    optionsAr: ['بحر الطَّويل', 'بحر الرَّجز', 'بحر الكَامل', 'بحر المتدارك'],
    correctIndex: 0,
    explanation:
      'Al-Ṭawīl alternates the 3-beat foot فَعُولُنْ with the 4-beat foot مَفَاعِيلُنْ, giving epic classical odes their majestic stride.',
    explanationAr:
      'يتناوب في بحر الطويل «فَعُولُنْ» و«مَفَاعِيلُنْ»، وهو أفخم البحور في القصائد المطوّلة.',
  },
  {
    id: 'q8',
    category: 'Qurayshi Eloquence',
    categoryAr: 'مزية فصحى قريش',
    prompt: 'Why did 7th-century Arab tribes recognize the dialect of Quraysh as the supreme standard of Fuṣḥā?',
    promptAr: 'لماذا استحقّت لهجة قريش في القرن السابع مكانة المعيار الأصفى للعربية الفصحى؟',
    options: [
      'Annual pilgrimage & trade led Quraysh to select the clearest expressions from all tribes',
      'Quraysh banned all poetry from neighboring tribes',
      'Quraysh spoke exclusively in silent un-vocalized signs',
      'Quraysh borrowed every noun from Persian merchants',
    ],
    optionsAr: [
      'لأن مواسم الحج والتجارة في مكة أتاحت لقريش انتقاء أفصح ألفاظ العرب وأسلسها نطقاً',
      'لأنها منعت القبائل الأخرى من قول الشعر',
      'لأنها اعتمدت على الإشارة دون النطق',
      'لأنها استبدلت جميع مفرداتها بألفاظ أعجمية',
    ],
    correctIndex: 0,
    explanation:
      'As custodians of Makkah and hosts of pilgrims and Souk Ukaz, Quraysh absorbed the purest expressions across Arabia while shedding obscure regional quirks.',
    explanationAr:
      'بفضل مجاورة البيت الحرام ومخالطة الوفود في الحج وعكاظ، انتقت قريش أحسن لغات العرب ونزّهت لسانها عن شواذ اللهجات.',
  },
];
