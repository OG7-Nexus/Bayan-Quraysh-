import { VerificationKind } from './references';

export interface MatnWordToken {
  word: string;
  roleAr: string;
  roleEn: string;
  glossAr: string;
  glossEn: string;
}

export interface ChapterQuestion {
  id: string;
  promptAr: string;
  promptEn: string;
  optionsAr: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationAr: string;
  explanationEn: string;
}

export interface ChapterCitation {
  bookAr: string;
  bookEn: string;
  authorAr: string;
  authorEn: string;
  chapterRefAr: string;
  chapterRefEn: string;
  verificationKind: VerificationKind;
}

export interface TextbookChapter {
  id: string;
  chapterIndex: number;
  levelBand: 'foundations' | 'core_syntax' | 'advanced_modifiers';
  chapterNumAr: string;
  chapterNumEn: string;
  sourceBookAr: string;
  sourceBookEn: string;
  titleAr: string;
  titleEn: string;
  matnArabic: string;
  matnTranslit: string;
  matnEnglish: string;
  citations: ChapterCitation[];
  tokens: MatnWordToken[];
  readingTitleAr: string;
  readingTitleEn: string;
  passageVocalized: string;
  passageUnvocalized: string;
  passageEnglish: string;
  heritageNotes: Array<{
    termAr: string;
    noteAr: string;
    noteEn: string;
  }>;
  questions: ChapterQuestion[];
}

export const TEXTBOOK_CHAPTERS: TextbookChapter[] = [
  {
    id: 'ch1-kalam',
    chapterIndex: 1,
    levelBand: 'foundations',
    chapterNumAr: 'الفصل ٠١',
    chapterNumEn: 'Chapter 01',
    sourceBookAr: 'متن الآجرّوميّة · بابُ الكَلَام',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Bab al-Kalām',
    titleAr: 'أَقْسَامُ الكَلَامِ وَعَلَامَاتُهُ',
    titleEn: 'Speech & Its Three Pillars: Noun, Verb, Particle',
    matnArabic:
      'الكَلَامُ هُوَ اللَّفْظُ المُرَكَّبُ المُفِيدُ بِالوَضْعِ، وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.',
    matnTranslit:
      'Al-kalāmu huwa al-lafẓu al-murakkabu al-mufīdu bi-l-waḍʿ, wa aqsāmuhu thalāthatun: ismun, wa fiʿlun, wa ḥarfun jāʾa li-maʿnā.',
    matnEnglish:
      'Speech (al-kalām) is an articulated utterance, composed of words, conveying a complete benefit, according to Arabic convention. Its divisions are three: Noun (ism), Verb (fiʿl), and a Particle (ḥarf) that brings relational meaning.',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي (ت ٧٢٣ هـ)',
        authorEn: 'Ibn Ājurrūm (d. 723 AH)',
        chapterRefAr: 'باب الكلام وعلامات الاسم والفعل والحرف',
        chapterRefEn: 'Chapter 1: Types of Kalām and Word-Class Signs',
        verificationKind: 'primary_text',
      },
      {
        bookAr: 'الكتاب',
        bookEn: 'Al-Kitāb',
        authorAr: 'سيبويه (ت ١٨٠ هـ)',
        authorEn: 'Sībawayh (d. 180 AH)',
        chapterRefAr: 'باب علم ما الكلم من العربية (١ / ١٢)',
        chapterRefEn: 'Bab ʿIlm mā al-Kalim min al-ʿArabiyyah (Vol. 1, p. 12)',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'اللَّفْظُ',
        roleAr: 'خبر مرفوع بالضمّة',
        roleEn: 'Predicate (Rafʿ -u)',
        glossAr: 'الصوت المشتمل على بعض الحروف الهجائية.',
        glossEn: 'Audible articulated sound using Arabic letters.',
      },
      {
        word: 'المُرَكَّبُ',
        roleAr: 'نعت مرفوع',
        roleEn: 'Adjective (Rafʿ)',
        glossAr: 'ما تركّب من كلمتين فأكثر إسنادياً.',
        glossEn: 'Composed of at least two words forming an intelligible predicate.',
      },
      {
        word: 'المُفِيدُ',
        roleAr: 'نعت ثانٍ مرفوع',
        roleEn: 'Second Adjective',
        glossAr: 'ما أفاد فائدةً يحسن سكوت المتكلّم والسامع عليها.',
        glossEn: 'Complete enough that the listener is not left in suspense.',
      },
      {
        word: 'اسْمٌ / فِعْلٌ / حَرْفٌ',
        roleAr: 'أقسام الكلمة الثلاثة',
        roleEn: 'Three Word Classes',
        glossAr: 'الاسم يُعرف بالجرّ والتنوين، والفعل بالزمن، والحرف بالربط.',
        glossEn: 'Nouns accept Jarr & Tanwīn; Verbs anchor time; Particles link meanings.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: أَدَبُ المَجْلِسِ وَالقَلَمِ',
    readingTitleEn: 'Graded Hijazi Reading: Etiquette of the Study Circle & Reed Pen',
    passageVocalized:
      'أَشْرَقَ النُّورُ عَلَى رِوَاقِ مَكَّةَ، فَجَلَسَ الطَّالِبُ فِي سَكِينَةٍ، وَأَخْرَجَ القَلَمَ القَصَبِيَّ وَالأَدِيمَ. قَالَ المُعَلِّمُ: يَا بُنَيَّ، الكَلَامُ الفَصِيحُ مِيزَانُ العَقْلِ، فَتَأَمَّلْ فِي الجُذُورِ قَبْلَ النُّطْقِ.',
    passageUnvocalized:
      'أشرق النور على رواق مكة، فجلس الطالب في سكينة، وأخرج القلم القصبي والأديم. قال المعلم: يا بني، الكلام الفصيح ميزان العقل، فتأمل في الجذور قبل النطق.',
    passageEnglish:
      'Morning light shone across the courtyard portico of Makkah. The student sat in serenity and brought out his trimmed reed pen and prepared leather sheet. The teacher said: “My son, eloquent speech is the scale of the mind; reflect upon the roots before uttering a word.”',
    heritageNotes: [
      {
        termAr: 'الرِّوَاق',
        noteAr: 'السقيفة أو الممر المسقوف حول صحن الدار أو المسجد تُعقد فيه مجالس العلم (لسان العرب).',
        noteEn: 'A shaded stone portico around a courtyard where 7th-century learning circles met (Lisān al-ʿArab).',
      },
      {
        termAr: 'الأَدِيم',
        noteAr: 'الجلد المدبوغ المصقول الذي كُتبت عليه العهود والرسائل في الحجاز (مقاييس اللغة).',
        noteEn: 'Tanned leather parchment used in 7th-century Hijaz for formal writing (Maqāyīs al-Lughah).',
      },
    ],
    questions: [
      {
        id: 'ch1-q1',
        promptAr: 'لماذا لا يُعدّ قولك «إِنْ جَلَسَ الطَّالِبُ» كلاماً تامّاً عند النُحاة؟',
        promptEn: 'Why is “If the student sat…” NOT complete kalām according to Al-Ājurrūmiyyah?',
        optionsAr: [
          'لأنه غيرُ مُفيدٍ فائدةً تامّةً يحسن السكوتُ عليها',
          'لأنه لا يحتوي على حرف جرّ',
          'لأنه مكتوبٌ بالرسم الحجازي',
          'لأن «جلس» اسمٌ وليس فعلاً',
        ],
        optionsEn: [
          'Because it lacks a complete benefit (mufīd); the listener awaits the result',
          'Because it lacks a preposition',
          'Because it is written in Hijazi script',
          'Because “sat” is classified as a noun',
        ],
        correctIndex: 0,
        explanationAr:
          'الكلام التامّ يشترط «الإفادة»؛ والشرط بلا جواب يُبقي السامع منتظراً فلم تحصل الفائدة التامة.',
        explanationEn:
          'Complete kalām requires mufīd (completeness). A conditional clause without its main clause leaves the listener waiting.',
      },
      {
        id: 'ch1-q2',
        promptAr: 'في عبارة «فِي سَكِينَةٍ»، ما العلامة التي أثبتت أن «سَكِينَةٍ» اسمٌ؟',
        promptEn: 'In “fī sakīnatin”, which signs prove “sakīnah” is a Noun (Ism)?',
        optionsAr: [
          'دخول حرف الجرّ (فِي) والتنوين والكسرة',
          'دلالتها على الزمن الماضي',
          'بدؤها بحرف السين',
          'كونها كلمة واحدة مفردة',
        ],
        optionsEn: [
          'Accepting the preposition (fī), genitive kasrah, and tanwīn (-in)',
          'Indicating past tense',
          'Starting with the letter Sīn',
          'Being a single word',
        ],
        correctIndex: 0,
        explanationAr:
          'من علامات الاسم في الآجرومية الخفضُ والتنوين ودخول حروف الخفض مثل «فِي».',
        explanationEn:
          'Al-Ājurrūmiyyah identifies nouns by accepting genitive case (khafḍ), tanwīn, and prepositions like fī.',
      },
    ],
  },
  {
    id: 'ch2-irab',
    chapterIndex: 2,
    levelBand: 'foundations',
    chapterNumAr: 'الفصل ٠٢',
    chapterNumEn: 'Chapter 02',
    sourceBookAr: 'متن الآجرّوميّة · بابُ الإِعْرَابِ وَمَعْرِفَةُ عَلَامَاتِهِ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Al-Iʿrāb & Its Signs',
    titleAr: 'بَابُ الإِعْرَابِ وَتَغَيُّرِ أَوَاخِرِ الكَلِمِ',
    titleEn: 'Al-Iʿrāb: Why Word Endings Shift by Grammatical Role',
    matnArabic:
      'الإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الكَلِمِ لِاخْتِلَافِ العَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظاً أَوْ تَقْدِيراً، وَأَقْسَامُهُ أَرْبَعَةٌ: رَفْعٌ، وَنَصْبٌ، وَخَفْضٌ، وَجَزْمٌ.',
    matnTranslit:
      'Al-iʿrābu huwa taghyīru awākhiri al-kalimi li-khtilāfi al-ʿawāmili al-dākhilati ʿalayhā lafẓan aw taqdīran, wa aqsāmuhu arbaʿatun: rafʿun, wa naṣbun, wa khafḍun, wa jazmun.',
    matnEnglish:
      'Iʿrāb is the change in word endings caused by varying grammatical governors entering upon them, either audibly or implicitly. Its four categories are Rafʿ (-u), Naṣb (-a), Khafḍ/Jarr (-i), and Jazm (zero-ending in verbs).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب الإعراب وباب معرفة علامات الإعراب',
        chapterRefEn: 'Chapters on Al-Iʿrāb & Recognizing Case Signs',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'أَوَاخِرِ الكَلِمِ',
        roleAr: 'موضع الإعراب',
        roleEn: 'Locus of Iʿrāb',
        glossAr: 'الحرف الأخير من الكلمة المعربة؛ أما البنية الداخلية فيتولاها الصرف.',
        glossEn: 'Only the final ending shifts for syntax (Naḥw); internal stems belong to morphology (Ṣarf).',
      },
      {
        word: 'رَفْعٌ (ـُ) / نَصْبٌ (ـَ)',
        roleAr: 'مشتركان بين الاسم والمضارع',
        roleEn: 'Shared: Nominative / Accusative',
        glossAr: 'الرفع والنصب يدخلان الأسماء والأفعال المضارعة.',
        glossEn: 'Both nouns and present verbs accept Rafʿ (-u) and Naṣb (-a).',
      },
      {
        word: 'خَفْضٌ (ـِ) / جَزْمٌ (ـْ)',
        roleAr: 'مختصّان بالاسم / بالفعل',
        roleEn: 'Exclusive: Genitive / Jussive',
        glossAr: 'الخفض للأسماء وحدها، والجزم للأفعال المضارعة وحدها.',
        glossEn: 'Khafḍ belongs exclusively to nouns; Jazm belongs exclusively to verbs.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: العَهْدُ عَلَى الأَدِيمِ',
    readingTitleEn: 'Graded Hijazi Reading: The Pact on Prepared Leather',
    passageVocalized:
      'كَتَبَ الأَمِينُ العَهْدَ بِالمِدَادِ الصَّافِي عَلَى الأَدِيمِ، ثُمَّ قَرَأَ المَكْتُوبَ جَهْراً أَمَامَ الأَعْيَانِ. لَمْ يَتْرُكِ الكَاتِبُ حَرْفاً مُبْهَماً، بَلْ أَوْضَحَ كُلَّ شَرْطٍ لِيَثْبُتَ الصِّدْقُ بَيْنَ القَبَائِلِ.',
    passageUnvocalized:
      'كتب الأمين العهد بالمداد الصافي على الأديم، ثم قرأ المكتوب جهرا أمام الأعيان. لم يترك الكاتب حرفا مبهما، بل أوضح كل شرط ليثبت الصدق بين القبائل.',
    passageEnglish:
      'The trusted custodian inscribed the pact in clear ink upon prepared leather, then read the document aloud before the elders. The scribe left not a single letter ambiguous; rather, he clarified every clause so truthfulness would endure among the tribes.',
    heritageNotes: [
      {
        termAr: 'المِدَاد',
        noteAr: 'الحبر الذي يُمدّ به القلم القصبي (لسان العرب — مادة م د د).',
        noteEn: 'Traditional carbon-and-gum ink into which the reed pen was dipped (Lisān al-ʿArab).',
      },
      {
        termAr: 'لَمْ يَتْرُكِ',
        noteAr: 'مجزوم بـ«لَمْ» وحُرّك بالكسر منعاً لالتقاء الساكنين مع لام التعريف.',
        noteEn: 'Jussive (-0) due to “lam”, taking a liaison -i only to bridge into the following definite article.',
      },
    ],
    questions: [
      {
        id: 'ch2-q1',
        promptAr: 'أيّ قسمٍ من أقسام الإعراب يختصّ بالأسماء وحدها ولا يدخل الأفعال؟',
        promptEn: 'Which category of Iʿrāb belongs exclusively to Nouns and never enters Verbs?',
        optionsAr: ['الخَفْض (الجرّ)', 'الرَّفْع', 'النَّصْب', 'الجَزْم'],
        optionsEn: ['Khafḍ (Genitive / Jarr)', 'Rafʿ (Nominative)', 'Naṣb (Accusative)', 'Jazm (Jussive)'],
        correctIndex: 0,
        explanationAr:
          'في متن الآجرّوميّة: «فللأسماء من ذلك الرفع والنصب والخفض ولا جزم فيها، وللأفعال الرفع والنصب والجزم ولا خفض فيها».',
        explanationEn:
          'Al-Ājurrūmiyyah states: nouns receive Rafʿ, Naṣb, and Khafḍ (no Jazm); verbs never receive Khafḍ.',
      },
    ],
  },
  {
    id: 'ch3-marifah',
    chapterIndex: 3,
    levelBand: 'foundations',
    chapterNumAr: 'الفصل ٠٣',
    chapterNumEn: 'Chapter 03',
    sourceBookAr: 'متن الآجرّوميّة · بابُ المَعْرِفَةِ وَالنَّكِرَةِ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Definite vs. Indefinite Nouns',
    titleAr: 'النَّكِرَةُ وَالمَعَارِفُ الخَمْسُ وَالضَّمَائِرُ',
    titleEn: 'Indefinite Nouns, Pronouns & the Five Definite Classes',
    matnArabic:
      'المَعْرِفَةُ خَمْسَةُ أَشْيَاءَ: الاِسْمُ المُضْمَرُ نَحْوُ أَنَا وَأَنْتَ، وَالاِسْمُ العَلَمُ نَحْوُ مَكَّةَ، وَالاِسْمُ المُبْهَمُ نَحْوُ هَذَا وَالَّذِي، وَالاِسْمُ الَّذِي فِيهِ الأَلِفُ وَاللَّامُ، وَمَا أُضِيفَ إِلَى وَاحِدٍ مِنْ هَذِهِ الأَرْبَعَةِ.',
    matnTranslit:
      'Al-maʿrifatu khamsatu ashyāʾ: al-ismu al-muḍmaru naḥwu anā wa anta, wa-l-ismu al-ʿalamu naḥwu Makkah, wa-l-ismu al-mubhamu naḥwu hādhā wa-lladhī, wa-l-ismu alladhī fīhi al-alifu wa-l-lām, wa mā uḍīfa ilā wāḥidin min hādhihi al-arbaʿah.',
    matnEnglish:
      'Definite nouns (al-maʿrifah) are of five types: Pronouns (anā, anta), Proper Nouns (Makkah), Demonstratives/Relatives (hādhā, alladhī), Nouns prefixed by al- (al-qalam), and any noun annexed to one of these four (qalamu al-kātib).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'فصل المعرفة والنكرة في باب النعت',
        chapterRefEn: 'Section on Definite and Indefinite Nouns',
        verificationKind: 'primary_text',
      },
      {
        bookAr: 'شرح قطر الندى وبلّ الصدى',
        bookEn: 'Sharḥ Qaṭr al-Nadā',
        authorAr: 'ابن هشام الأنصاري (ت ٧٦١ هـ)',
        authorEn: 'Ibn Hishām al-Anṣārī (d. 761 AH)',
        chapterRefAr: 'باب النكرة والمعرفة وأقسام الضمير',
        chapterRefEn: 'Chapter on Indefinites, Pronouns, and Definiteness Scale',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'الاِسْمُ المُضْمَرُ',
        roleAr: 'أعرف المعارف',
        roleEn: 'Pronouns (Most Definite)',
        glossAr: 'الضمائر المنفصلة والمتصلة (أَنَا، نَحْنُ، هُوَ، كِتَابُكَ).',
        glossEn: 'Standalone and attached pronouns referring directly to speaker, listener, or absent subject.',
      },
      {
        word: 'العَلَمُ وَالمُبْهَمُ',
        roleAr: 'أسماء البقاع والأماكن والإشارة',
        roleEn: 'Proper Names & Demonstratives',
        glossAr: 'أسماء البلدان والوديان (مَكَّةَ، عُكَاظَ) وأسماء الإشارة والموصول.',
        glossEn: 'Named locations (Makkah, ʿUkāẓ) plus demonstratives (hādhā) and relatives (alladhī).',
      },
      {
        word: 'المُضَافُ إِلَى مَعْرِفَةٍ',
        roleAr: 'يكتسب التعريف بالإضافة',
        roleEn: 'Definite by Annexation (Iḍāfah)',
        glossAr: 'كلمة «قَلَم» وحدها نكرة، أما «قَلَمُ الطَّالِبِ» فمعرفة بالإِضافة.',
        glossEn: '“qalam” alone is indefinite, yet “qalamu al-ṭālibi” becomes definite via Iḍāfah.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: مَكَّةُ وَسُوقُ عُكَاظَ',
    readingTitleEn: 'Graded Hijazi Reading: Named Lands & Definiteness in Travel',
    passageVocalized:
      'هَذَا طَرِيقٌ مَعْرُوفٌ، وَذَلِكَ جَبَلٌ عَالٍ يُشْرِفُ عَلَى الوَادِي. أَنْتَ تَحْمِلُ كِتَابَ الرَّحَّالَةِ، وَنَحْنُ نَسْتَرْشِدُ بِالعَلَمِ الَّذِي بَنَاهُ القَوْمُ قَرِيباً مِنْ مَكَّةَ.',
    passageUnvocalized:
      'هذا طريق معروف، وذلك جبل عال يشرف على الوادي. أنت تحمل كتاب الرحالة، ونحن نسترشد بالعلم الذي بناه القوم قريبا من مكة.',
    passageEnglish:
      'This is a well-known trail, and that is a lofty mountain overlooking the valley. You carry the traveler’s book, and we take guidance by the stone landmark which the people built near Makkah.',
    heritageNotes: [
      {
        termAr: 'كِتَابَ الرَّحَّالَةِ',
        noteAr: 'اكتسب «كِتَاب» التعريف بإضافته إلى المعرّف بأل «الرَّحَّالَة».',
        noteEn: '“kitāb” gained definiteness cleanly through Iḍāfah to definite “al-raḥḥālah”.',
      },
    ],
    questions: [
      {
        id: 'ch3-q1',
        promptAr: 'ما الذي حوّل كلمة «طَرِيقٌ» في النص إلى معرفةٍ لو قلنا «طَرِيقُ الطَّائِفِ»؟',
        promptEn: 'What makes “ṭarīq” definite in the phrase “ṭarīqu al-Ṭāʾif”?',
        optionsAr: [
          'إضافته إلى الاسم العَلَم «الطَّائِفِ»',
          'دخول التنوين عليه',
          'كونه مفرداً مذكّراً',
          'وقوعه بعد فعل ماضٍ',
        ],
        optionsEn: [
          'Its annexation (Iḍāfah) to the proper noun Al-Ṭāʾif',
          'Adding tanwīn to it',
          'Being masculine singular',
          'Following a past verb',
        ],
        correctIndex: 0,
        explanationAr:
          'المضاف إلى معرفة (مثل العلم أو المعرّف بأل) يكتسب التعريف مباشرةً.',
        explanationEn:
          'Any noun annexed to one of the four definite classes becomes definite.',
      },
    ],
  },
  {
    id: 'ch4-afal',
    chapterIndex: 4,
    levelBand: 'foundations',
    chapterNumAr: 'الفصل ٠٤',
    chapterNumEn: 'Chapter 04',
    sourceBookAr: 'متن الآجرّوميّة · بابُ الأَفْعَالِ وَالنَّوَاصِبِ وَالجَوَازِمِ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Verbs, Subjunctive & Jussive Governors',
    titleAr: 'الأَفْعَالُ الثَّلَاثَةُ وَعَوَامِلُ المُضَارِعِ (لَنْ / لَمْ)',
    titleEn: 'Three Verb Tenses & How Governors Reshape Present Verbs',
    matnArabic:
      'الأَفْعَالُ ثَلَاثَةٌ: مَاضٍ وَمُضَارِعٌ وَأَمْرٌ؛ فَالْمَاضِي مَفْتُوحُ الآخِرِ أَبَداً، وَالأَمْرُ مَجْزُومٌ أَبَداً، وَالمُضَارِعُ مَرْفُوعٌ حَتَّى يَدْخُلَ عَلَيْهِ نَاصِبٌ كـ«أَنْ» وَ«لَنْ» أَوْ جَازِمٌ كـ«لَمْ» وَ«لَا» النَّاهِيَةِ.',
    matnTranslit:
      'Al-afʿālu thalāthatun: māḍin wa muḍāriʿun wa amr; fa-l-māḍī maftūḥu al-ākhiri abadan, wa-l-amru majzūmun abadan, wa-l-muḍāriʿu marfūʿun ḥattā yadkhula ʿalayhi nāṣibun (an, lan) aw jāzimun (lam, lā).',
    matnEnglish:
      'Verbs are three: Past (ending fixed on fatḥah), Command (built on Jazm), and Present (nominative -u until governed by a Naṣb particle like an/lan turning it -a, or a Jazm particle like lam turning it vowelless).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب الأفعال ونواصب المضارع وجوازمه',
        chapterRefEn: 'Chapter on Verbs, Nawāṣib & Jawāzim',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'يَكْتُبُ (مرفوع)',
        roleAr: 'فعل مضارع مجرّد عن الناصب والجازم',
        roleEn: 'Default Present (-u)',
        glossAr: 'الضمة تدل على إثبات الفعل في الحال أو الاستقبال.',
        glossEn: 'Un-governed present verbs default to -u.',
      },
      {
        word: 'لَنْ يَكْتُبَ (منصوب)',
        roleAr: 'منصوب بـ«لَنْ» وعلامته الفتحة',
        roleEn: 'Negated Future (-a)',
        glossAr: '«لَنْ» تنفي المستقبل بقوة وتنصب آخر المضارع.',
        glossEn: '“lan” strongly negates the future and flips -u to -a.',
      },
      {
        word: 'لَمْ يَكْتُبْ (مجزوم)',
        roleAr: 'مجزوم بـ«لَمْ» وعلامته السكون',
        roleEn: 'Negated Past (-0)',
        glossAr: '«لَمْ» تقلب زمن المضارع إلى الماضي المنفي وتُسَكّن آخره.',
        glossEn: '“lam” shifts meaning into the negated past and trims off the final vowel.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: وَصِيَّةُ الكَاتِبِ الأَمِينِ',
    readingTitleEn: 'Graded Hijazi Reading: Counsel of the Master Scribe',
    passageVocalized:
      'لَمْ يُهْمِلِ الكَاتِبُ وَصِيَّةَ أُسْتَاذِهِ، بَلْ حَرَصَ أَنْ يَضْبِطَ كُلَّ حَرْفٍ؛ وَقَالَ: لَنْ أُضَيِّعَ الفَصَاحَةَ بِالعَجَلَةِ، فَاكْتُبْ بِرِفْقٍ وَلَا تَتْرُكِ التَّأَمُّلَ.',
    passageUnvocalized:
      'لم يهمل الكاتب وصية أستاذه، بل حرص أن يضبط كل حرف؛ وقال: لن أضيع الفصاحة بالعجلة، فاكتب برفق ولا تترك التأمل.',
    passageEnglish:
      'The scribe did not neglect his teacher’s counsel; rather he strove to mark every letter precisely, saying: “I shall never forfeit eloquence to haste. So write with care, and do not abandon reflection.”',
    heritageNotes: [
      {
        termAr: 'لَا تَتْرُكِ',
        noteAr: '«لَا» الناهية تجزم الفعل المضارع بالسكون.',
        noteEn: 'Prohibitive “lā” places the verb in Jazm.',
      },
    ],
    questions: [
      {
        id: 'ch4-q1',
        promptAr: 'ما أثر دخول «لَنْ» على الفعل المضارع «يَقْرَأُ»؟',
        promptEn: 'What change does “lan” apply to the present verb “yaqraʾu”?',
        optionsAr: [
          'تنصبه بالفتحة فيصير «لَنْ يَقْرَأَ»',
          'تجزمه بالسكون فيصير «لَنْ يَقْرَأْ»',
          'تجره بالكسرة',
          'تتركه مرفوعاً بالضمّة',
        ],
        optionsEn: [
          'Marks it accusative/subjunctive (-a): “lan yaqraʾa”',
          'Marks it jussive (-0): “lan yaqraʾ”',
          'Marks it genitive (-i)',
          'Leaves it nominative (-u)',
        ],
        correctIndex: 0,
        explanationAr: '«لَنْ» من أدوات النصب التي تقلب ضمة المضارع إلى فتحة وتنفي المستقبل.',
        explanationEn: '“lan” belongs to Nawāṣib: it shifts -u to -a and expresses firm future negation.',
      },
    ],
  },
  {
    id: 'ch5-marfuat',
    chapterIndex: 5,
    levelBand: 'core_syntax',
    chapterNumAr: 'الفصل ٠٥',
    chapterNumEn: 'Chapter 05',
    sourceBookAr: 'متن الآجرّوميّة · المَرْفُوعَات: الفَاعِلُ وَالمُبْتَدَأُ وَالخَبَرُ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Core Nominative Pillars',
    titleAr: 'الفَاعِلُ وَالمُبْتَدَأُ وَالخَبَرُ',
    titleEn: 'Nominal & Verbal Pillars: Fāʿil, Mubtadaʾ & Khabar',
    matnArabic:
      'الفَاعِلُ هُوَ الاسْمُ المَرْفُوعُ المَذْكُورُ قَبْلَهُ فِعْلُهُ، وَالمُبْتَدَأُ هُوَ الاسْمُ المَرْفُوعُ العَارِي عَنِ العَوَامِلِ اللَّفْظِيَّةِ، وَالخَبَرُ هُوَ الجُزْءُ المُتِمُّ لِلْفَائِدَةِ.',
    matnTranslit:
      'Al-fāʿilu huwa al-ismu al-marfūʿu al-madhkūru qablahu fiʿluhu; wa-l-mubtadaʾu huwa al-ismu al-marfūʿu al-ʿārī ʿani al-ʿawāmili al-lafẓiyyah, wa-l-khabaru huwa al-juzʾu al-mutimmu li-l-fāʾidah.',
    matnEnglish:
      'The Fāʿil is the nominative noun preceded by its verb. The Mubtadaʾ is the nominative subject free of verbal governors, and the Khabar is the predicate completing the statement.',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب الفاعل وباب المبتدأ والخبر',
        chapterRefEn: 'Chapters on Al-Fāʿil and Mubtadaʾ & Khabar',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'المَرْفُوعُ (ـُ)',
        roleAr: 'سمة العُمدة في الإسناد',
        roleEn: 'Structural Pillar Case',
        glossAr: 'كل ركن أصلي في الجملة الفعلية أو الاسمية يكون مرفوعاً في الأصل.',
        glossEn: 'Primary pillars of both verbal and nominal sentences stand in Rafʿ.',
      },
      {
        word: 'المُبْتَدَأُ وَالخَبَرُ',
        roleAr: 'ركنا الجملة الاسمية',
        roleEn: 'Nominal Sentence Pair',
        glossAr: 'مثال: «النَّجْمُ دَلِيلُ اللَّيْلِ» — كلا الركنين مرفوع.',
        glossEn: 'Example: “Al-najmu dalīlu al-layli” — both subject and predicate carry -u.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: الهِدَايَةُ بِالنُّجُومِ وَالأَعْلَامِ',
    readingTitleEn: 'Graded Hijazi Reading: Wayfinding by Stars and Desert Cairns',
    passageVocalized:
      'النَّجْمُ دَلِيلُ اللَّيْلِ، وَالعَلَمُ حَارِسُ الطَّرِيقِ فِي النَّهَارِ. سَارَتِ القَافِلَةُ تَحْتَ قُبَّةِ السَّمَاءِ الصَّافِيَةِ، فَعَرَفَ الدَّلِيلُ مَوْضِعَ المَاءِ قَبْلَ طُلُوعِ الفَجْرِ.',
    passageUnvocalized:
      'النجم دليل الليل، والعلم حارس الطريق في النهار. سارت القافلة تحت قبة السماء الصافية، فعرف الدليل موضع الماء قبل طلوع الفجر.',
    passageEnglish:
      'The star is the guide of night, and the stone cairn is the guardian of the trail by day. The caravan journeyed beneath the clear sky, and the guide recognized the water-spring before daybreak.',
    heritageNotes: [
      {
        termAr: 'العَلَمُ',
        noteAr: 'حجارة تُجمع في الصحراء على هيئة منار للاهتداء (لسان العرب).',
        noteEn: 'Stacked stone landmark set along Hijazi valleys to keep travelers on course (Lisān al-ʿArab).',
      },
    ],
    questions: [
      {
        id: 'ch5-q1',
        promptAr: 'ما نوع جملة «النَّجْمُ دَلِيلُ اللَّيْلِ» وما إعراب «دَلِيلُ»؟',
        promptEn: 'What sentence type is “Al-najmu dalīlu al-layli”, and what is the case of “dalīlu”?',
        optionsAr: [
          'جملة اسمية، و«دَلِيلُ» خبر مرفوع وعلامة رفعه الضمّة',
          'جملة فعلية، و«دَلِيلُ» مفعول به',
          'جملة اسمية، و«دَلِيلُ» مجرور بالكسرة',
          'تركيب نعتي غير مفيد',
        ],
        optionsEn: [
          'Nominal sentence; dalīlu is a nominative Khabar (-u)',
          'Verbal sentence; dalīlu is a direct object',
          'Nominal sentence; dalīlu is genitive',
          'Incomplete adjective phrase',
        ],
        correctIndex: 0,
        explanationAr: 'الاسم «النَّجْمُ» مبتدأ مرفوع، و«دَلِيلُ» هو الخبر المتمم للفائدة ومرفوع بالضمة.',
        explanationEn: 'Al-najmu is Mubtadaʾ and dalīlu is Khabar — both carry Rafʿ (-u).',
      },
    ],
  },
  {
    id: 'ch6-naib',
    chapterIndex: 6,
    levelBand: 'core_syntax',
    chapterNumAr: 'الفصل ٠٦',
    chapterNumEn: 'Chapter 06',
    sourceBookAr: 'متن الآجرّوميّة · بابُ المَفْعُولِ الَّذِي لَمْ يُسَمَّ فَاعِلُهُ (نَائِبُ الفَاعِل)',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Deputy Subject (Passive Voice)',
    titleAr: 'نَائِبُ الفَاعِلِ وَبِنَاءُ الفِعْلِ لِلْمَجْهُولِ',
    titleEn: 'The Deputy Subject (Nāʾib al-Fāʿil) & Passive Voice',
    matnArabic:
      'وَهُوَ الاسْمُ المَرْفُوعُ الَّذِي لَمْ يُذْكَرْ مَعَهُ فَاعِلُهُ؛ فَإِنْ كَانَ الفِعْلُ مَاضِياً ضُمَّ أَوَّلُهُ وَكُسِرَ مَا قَبْلَ آخِرِهِ، وَإِنْ كَانَ مُضَارِعاً ضُمَّ أَوَّلُهُ وَفُتِحَ مَا قَبْلَ آخِرِهِ.',
    matnTranslit:
      'Huwa al-ismu al-marfūʿu alladhī lam yudhkar maʿahu fāʿiluhu; fa-in kāna al-fiʿlu māḍiyan ḍumma awwaluhu wa kusira mā qabla ākhirih, wa in kāna muḍāriʿan ḍumma awwaluhu wa futiḥa mā qabla ākhirih.',
    matnEnglish:
      'Nāʾib al-Fāʿil is the nominative noun replacing an unmentioned agent. For passive past verbs, vocalize the first letter -u and penultimate -i (kutiba); for passive present verbs, vocalize the first letter -u and penultimate -a (yuktabu).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب المفعول الذي لم يُسمّ فاعله',
        chapterRefEn: 'Chapter on the Agentless Verb & Passive Voice',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'كُتِبَ العَهْدُ',
        roleAr: 'ماضٍ مبني للمجهول (ضُمّ أوله وكُسر ما قبل آخره)',
        roleEn: 'Passive Past: u-i melody',
        glossAr: 'حُذف الفاعل وأُقيم المفعول به «العَهْدُ» مقامه مرفوعاً بالضمّة.',
        glossEn: '“kataba al-kātibu al-ʿahda” becomes “kutiba al-ʿahdu” — object takes -u.',
      },
      {
        word: 'يُقْرَأُ الكِتَابُ',
        roleAr: 'مضارع مبني للمجهول (ضُمّ أوله وفُتح ما قبل آخره)',
        roleEn: 'Passive Present: u-a melody',
        glossAr: 'الضمة على الياء والفتحة قبل الآخر تقلب الفعل للمجهول.',
        glossEn: 'Vocalizing yu- + -a- flips active “yaqraʾu” into passive “yuqraʾu”.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: صِيَانَةُ الصُّحُفِ وَالأَمَانَةُ',
    readingTitleEn: 'Graded Hijazi Reading: How Scrolls Were Guarded in Makkah',
    passageVocalized:
      'إِذَا أُبْرِمَ العَهْدُ فِي مَكَّةَ، كُتِبَ النَّصُّ بِوَضُوحٍ، وَوُضِعَ الأَدِيمُ فِي صُنْدُوقٍ مُحْكَمٍ، ثُمَّ حُفِظَتِ الصُّحُفُ عِنْدَ أَمِينِ القَوْمِ، فَلَا يُنْسَى الشَّرْطُ وَلَا يُغَيَّرُ الحَرْفُ.',
    passageUnvocalized:
      'إذا أبرم العهد في مكة، كتب النص بوضوح، ووضع الأديم في صندوق محكم، ثم حفظت الصحف عند أمين القوم، فلا ينسى الشرط ولا يغير الحرف.',
    passageEnglish:
      'Whenever a covenant was ratified in Makkah, the text was inscribed with clarity, the parchment was placed in a sealed chest, and the folios were safeguarded with the trusted keeper so neither clause was forgotten nor letter altered.',
    heritageNotes: [
      {
        termAr: 'وُضِعَ الأَدِيمُ',
        noteAr: 'الأديم نائب فاعل مرفوع لأن القارئ يركّز على صيانة الوثيقة لا اسم الحافظ.',
        noteEn: 'Passive focus spotlights the preservation of the parchment rather than naming a person.',
      },
    ],
    questions: [
      {
        id: 'ch6-q1',
        promptAr: 'إذا حوّلنا «فَتَحَ الحَارِسُ البَابَ» إلى المبني للمجهول فما الصحيح؟',
        promptEn: 'Turning “fataḥa al-ḥārisu al-bāba” into passive voice gives:',
        optionsAr: ['فُتِحَ البَابُ', 'فُتِحَ البَابَ', 'فَتَحَ البَابُ', 'يُفْتِحُ البَابُ'],
        optionsEn: ['Futiḥa al-bābu', 'Futiḥa al-bāba', 'Fataḥa al-bābu', 'Yuftiḥu al-bābu'],
        correctIndex: 0,
        explanationAr: 'يُضمّ أول الماضي ويُكسر ما قبل آخره (فُتِحَ)، ويُرفع نائب الفاعل بالضمة (البَابُ).',
        explanationEn: 'Past passive takes u-i (futiḥa), and the promoted object takes nominative -u (al-bābu).',
      },
    ],
  },
  {
    id: 'ch7-nawasikh',
    chapterIndex: 7,
    levelBand: 'core_syntax',
    chapterNumAr: 'الفصل ٠٧',
    chapterNumEn: 'Chapter 07',
    sourceBookAr: 'متن الآجرّوميّة · بابُ العَوَامِلِ الدَّاخِلَةِ (كَانَ وَإِنَّ وَظَنَّ)',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Kāna, Inna & Cognitive Verbs',
    titleAr: 'النَّوَاسِخُ: كَانَ وَإِنَّ وَظَنَّ وَأَخَوَاتُهَا',
    titleEn: 'Modifiers of Nominal Sentences: Kāna, Inna & Ẓanna',
    matnArabic:
      'فَأَمَّا كَانَ وَأَخَوَاتُهَا فَإِنَّهَا تَرْفَعُ الاسْمَ وَتَنْصِبُ الخَبَرَ، وَأَمَّا إِنَّ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُ الاسْمَ وَتَرْفَعُ الخَبَرَ، وَأَمَّا ظَنَنْتُ وَأَخَوَاتُهَا فَإِنَّهَا تَنْصِبُهُمَا جَمِيعاً.',
    matnTranslit:
      'Fa-ammā kāna wa akhawātuhā fa-innahā tarfaʿu al-isma wa tanṣibu al-khabar; wa ammā inna wa akhawātuhā fa-innahā tanṣibu al-isma wa tarfaʿu al-khabar; wa ammā ẓanantu wa akhawātuhā fa-innahā tanṣibuhumā jamīʿā.',
    matnEnglish:
      'Kāna and its sisters keep the subject nominative (-u) and make the predicate accusative (-a). Inna and its sisters make the subject accusative (-a) and keep the predicate nominative (-u). Ẓanna (“deemed/knew”) puts both into the accusative (-a).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب العوامل الداخلة على المبتدأ والخبر',
        chapterRefEn: 'Chapter on Nawāsikh (Kāna, Inna, Ẓanna)',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'كَانَ المَجْلِسُ مَهِيباً',
        roleAr: 'اسم كان (-ُ) + خبر كان (-اً)',
        roleEn: 'Kāna: Subject -u, Pred -a',
        glossAr: 'كان، أصبح، أمسى، ظلّ، صار، ليس.',
        glossEn: 'Includes kāna, aṣbaḥa, ṣāra, laysa.',
      },
      {
        word: 'إِنَّ البَيَانَ نُورٌ',
        roleAr: 'اسم إنّ (-َ) + خبر إنّ (-ٌ)',
        roleEn: 'Inna: Subject -a, Pred -u',
        glossAr: 'إنّ، أنّ، لكنّ، كأنّ، ليت، لعلّ.',
        glossEn: 'Includes inna, anna, lākinna, kaʾanna, layta, laʿalla.',
      },
      {
        word: 'عَلِمْتُ الصِّدْقَ نَافِعاً',
        roleAr: 'نصب المبتدأ والخبر معاً',
        roleEn: 'Double Accusative (-a, -a)',
        glossAr: 'أفعال اليقين والرجحان مثل: علمتُ، وجدتُ، ظننتُ.',
        glossEn: 'Verbs of perception/certainty govern both subject and predicate in -a.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: خُطْبَةُ الحِكْمَةِ فِي عُكَاظ',
    readingTitleEn: 'Graded Hijazi Reading: Wisdom Discourse at Souk ʿUkāẓ',
    passageVocalized:
      'كَانَ المَجْلِسُ مَهِيباً فِي سُوقِ عُكَاظ، وَقَالَ الخَطِيبُ: إِنَّ البَيَانَ نُورٌ يُبَدِّدُ الغُمُوضَ، وَقَدْ عَلِمْتُ الصِّدْقَ عِمَاداً لِكُلِّ عَهْدٍ؛ فَلَا يَكُنْ قَوْلُكُمْ مَشُوباً بِالتَّكَلُّفِ.',
    passageUnvocalized:
      'كان المجلس مهيبا في سوق عكاظ، وقال الخطيب: إن البيان نور يبدد الغموض، وقد علمت الصدق عمادا لكل عهد؛ فلا يكن قولكم مشوبا بالتكلف.',
    passageEnglish:
      'The assembly was solemn at Souk ʿUkāẓ. The orator declared: “Truly, clarity (al-bayān) is a light dispelling ambiguity, and I have known truthfulness to be the pillar of every covenant; let your speech never be tainted by affectation.”',
    heritageNotes: [
      {
        termAr: 'عَلِمْتُ الصِّدْقَ عِمَاداً',
        noteAr: '«علمتُ» تنصب مفعولين أصلهما مبتدأ وخبر (الصِّدْقُ عِمَادٌ).',
        noteEn: 'Notice how “ʿalimtu” takes two accusatives that originally formed a nominal sentence.',
      },
    ],
    questions: [
      {
        id: 'ch7-q1',
        promptAr: 'في جملة «إِنَّ العِلْمَ نُورٌ»، لماذا نُصب «العِلْمَ» بالفتحة؟',
        promptEn: 'In “Inna al-ʿilma nūrun”, why is “al-ʿilma” marked with fatḥah (-a)?',
        optionsAr: [
          'لأنه اسم «إِنَّ» منصوب',
          'لأنه مفعول به لفعل محذوف',
          'لأنه خبر مرفوع',
          'لأنه مضاف إليه',
        ],
        optionsEn: [
          'Because it is the subject of Inna (accusative)',
          'Because it is an object of a hidden verb',
          'Because it is a nominative predicate',
          'Because it is an Iḍāfah possessor',
        ],
        correctIndex: 0,
        explanationAr: 'إنَّ وأخواتها تنصب الاسم وترفع الخبر عكس كان وأخواتها.',
        explanationEn: 'Inna reverses Kāna by putting the subject in Naṣb (-a) and the predicate in Rafʿ (-u).',
      },
    ],
  },
  {
    id: 'ch8-tawabi',
    chapterIndex: 8,
    levelBand: 'core_syntax',
    chapterNumAr: 'الفصل ٠٨',
    chapterNumEn: 'Chapter 08',
    sourceBookAr: 'متن الآجرّوميّة · التَّوَابِع: النَّعْتُ وَالعَطْفُ وَالتَّوْكِيدُ وَالبَدَلُ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · The Four Grammatical Followers',
    titleAr: 'التَّوَابِعُ الأَرْبَعَةُ (النَّعْتُ، العَطْفُ، التَّوْكِيدُ، البَدَلُ)',
    titleEn: 'Agreement & Style: Adjective, Conjunction, Emphasis & Apposition',
    matnArabic:
      'النَّعْتُ تَابِعٌ لِلْمَنْعُوتِ فِي رَفْعِهِ وَنَصْبِهِ وَخَفْضِهِ وَتَعْرِيفِهِ وَتَنْكِيرِهِ؛ وَحُرُوفُ العَطْفِ عَشَرَةٌ؛ وَالتَّوْكِيدُ يَتْبَعُ المُؤَكَّدَ؛ وَإِذَا أُبْدِلَ اسْمٌ مِنِ اسْمٍ تَبِعَهُ فِي جَمِيعِ إِعْرَابِهِ.',
    matnTranslit:
      'Al-naʿtu tābiʿun li-l-manʿūti fī rafʿihi wa naṣbihi wa khafḍihi wa taʿrīfihi wa tankīrih; wa ḥurūfu al-ʿaṭfi ʿasharah; wa-l-tawkīdu yatbaʿu al-muʾakkad; wa-l-badalu yatbaʿuhu fī jamīʿi iʿrābih.',
    matnEnglish:
      'Four modifiers mirror the case of the word they follow: Adjectives (Naʿt, matching definiteness too), Coordinated Nouns (ʿAṭf after wa/fa/thumma/aw), Corroboratives (Tawkīd: kulluhu/nafsahu), and Substitutes (Badal).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'أبواب النعت والعطف والتوكيد والبدل',
        chapterRefEn: 'Chapters on Naʿt, ʿAṭf, Tawkīd, and Badal',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'لِسَانٌ عَرَبِيٌّ مُبِينٌ',
        roleAr: 'نعتٌ يتبع المنعوت في الرفع والتنكير',
        roleEn: 'Naʿt (Adjective Agreement)',
        glossAr: 'كلاهما نكرة ومرفوع بتنوين الضم.',
        glossEn: 'Both adjective and noun agree in indefiniteness and Rafʿ (-un).',
      },
      {
        word: 'الأَدِيمَ وَالقَلَمَ',
        roleAr: 'عطف بالواو (نصب + نصب)',
        roleEn: 'ʿAṭf (Coordinated Case)',
        glossAr: 'المعطوف يتبع المعطوف عليه في حركته الإعرابية.',
        glossEn: 'Wa- carries the exact accusative case onto al-qalama.',
      },
      {
        word: 'الكِتَابَ كُلَّهُ',
        roleAr: 'توكيد معنوي منصوب',
        roleEn: 'Tawkīd (Emphasis)',
        glossAr: '«كُلَّهُ» نُصب بالفتحة تبعاً لـ«الكِتَابَ».',
        glossEn: 'Kullahu (“all of it”) inherits -a from al-kitāba.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: التَّدْوِينُ الدَّقِيقُ',
    readingTitleEn: 'Graded Hijazi Reading: Reviewing the Full Manuscript',
    passageVocalized:
      'قَرَأَ الشَّيْخُ الأَدِيبُ الوَثِيقَةَ الطَّوِيلَةَ كُلَّهَا، ثُمَّ أَثْنَى عَلَى الكَاتِبِ وَالمُرَاجِعِ. قَالَ: هَذِهِ الصَّحِيفَةُ نَفْسُهَا تُحْفَظُ فِي الرِّوَاقِ الغَرْبِيِّ.',
    passageUnvocalized:
      'قرأ الشيخ الأديب الوثيقة الطويلة كلها، ثم أثنى على الكاتب والمراجع. قال: هذه الصحيفة نفسها تحفظ في الرواق الغربي.',
    passageEnglish:
      'The cultured elder read the entire lengthy document, then praised both the scribe and the proofreader. He said: “This very parchment scroll itself shall be kept inside the western portico.”',
    heritageNotes: [
      {
        termAr: 'الوَثِيقَةَ الطَّوِيلَةَ كُلَّهَا',
        noteAr: 'سلسلة من التوابع المنصوبة: منعوت (-َ) ← نعت (-َ) ← توكيد (-َ).',
        noteEn: 'Chain of accusative agreement: noun (-a) → adjective (-a) → corroborative “kullahā” (-a).',
      },
    ],
    questions: [
      {
        id: 'ch8-q1',
        promptAr: 'لماذا جاءت «كُلَّهَا» مفتوحة اللام في «قَرَأَ الوَثِيقَةَ كُلَّهَا»؟',
        promptEn: 'Why does “kullahā” carry fatḥah (-a) on the lām in “qaraʾa al-wathīqata kullahā”?',
        optionsAr: [
          'لأنها توكيد لـ«الوَثِيقَةَ» المنصوبة فتبعَتْها في النصب',
          'لأنها فاعل مرفوع',
          'لأنها مجرورة بحرف جر',
          'لأنها مضاف إليه',
        ],
        optionsEn: [
          'It is an emphatic follower (Tawkīd) matching accusative “al-wathīqata”',
          'It is the nominative subject',
          'It is governed by a preposition',
          'It is a possessive noun',
        ],
        correctIndex: 0,
        explanationAr: 'التوكيد (نفس، عين، كل، أجمع) يتبع المؤكَّد في رفعه ونصبه وجرّه.',
        explanationEn: 'Tawkīd always copies the grammatical case of the emphasized noun.',
      },
    ],
  },
  {
    id: 'ch9-mafaeil',
    chapterIndex: 9,
    levelBand: 'advanced_modifiers',
    chapterNumAr: 'الفصل ٠٩',
    chapterNumEn: 'Chapter 09',
    sourceBookAr: 'متن الآجرّوميّة · المفعول به والمفعول المطلق والظرف',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Objects & Time/Place Adverbs',
    titleAr: 'المَفْعُولُ بِهِ وَالمَفْعُولُ المُطْلَقُ وَظَرْفُ الزَّمَانِ وَالمَكَانِ',
    titleEn: 'Direct Objects, Cognate Intensifiers & Adverbs of Time and Place',
    matnArabic:
      'المَفْعُولُ بِهِ هُوَ الاسْمُ المَنْصُوبُ الَّذِي يَقَعُ بِهِ الفِعْلُ، وَالمَصْدَرُ المُنْتَصِبُ تَوْكِيداً لِعَامِلِهِ (المَفْعُولُ المُطْلَقُ)، وَظَرْفُ الزَّمَانِ وَالمَكَانِ اسْمَا الزَّمَانِ وَالمَكَانِ المَنْصُوبَانِ بِتَقْدِيرِ «فِي».',
    matnTranslit:
      'Al-mafʿūlu bihi huwa al-ismu al-manṣūbu alladhī yaqaʿu bihi al-fiʿl; wa-l-mafʿūlu al-muṭlaqu huwa al-maṣdaru al-muntaṣib; wa ẓarfu al-zamāni wa-l-makāni manṣūbāni bi-taqdīri fī.',
    matnEnglish:
      'Accusative (-a) marks the direct object (al-mafʿūl bihi), the cognate verbal noun used for emphasis (al-mafʿūl al-muṭlaq: kataba kitābatan), and adverbs of time/place implying “in/at” (laylan, amāma).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'أبواب المفعول به والمصدر وظرفي الزمان والمكان',
        chapterRefEn: 'Chapters on Direct Object, Maṣdar Intensifier, and Adverbs',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'حَفِظَ حِفْظاً',
        roleAr: 'مفعول مطلق منصوب',
        roleEn: 'Cognate Accusative',
        glossAr: 'مجيء المصدر من لفظ الفعل لتأكيده أو بيان نوعه.',
        glossEn: 'Echoing the verb with its root verbal noun intensifies or specifies manner.',
      },
      {
        word: 'سَافَرَ فَجْراً / أَمَامَ العَلَمِ',
        roleAr: 'ظرف زمان / ظرف مكان منصوب',
        roleEn: 'Time & Space Adverbs (-a)',
        glossAr: 'كلمات مثل: اليومَ، ليلاً، فجراً، أمامَ، خلفَ، فوقَ، تحتَ.',
        glossEn: 'Express “when” or “where” via -a ending with implied meaning of “in/at”.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: رِحْلَةُ القَافِلَةِ فَجْراً',
    readingTitleEn: 'Graded Hijazi Reading: Departure Before Dawn',
    passageVocalized:
      'أَحْكَمَ الدَّلِيلُ السَّرْجَ إِحْكَاماً، وَثَبَّتَ الجُعْبَةَ يَمِينَ الرَّاحِلَةِ، ثُمَّ سَارَ فَجْراً نَحْوَ الوَادِي تَحْتَ ضَوْءِ الكَوَاكِبِ، وَلَمْ يَتَوَقَّفْ إِلَّا ظُهْراً عِنْدَ الظِّلِّ.',
    passageUnvocalized:
      'أحكم الدليل السرج إحكاما، وثبت الجعبة يمين الراحلة، ثم سار فجرا نحو الوادي تحت ضوء الكواكب، ولم يتوقف إلا ظهرا عند الظل.',
    passageEnglish:
      'The guide fastened the saddle securely (with utmost securing), strapped the leather quiver to the right of the mount, then set out at dawn toward the valley beneath the starlight, halting only at noon in the shade.',
    heritageNotes: [
      {
        termAr: 'أَحْكَمَ ... إِحْكَاماً',
        noteAr: 'المفعول المطلق «إِحْكَاماً» يؤكّد إتقان الربط قبل السير في الصحراء.',
        noteEn: '“iḥkāman” is an emphatic cognate accusative underscoring tight desert preparation.',
      },
    ],
    questions: [
      {
        id: 'ch9-q1',
        promptAr: 'ما وظيفة «إِحْكَاماً» و«فَجْراً» في جملة «أَحْكَمَ السَّرْجَ إِحْكَاماً وَسَارَ فَجْراً»؟',
        promptEn: 'What roles do “iḥkāman” and “fajran” serve in “aḥkama al-sarja iḥkāman wa sāra fajran”?',
        optionsAr: [
          '«إِحْكَاماً» مفعول مطلق، و«فَجْراً» ظرف زمان منصوب',
          'كلاهما فاعل مرفوع',
          '«إِحْكَاماً» خبر، و«فَجْراً» مفعول به',
          'كلاهما مجرور',
        ],
        optionsEn: [
          '“iḥkāman” is a Cognate Accusative; “fajran” is an Adverb of Time (-an)',
          'Both are nominative subjects',
          'Predicate and direct object',
          'Both are genitive',
        ],
        correctIndex: 0,
        explanationAr: 'المصدر المؤكِّد للعمل مفعول مطلق، والوقت الدال على متى وقع الفعل ظرف زمان منصوب.',
        explanationEn: 'Verbal noun matching the verb = Mafʿūl Muṭlaq; time marker implying “at” = Ẓarf Zamān.',
      },
    ],
  },
  {
    id: 'ch10-hal-tamyiz',
    chapterIndex: 10,
    levelBand: 'advanced_modifiers',
    chapterNumAr: 'الفصل ١٠',
    chapterNumEn: 'Chapter 10',
    sourceBookAr: 'متن الآجرّوميّة · الحَالُ وَالتَّمْيِيزُ وَالاسْتِثْنَاءُ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · State, Specification & Exception',
    titleAr: 'الحَالُ وَالتَّمْيِيزُ وَالاسْتِثْنَاءُ بِـ«إِلَّا»',
    titleEn: 'Manner (Ḥāl), Clarification (Tamyīz) & Exception Clauses',
    matnArabic:
      'الحَالُ هُوَ الاسْمُ المَنْصُوبُ المُفَسِّرُ لِمَا انْبَهَمَ مِنَ الهَيْئَاتِ، وَالتَّمْيِيزُ هُوَ الاسْمُ المَنْصُوبُ المُفَسِّرُ لِمَا انْبَهَمَ مِنَ الذَّوَاتِ، وَالمُسْتَثْنَى بِـ«إِلَّا» يُنْصَبُ إِذَا كَانَ الكَلَامُ تَامّاً مُوجَباً.',
    matnTranslit:
      'Al-ḥālu huwa al-ismu al-manṣūbu al-mufassiru li-mā inbahama mina al-hayʾāt, wa-l-tamyīzu li-mā inbahama mina al-dhawāt; wa-l-mustathnā bi-illā yunṣabu idhā kāna al-kalāmu tāmman mūjabā.',
    matnEnglish:
      'Ḥāl (-an) clarifies *how/in what state* a participant acted; Tamyīz (-an) clarifies *of what kind/measure* something is (e.g., twenty scrolls); nouns excepted after “illā” take -a in complete affirmative statements.',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'أبواب الحال والتمييز والاستثناء',
        chapterRefEn: 'Chapters on Al-Ḥāl, Al-Tamyīz, and Al-Istithnāʾ',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'عَادَ القَافِلَةُ سَالِماً',
        roleAr: 'حَالٌ نكرة منصوبة',
        roleEn: 'Ḥāl: Indefinite State (-an)',
        glossAr: 'يُجيب عن سؤال: كيف؟ ويكون نكرة وصاحبه معرفة.',
        glossEn: 'Answers “how / in what condition?” and always stands indefinite & accusative.',
      },
      {
        word: 'عِشْرُونَ صَحِيفَةً',
        roleAr: 'تمييز منصوب للعدد',
        roleEn: 'Tamyīz (Number Specification)',
        glossAr: 'يُزيل الإبهام عن العدد أو الكيل (صاعُ قَمْحاً / عشرون درهماً).',
        glossEn: 'Specifies exact count/measure after numbers 11–99 or weights.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: حِسَابُ القَافِلَةِ',
    readingTitleEn: 'Graded Hijazi Reading: Counting Scrolls & Returning Safe',
    passageVocalized:
      'أَحْضَرَ الوَرَّاقُ عِشْرِينَ صَحِيفَةً مِنَ الأَدِيمِ الصَّافِي، وَفَتَحَ الصُّنْدُوقَ مُتَأَنِّياً. قَالَ: بَقِيَتِ الأَقْلَامُ سَلِيمَةً إِلَّا قَلَماً وَاحِداً انْكَسَرَ سِنُّهُ.',
    passageUnvocalized:
      'أحضر الوراق عشرين صحيفة من الأديم الصافي، وفتح الصندوق متأنيا. قال: بقيت الأقلام سليمة إلا قلما واحدا انكسر سنه.',
    passageEnglish:
      'The parchment-maker brought twenty sheets of clear leather and opened the chest deliberately. He said: “The reed pens remained sound except one pen whose nib fractured.”',
    heritageNotes: [
      {
        termAr: 'مُتَأَنِّياً / إِلَّا قَلَماً',
        noteAr: 'الأولى حال لبيان هيئة فتح الصندوق، والثانية مستثنى بإلّا منصوب.',
        noteEn: 'First shows manner (Ḥāl), second marks the excepted noun after “illā”.',
      },
    ],
    questions: [
      {
        id: 'ch10-q1',
        promptAr: 'في عبارة «عِشْرِينَ صَحِيفَةً»، لماذا جاءت «صَحِيفَةً» منصوبةً بتنوين الفتح؟',
        promptEn: 'In “ʿishrīna ṣaḥīfatan” (twenty parchment sheets), why does “ṣaḥīfah” carry -an?',
        optionsAr: [
          'لأنها تمييز منصوب يُزيل إبهام العدد «عشرين»',
          'لأنها فاعل مرفوع',
          'لأنها مجرورة بالإضافة',
          'لأنها توكيد معنوي',
        ],
        optionsEn: [
          'It is Tamyīz (-an) clarifying what the number “twenty” counts',
          'It is a nominative subject',
          'It is genitive via Iḍāfah',
          'It is an emphatic follower',
        ],
        correctIndex: 0,
        explanationAr: 'تمييز الأعداد من ١١ إلى ٩٩ يأتي مفرداً منصوباً دائماً في العربية الفصحى.',
        explanationEn: 'In Classical Arabic, counted nouns after 11–99 always take singular accusative Tamyīz.',
      },
    ],
  },
  {
    id: 'ch11-munada',
    chapterIndex: 11,
    levelBand: 'advanced_modifiers',
    chapterNumAr: 'الفصل ١١',
    chapterNumEn: 'Chapter 11',
    sourceBookAr: 'متن الآجرّوميّة · لَا النَّافِيَةُ لِلْجِنْسِ وَالمُنَادَى وَالمَفْعُولُ لِأَجْلِهِ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Categorical Negation, Vocatives & Purpose',
    titleAr: '«لَا» النَّافِيَةُ لِلْجِنْسِ وَأُسْلُوبُ النِّدَاءِ وَالمَفْعُولُ لِأَجْلِهِ',
    titleEn: 'Absolute Negation (Lā), Direct Address (Yā) & Purpose Clauses',
    matnArabic:
      'اعْلَمْ أَنَّ «لَا» تَنْصِبُ النَّكِرَاتِ بِغَيْرِ تَنْوِينٍ إِذَا بَاشَرَتِ النَّكِرَةَ؛ وَالمُنَادَى خَمْسَةُ أَنْوَاعٍ؛ وَالمَفْعُولُ مِنْ أَجْلِهِ هُوَ الاسْمُ المَنْصُوبُ الَّذِي يُذْكَرُ بَيَاناً لِسَبَبِ وُقُوعِ الفِعْلِ.',
    matnTranslit:
      'Iʿlam anna lā tanṣibu al-nakirāti bi-ghayri tanwīn; wa-l-munādā khamsatu anwāʿ (yā ṭālibu / yā ṭāliba al-ʿilm); wa-l-mafʿūlu min ajlihi yudhkaru bayānan li-sababi wuqūʿi al-fiʿl.',
    matnEnglish:
      'Categorical “lā” negates an entire genus without tanwīn (lā rayba); vocative “yā” takes -u for single named/intended persons (yā ṭālibu) or -a when annexed (yā ṭāliba al-ʿilmi); Mafʿūl li-Ajlih (-an) explains “why” (ṭalaban li-l-ʿilm).',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'أبواب لا النافية للجنس والمنادى والمفعول لأجله',
        chapterRefEn: 'Chapters on Lā al-Nāfiyah, Al-Munādā & Mafʿūl li-Ajlih',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'لَا رَيْبَ فِيهِ',
        roleAr: 'اسم لا النافية للجنس مبني على الفتح',
        roleEn: 'Categorical Lā (-a, no tanwīn)',
        glossAr: 'تنفي الجنس كلّه نفياً قاطعاً بلا تنوين.',
        glossEn: 'Excludes the entire category unambiguously (zero doubt whatsoever).',
      },
      {
        word: 'يَا طَالِبَ العِلْمِ',
        roleAr: 'منادى مضاف منصوب',
        roleEn: 'Annexed Vocative (-a)',
        glossAr: 'إذا كان المنادى مضافاً نُصب بالفتحة، وإن كان مفرداً عالَماً بُني على الضم (يَا زَيْدُ).',
        glossEn: 'Annexed vocatives take -a; standalone single names/addressees build on -u.',
      },
      {
        word: 'طَلَباً لِلْعِلْمِ',
        roleAr: 'مفعول لأجله منصوب',
        roleEn: 'Purpose Clause (-an)',
        glossAr: 'يجيب عن سؤال: لِمَاذَا فعل ذلك؟',
        glossEn: 'Answers “for what motive / why?” directly with an accusative noun.',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: نِدَاءُ المَجْلِسِ',
    readingTitleEn: 'Graded Hijazi Reading: Calling Seekers to the Gathering',
    passageVocalized:
      'نَادَى الشَّيْخُ فِي الرِّوَاقِ: يَا طَالِبَ العِلْمِ، أَقْبِلْ رَغْبَةً فِي الفَصَاحَةِ وَصَوْناً لِلِّسَانِ؛ فَلَا خَوْفَ مِنَ الخَطَأِ عِنْدَ مَنْ يَبْحَثُ عَنِ الصَّوَابِ.',
    passageUnvocalized:
      'نادى الشيخ في الرواق: يا طالب العلم، أقبل رغبة في الفصاحة وصونا للسان؛ فلا خوف من الخطأ عند من يبحث عن الصواب.',
    passageEnglish:
      'The elder called across the portico: “O seeker of knowledge, come forward out of eagerness for eloquence and in preservation of the tongue; for there is no fear of erring in one who honestly searches for what is right.”',
    heritageNotes: [
      {
        termAr: 'رَغْبَةً / صَوْناً',
        noteAr: 'كلاهما مفعول لأجله منصوب لبيان سبب الإقبال.',
        noteEn: 'Both accusative verbal nouns state the inner motivation (“out of eagerness / in preservation”).',
      },
    ],
    questions: [
      {
        id: 'ch11-q1',
        promptAr: 'لماذا فُتحت كلمة «طَالِبَ» في «يَا طَالِبَ العِلْمِ» بينما يُقال «يَا طَالِبُ» وحدها؟',
        promptEn: 'Why is “ṭāliba” marked -a in “Yā ṭāliba al-ʿilm”, whereas standalone “Yā ṭālibu” ends in -u?',
        optionsAr: [
          'لأن «طَالِبَ العِلْمِ» منادى مضاف فيجب نصبه، أما المفرد المقصود فيُبنى على الضمّ',
          'لأن «يا» تجر الأسماء دائماً',
          'لأن «العلم» فعل ماضٍ',
          'لأن المنادى لا يُعرب أبداً',
        ],
        optionsEn: [
          'Annexed vocatives take -a, while un-annexed singular addressees build on -u',
          '“Yā” always makes nouns genitive',
          '“al-ʿilm” is a verb',
          'Vocatives never inflect',
        ],
        correctIndex: 0,
        explanationAr: 'في متن الآجرّوميّة: المفرد العلم والنكرة المقصودة يُبنيان على الضم، والمضاف يُنصب.',
        explanationEn: 'Al-Ājurrūmiyyah distinguishes annexed vocatives (-a) from single intended addressees (-u).',
      },
    ],
  },
  {
    id: 'ch12-majrurat',
    chapterIndex: 12,
    levelBand: 'advanced_modifiers',
    chapterNumAr: 'الفصل ١٢',
    chapterNumEn: 'Chapter 12',
    sourceBookAr: 'متن الآجرّوميّة · خَاتِمَةُ الكِتَاب: المَخْفُوضَاتُ مِنَ الأَسْمَاءِ',
    sourceBookEn: 'Matn al-Ājurrūmiyyah · Conclusion: Genitives, Prepositions & Iḍāfah',
    titleAr: 'المَجْرُورَاتُ: حُرُوفُ الجَرِّ وَالإِضَافَةُ',
    titleEn: 'Prepositional Phrases & Possessive Annexation (Iḍāfah)',
    matnArabic:
      'المَخْفُوضَاتُ ثَلَاثَةُ أَنْوَاعٍ: مَخْفُوضٌ بِالحَرْفِ (مِنْ، إِلَى، عَنْ، عَلَى، فِي، رُبَّ، البَاءُ، الكَافُ، اللَّامُ)، وَمَخْفُوضٌ بِالإِضَافَةِ نَحْوُ «غُلَامُ زَيْدٍ» وَ«ثَوْبُ خَزٍّ»، وَتَابِعٌ لِلْمَخْفُوضِ.',
    matnTranslit:
      'Al-makhfūḍātu thalāthatu anwāʿ: makhfūḍun bi-l-ḥarfi (min, ilā, ʿan, ʿalā, fī, bi-, ka-, li-), wa makhfūḍun bi-l-iḍāfah, wa tābiʿun li-l-makhfūḍ.',
    matnEnglish:
      'Genitive nouns (ending in -i) arise in exactly three ways: governed by a preposition (min, ilā, ʿan, ʿalā, fī, bi-, ka-, li-), acting as the second term in an Iḍāfah construct, or agreeing as a follower (adjective/conjunction) to another genitive noun.',
    citations: [
      {
        bookAr: 'متن الآجرّوميّة',
        bookEn: 'Matn al-Ājurrūmiyyah',
        authorAr: 'ابن آجرّوم الصنهاجي',
        authorEn: 'Ibn Ājurrūm',
        chapterRefAr: 'باب مخفوضات الأسماء (خاتمة المتن)',
        chapterRefEn: 'Final Chapter: The Three Sources of Genitive Case',
        verificationKind: 'primary_text',
      },
    ],
    tokens: [
      {
        word: 'فِي الجُعْبَةِ المَشْدُودَةِ',
        roleAr: 'مجرور بـ«فِي» + نعت مجرور',
        roleEn: 'Prepositional Genitive + Adjective',
        glossAr: 'الكسرة في الجعبة، وتبعتها الصفة في الكسر.',
        glossEn: 'Both noun and modifying adjective reflect Jarr (-i).',
      },
      {
        word: 'زَادُ المُسَافِرِ',
        roleAr: 'مضاف + مضاف إليه مجرور بالكسرة',
        roleEn: 'Iḍāfah Possessive Construct',
        glossAr: 'تُقدّر فيه معنى اللام (لِـ) أو مِنْ (مِنْ).',
        glossEn: 'First word drops al- & tanwīn; second noun always stays genitive (-i).',
      },
    ],
    readingTitleAr: 'قراءة متدرّجة: زَادُ المُسَافِرِ وَخَاتِمَةُ السَّفَرِ',
    readingTitleEn: 'Graded Hijazi Reading: The Traveler’s Provision & Completion',
    passageVocalized:
      'أَعَدَّ الرَّحَّالَةُ مَتَاعَهُ قَبْلَ السَّفَرِ مِنْ مَكَّةَ إِلَى الطَّائِفِ؛ وَضَعَ القِرْبَةَ فِي السَّرْجِ، وَحَفِظَ السِّهَامَ فِي الجُعْبَةِ المَشْدُودَةِ، ثُمَّ انْطَلَقَ عَلَى هُدًى مِنْ رَبِّهِ وَبَصِيرَةٍ فِي الطَّرِيقِ.',
    passageUnvocalized:
      'أعد الرحالة متاعه قبل السفر من مكة إلى الطائف؛ وضع القربة في السرج، وحفظ السهام في الجعبة المشدودة، ثم انطلق على هدى من ربه وبصيرة في الطريق.',
    passageEnglish:
      'The seasoned traveler prepared his gear before journeying from Makkah to Al-Ṭāʾif; he placed the waterskin in the saddle, secured the arrows inside the strapped quiver, and set off upon guidance from his Lord and clear insight along the road.',
    heritageNotes: [
      {
        termAr: 'الجُعْبَة',
        noteAr: 'وعاء جلدي للرماة تُصان فيه السهام (لسان العرب — ج ع ب).',
        noteEn: 'Cylindrical stitched leather arrow-quiver carried by archers and travelers (Lisān al-ʿArab).',
      },
      {
        termAr: 'مِنْ مَكَّةَ',
        noteAr: 'اسم ممنوع من الصرف للعلمية والتأنيث فيُجر بالفتحة نيابة عن الكسرة.',
        noteEn: 'Makkah is diptote, showing -a in place of -i after min.',
      },
    ],
    questions: [
      {
        id: 'ch12-q1',
        promptAr: 'في جملة «حَفِظَ السِّهَامَ فِي الجُعْبَةِ»، ما إعراب «الجُعْبَةِ» وما علامة جرّها؟',
        promptEn: 'In “ḥafiẓa al-sihāma fī al-juʿbati”, why does “al-juʿbati” take kasrah (-i)?',
        optionsAr: [
          'اسم مجرور بحرف الجر «فِي» وعلامة جره الكسرة',
          'مفعول به منصوب',
          'فاعل مرفوع',
          'ممنوع من الصرف مجرور بالفتحة',
        ],
        optionsEn: [
          'Genitive after preposition fī, marked with standard kasrah (-i)',
          'Accusative direct object',
          'Nominative subject',
          'Diptote marked with fatḥah',
        ],
        correctIndex: 0,
        explanationAr: 'ختمَ هذا الإعراب أبوابَ الآجرّوميّة ببيان أن الجرّ بالحرف وبالإضافة وبالتبعية.',
        explanationEn: 'This closes the 12-chapter Al-Ājurrūmiyyah arc showing Jarr via prepositions, Iḍāfah, and agreement.',
      },
    ],
  },
];
