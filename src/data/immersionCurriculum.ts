export interface DialogueScenario {
  id: string;
  titleAr: string;
  titleEn: string;
  settingAr: string;
  settingEn: string;
  goalAr: string;
  goalEn: string;
  scholarRoleEn: string;
  openingScholarArabic: string;
  openingScholarTranslit: string;
  openingScholarEnglish: string;
  starterReplies: Array<{
    arabic: string;
    english: string;
  }>;
}

export interface DictationDrill {
  id: string;
  levelAr: string;
  levelEn: string;
  arabicTarget: string;
  hintRootAr: string;
  hintRootEn: string;
  englishMeaning: string;
  grammarNoteAr: string;
  grammarNoteEn: string;
}

export interface SpeechDrill {
  id: string;
  focusLetterAr: string;
  focusSkillAr: string;
  focusSkillEn: string;
  arabicPhrase: string;
  translit: string;
  englishMeaning: string;
  coachingCueAr: string;
  coachingCueEn: string;
}

export const DIALOGUE_SCENARIOS: DialogueScenario[] = [
  {
    id: 'majlis-makkah',
    titleAr: 'مَجْلِسُ الكَتَاتِيبِ بِمَكَّةَ',
    titleEn: 'The Study Circle in Makkah',
    settingAr: 'رواق العلم بمكة في الصباح الباكر، ومعك القلم والأديم.',
    settingEn: 'A morning study portico in 7th-century Makkah with reed pen and parchment.',
    goalAr: 'ألقِ التحية الفصيحة، واذكر غايتك في طلب العلم، واسأل عن وزن كلمة أو معناها.',
    goalEn: 'Offer a classical greeting, state your goal in seeking knowledge, and ask about a root or word.',
    scholarRoleEn: 'A welcoming 7th-century Makkahn teacher sitting under the courtyard portico',
    openingScholarArabic: 'حَيَّاكَ اللهُ وَسَلَّمَكَ! أَهْلاً بِطَالِبِ العِلْمِ فِي رِوَاقِنَا. مَا الَّذِي جَاءَ بِكَ إِلَى مَجْلِسِنَا اليَوْمَ؟',
    openingScholarTranslit: 'Ḥayyāka Allāhu wa sallamak! Ahlan bi-ṭālibi al-ʿilmi fī riwāqinā. Mā alladhī jāʾa bika ilā majlisinā al-yawm?',
    openingScholarEnglish: 'May God grant you life and peace! Welcome, seeker of knowledge, to our courtyard circle. What brings you to our gathering today?',
    starterReplies: [
      {
        arabic: 'السَّلَامُ عَلَيْكُمْ، جِئْتُ أَتَعَلَّمُ لِسَانَ قُرَيْشٍ وَمَعَانِيَ الجُذُورِ.',
        english: 'Peace be upon you; I came to learn the tongue of Quraysh and the meanings of roots.',
      },
      {
        arabic: 'حَيَّاكَ اللهُ يَا مُعَلِّمُ، مَا الفَرْقُ بَيْنَ «النُّورِ» وَ«النَّارِ» فِي البَيَانِ؟',
        english: 'May God greet you, O teacher; what is the distinction between light (nūr) and fire (nār) in eloquence?',
      },
    ],
  },
  {
    id: 'souk-writing-gear',
    titleAr: 'سُوقُ المَجَازِ: أَدَوَاتُ الكِتَابَةِ',
    titleEn: 'Market of Al-Majāz: Scribal Gear',
    settingAr: 'ركن الورّاقين وصنّاع الأديم والمحابر في سوق الحجاز.',
    settingEn: 'The parchment & reed-pen stall at the seasonal Hijazi market.',
    goalAr: 'اسأل عن الأديم المصقول والقلم القصبي والمداد، واتفق على الثمن بفصحى القرن السابع.',
    goalEn: 'Inquire about prepared leather (al-adīm), reed pens, and ink in Classical Arabic.',
    scholarRoleEn: 'A dignified 7th-century Makkahn stationer and parchment craftsman',
    openingScholarArabic: 'مَرْحَباً بِالزَّائِرِ الكَرِيمِ! عِنْدَنَا أَدِيمٌ طَائِفِيٌّ مَصْقُولٌ وَأَقْلَامُ قَصَبٍ جَيِّدَةٌ. مَاذَا تَطْلُبُ لِكِتَابَتِكَ؟',
    openingScholarTranslit: 'Marḥaban bi-l-zāʾiri al-karīm! ʿIndanā adīmun ṭāʾifiyyun maṣqūlun wa aqlāmu qaṣabin jayyidah. Mādhā taṭlubu li-kitābatik?',
    openingScholarEnglish: 'Welcome, noble visitor! We have smoothed Ṭāʾif leather parchment and fine reed pens. What do you seek for your writing?',
    starterReplies: [
      {
        arabic: 'أُرِيدُ صَحِيفَةً مِنَ الأَدِيمِ الصَّافِي وَقَلَماً مَبْرِيّاً وَمِدَاداً.',
        english: 'I desire a sheet of fine prepared leather, a trimmed reed pen, and ink.',
      },
      {
        arabic: 'بِكَمْ هَذَا الأَدِيمُ وَهَلْ يَثْبُتُ عَلَيْهِ المِدَادُ طَوِيلاً؟',
        english: 'How much is this leather parchment, and does ink remain firm upon it for long?',
      },
    ],
  },
  {
    id: 'desert-wayfinding',
    titleAr: 'الهِدَايَةُ بِالأَعْلَامِ فِي الفَلَاةِ',
    titleEn: 'Desert Wayfinding by Stone Cairns',
    settingAr: 'مفترق طرق في بادية الحجاز قبيل الغروب؛ تسأل دليل القافلة عن الطريق الآمن.',
    settingEn: 'A Hijazi desert trail junction before dusk as you consult the caravan guide.',
    goalAr: 'اسأل عن موضع الماء، والاتجاه نحو الأَعْلَام، وحال الجُعْبَة والزاد.',
    goalEn: 'Ask about the water spring, direction toward the desert cairns, and travel gear.',
    scholarRoleEn: 'An experienced 7th-century caravan guide versed in stars and landmarks',
    openingScholarArabic: 'طَابَ مَسَاؤُكَ! تَرَى ذَلِكَ العَلَمَ الحَجَرِيَّ عَلَى الرَّابِيَةِ؟ إِنَّهُ يُشِيرُ إِلَى مَوْرِدِ المَاءِ. إِلَى أَيْنَ تَتَوَجَّهُ قَافِلَتُكَ؟',
    openingScholarTranslit: 'Ṭāba masāʾuk! Tarā dhālika al-ʿalama al-ḥajariyya ʿalā al-rābiyah? Innahu yushīru ilā mawridi al-māʾ. Ilā ayna tatawajjahu qāfilatuk?',
    openingScholarEnglish: 'May your evening be blessed! Do you see that stone cairn upon the ridge? It points toward the water spring. Whither is your caravan bound?',
    starterReplies: [
      {
        arabic: 'قَاصِدُونَ الطَّائِفَ إِنْ شَاءَ اللهُ؛ كَمْ يَبْعُدُ مَوْرِدُ المَاءِ عَنْ هَذَا العَلَمِ؟',
        english: 'Bound for Al-Ṭāʾif, God willing; how far is the water spring from this stone landmark?',
      },
      {
        arabic: 'أَحْكَمْنَا الجُعْبَةَ وَالسَّرْجَ، فَدُلَّنَا عَلَى أَقْرَبِ مَسْلَكٍ آمِنٍ.',
        english: 'We have secured the quiver and saddle; guide us to the nearest safe route.',
      },
    ],
  },
  {
    id: 'souk-ukaz-wisdom',
    titleAr: 'سُوقُ عُكَاظ: حِكْمَةُ البَيَانِ',
    titleEn: 'Souk ʿUkāẓ: Council of Eloquence',
    settingAr: 'ساحة الإنشاد في سوق عكاظ حيث يتنافس الشعراء والبلغاء في فصاحة اللفظ.',
    settingEn: 'The eloquence assembly at Souk ʿUkāẓ where classical poets and scholars gather.',
    goalAr: 'شارك بحكمة عربية فصيحة أو اسأل عن الفرق بين فصحى قريش ولهجات القبائل.',
    goalEn: 'Offer a classical proverb or ask about Quraysh clarity versus tribal variants.',
    scholarRoleEn: 'A senior Hijazi arbiter of poetic meter and classical Arabic at Souk ʿUkāẓ',
    openingScholarArabic: 'أَنْعِمْتَ مَسَاءً فِي عُكَاظ! هُنَا تُوزَنُ الكَلِمَاتُ كَمَا يُوزَنُ الذَّهَبُ الخَالِصُ. مَا أَجْمَلُ حِكْمَةٍ تَحْفَظُهَا عَنِ الصِّدْقِ أَوِ الحِلْمِ؟',
    openingScholarTranslit: 'Anʿimta masāʾan fī ʿUkāẓ! Hunā tūzanu al-kalimātu kamā yūzanu al-dhahabu al-khāliṣ. Mā ajmalu ḥikmatin taḥfaẓuhā ʿani al-ṣidqi awi al-ḥilm?',
    openingScholarEnglish: 'Blessed evening at ʿUkāẓ! Here words are weighed like pure gold. What is the finest proverb you preserve regarding truthfulness or forbearance?',
    starterReplies: [
      {
        arabic: 'الصِّدْقُ عِمَادُ العَهْدِ، وَالحِكْمَةُ وَضْعُ كُلِّ لَفْظَةٍ فِي مَوْضِعِهَا.',
        english: 'Truthfulness is the pillar of a covenant, and wisdom is placing every word in its rightful station.',
      },
      {
        arabic: 'لِمَاذَا اخْتَارَتْ قُرَيْشٌ أَفْصَحَ الأَلْفَاظِ مِنْ قَبَائِلِ العَرَبِ؟',
        english: 'Why did Quraysh gather the clearest expressions from across the Arab tribes?',
      },
    ],
  },
];

export const DICTATION_DRILLS: DictationDrill[] = [
  {
    id: 'dict-1',
    levelAr: 'المستوى ١ · جملة بسيطة',
    levelEn: 'Level 1 · Core Phrase',
    arabicTarget: 'لِسَانٌ عَرَبِيٌّ مُبِينٌ',
    hintRootAr: 'الجذر: ل س ن / ع ر ب / ب ي ن',
    hintRootEn: 'Roots: L-S-N / ʿ-R-B / B-Y-N',
    englishMeaning: 'A clear, articulate Arabic tongue.',
    grammarNoteAr: 'نعتان مرفوعان بتنوين الضمّ يطابقان المنعوت «لِسَانٌ».',
    grammarNoteEn: 'Two nominative adjectives with -un tanwīn agreeing with “lisānun”.',
  },
  {
    id: 'dict-2',
    levelAr: 'المستوى ١ · الإسناد الفعلي',
    levelEn: 'Level 1 · Verbal Sentence',
    arabicTarget: 'كَتَبَ الكَاتِبُ العَهْدَ عَلَى الأَدِيمِ',
    hintRootAr: 'الجذر: ك ت ب / ع هـ د / أ د م',
    hintRootEn: 'Roots: K-T-B / ʿ-H-D / ʾ-D-M',
    englishMeaning: 'The scribe inscribed the covenant upon prepared leather.',
    grammarNoteAr: 'فعل + فاعل مرفوع (-ُ) + مفعول به منصوب (-َ) + جار ومجرور (-ِ).',
    grammarNoteEn: 'Verb + Nominative Subject (-u) + Accusative Object (-a) + Genitive (-i).',
  },
  {
    id: 'dict-3',
    levelAr: 'المستوى ٢ · الاسمية والتشبيه',
    levelEn: 'Level 2 · Nominal Metaphor',
    arabicTarget: 'العِلْمُ نُورٌ يَهْدِي فِي الظَّلَامِ',
    hintRootAr: 'الجذر: ع ل م / ن و ر / هـ د ي',
    hintRootEn: 'Roots: ʿ-L-M / N-W-R / H-D-Y',
    englishMeaning: 'Knowledge is a light that guides through darkness.',
    grammarNoteAr: 'مبتدأ مرفوع (-ُ) + خبر مرفوع (-ٌ) + جملة وصفية.',
    grammarNoteEn: 'Mubtadaʾ (-u) + Khabar (-un) followed by a descriptive verbal clause.',
  },
  {
    id: 'dict-4',
    levelAr: 'المستوى ٢ · أدوات الرحلة',
    levelEn: 'Level 2 · Desert Gear',
    arabicTarget: 'حَفِظَ السِّهَامَ فِي الجُعْبَةِ المَشْدُودَةِ',
    hintRootAr: 'الجذر: ح ف ظ / س هـ م / ج ع ب',
    hintRootEn: 'Roots: Ḥ-F-Ẓ / S-H-M / J-ʿ-B',
    englishMeaning: 'He secured the arrows inside the strapped quiver.',
    grammarNoteAr: '«السِّهَامَ» منصوب مفعول به، و«الجُعْبَةِ» مجرور بحرف الجر «فِي».',
    grammarNoteEn: 'al-sihāma (-a) is direct object; al-juʿbati (-i) is governed by fī.',
  },
  {
    id: 'dict-5',
    levelAr: 'المستوى ٣ · التوكيد بـ «إِنَّ»',
    levelEn: 'Level 3 · Emphasis with Inna',
    arabicTarget: 'إِنَّ الصِّدْقَ عِمَادُ الأَمَانَةِ وَالسَّلَامَةِ',
    hintRootAr: 'الجذر: ص د ق / ع م د / أ م ن',
    hintRootEn: 'Roots: Ṣ-D-Q / ʿ-M-D / ʾ-M-N',
    englishMeaning: 'Truly, truthfulness is the pillar of trustworthiness and peace.',
    grammarNoteAr: '«إِنَّ» تنصب اسمها «الصِّدْقَ» (-َ) وترفع خبرها «عِمَادُ» (-ُ).',
    grammarNoteEn: 'Inna governs its noun accusative (-a) and predicate nominative (-u).',
  },
  {
    id: 'dict-6',
    levelAr: 'المستوى ٣ · التقديم البلاغي',
    levelEn: 'Level 3 · Rhetorical Fronting',
    arabicTarget: 'أَضَاءَ القَمَرُ الوَادِيَ وَالبَادِيَةَ',
    hintRootAr: 'الجذر: ض و أ / ق م ر / و د ي',
    hintRootEn: 'Roots: Ḍ-W-ʾ / Q-M-R / W-D-Y',
    englishMeaning: 'The moon illuminated the valley and the open desert.',
    grammarNoteAr: 'لاحظ حرف الضاد المفخّم في «أَضَاءَ» وتفريق الفاعل (-ُ) عن المفعول (-َ).',
    grammarNoteEn: 'Note emphatic Ḍād in aḍāʾa and clear case distinction (-u vs -a).',
  },
];

export const SPEECH_DRILLS: SpeechDrill[] = [
  {
    id: 'spk-dhad',
    focusLetterAr: 'ض — الضَّاد',
    focusSkillAr: 'مخرج الضاد الفصيح (حافة اللسان مع الأضراس العليا)',
    focusSkillEn: 'True Hijazi Ḍād articulation (tongue side vs. upper molars, not soft Dāl)',
    arabicPhrase: 'أَضَاءَ القَمَرُ فِي الفَضَاءِ الفَسِيحِ',
    translit: 'Aḍāʾa al-qamaru fī al-faḍāʾi al-fasīḥ',
    englishMeaning: 'The moon shone brightly across the wide expanse.',
    coachingCueAr: 'فخّم الضاد من حافة اللسان دون قلقلة، وأشبع ضمّة «القَمَرُ» وكسرة «الفَضَاءِ».',
    coachingCueEn: 'Anchor heavy Ḍād along the upper molars without turning it into plain “d”, and clearly voice the -u and -i endings.',
  },
  {
    id: 'spk-qaf',
    focusLetterAr: 'ق — القَاف',
    focusSkillAr: 'مخرج القاف العميق (أقصى اللسان مع الحنك اللحمي)',
    focusSkillEn: 'Deep uvular Qāf articulation (distinct from front Kāf and colloquial glottal stop)',
    arabicPhrase: 'قَرَأَ القَارِئُ فِي الرِّوَاقِ القَدِيمِ',
    translit: 'Qaraʾa al-qāriʾu fī al-riwāqi al-qadīm',
    englishMeaning: 'The reciter read aloud inside the ancient portico.',
    coachingCueAr: 'انطق القاف من أقصى الحنك بقوة رصينة ولا تُضعف الهمزة في «قَرَأَ» و«القَارِئُ».',
    coachingCueEn: 'Articulate Qāf firmly from the back soft palate, and clearly release each glottal Hamza.',
  },
  {
    id: 'spk-ayn',
    focusLetterAr: 'ع — العَيْن',
    focusSkillAr: 'مخرج العين الصافي من وسط الحلق',
    focusSkillEn: 'Clear pharyngeal ʿAyn from the mid-throat (distinct from Alif/Hamza)',
    arabicPhrase: 'عَرَفَ العَالِمُ العَلَمَ فِي عُكَاظَ',
    translit: 'ʿArafa al-ʿālimu al-ʿalama fī ʿUkāẓ',
    englishMeaning: 'The scholar recognized the landmark at ʿUkāẓ.',
    coachingCueAr: 'أخرج صوت العين بعذوبة من وسط الحلق في الكلمات الأربع مع ضبط الفتحة والكسرة.',
    coachingCueEn: 'Resonate ʿAyn smoothly from the mid-throat across all four words without clipping it into “a”.',
  },
  {
    id: 'spk-ha-sad',
    focusLetterAr: 'ح / ص — الحَاء وَالصَّاد',
    focusSkillAr: 'صفاء الحاء الحلقية وتفخيم الصاد المستعلية',
    focusSkillEn: 'Pure breathy Ḥāʾ + emphatic Ṣād contrast',
    arabicPhrase: 'صَحَّتِ الحِكْمَةُ بِالصِّدْقِ الصَّافِي',
    translit: 'Ṣaḥḥati al-ḥikmatu bi-l-ṣidqi al-ṣāfī',
    englishMeaning: 'Wisdom stood sound through pure truthfulness.',
    coachingCueAr: 'شدّد الحاء في «صَحَّتِ» بوضوح، وحافظ على إطباق الصاد لا السين.',
    coachingCueEn: 'Hold the doubled Ḥāʾ clearly and keep Ṣād thick/emphatic rather than whistling like Sīn.',
  },
  {
    id: 'spk-irab-endings',
    focusLetterAr: 'ـُ / ـَ / ـِ — أَوَاخِرُ الإِعْرَابِ',
    focusSkillAr: 'الحفاظ على حركات الإعراب أثناء الوصل الكلامي',
    focusSkillEn: 'Preserving final Rafʿ (-u), Naṣb (-a), and Jarr (-i) vowels in connected speech',
    arabicPhrase: 'كَتَبَ الكَاتِبُ العَهْدَ بِالمِدَادِ',
    translit: 'Kataba al-kātibu al-ʿahda bi-l-midād',
    englishMeaning: 'The scribe wrote the pact with ink.',
    coachingCueAr: 'أظهر ضمّة «الكَاتِبُ» وفتحة «العَهْدَ» بوضوح في النطق الموصول ولا تُسَكِّنهما.',
    coachingCueEn: 'Pronounce the final -u on al-kātibu and -a on al-ʿahda audibly instead of dropping them in modern colloquial pause.',
  },
  {
    id: 'spk-ta-ta',
    focusLetterAr: 'ت / ط — التَّاء وَالطَّاء',
    focusSkillAr: 'التمييز بين التاء المرقّقة والطاء المفخّمة',
    focusSkillEn: 'Distinguishing light dental Tāʾ from emphatic Ṭāʾ',
    arabicPhrase: 'طَلَبَ الطَّالِبُ الكِتَابَ بِتَأَنٍّ',
    translit: 'Ṭalaba al-ṭālibu al-kitāba bi-taʾannin',
    englishMeaning: 'The student sought the book with patience.',
    coachingCueAr: 'فخّم الطاء في أول الجملة ورقّق التاء في «الكِتَابَ» و«بِتَأَنٍّ».',
    coachingCueEn: 'Keep initial Ṭāʾ deep and emphatic while keeping Tāʾ light and crisp in al-kitāba.',
  },
];
