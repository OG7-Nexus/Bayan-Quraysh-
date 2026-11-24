export type VerificationKind =
  | 'primary_text'
  | 'classical_lexicon'
  | 'historical_phonetics'
  | 'pedagogical_prose';

export interface ScholarlyCitation {
  id: string;
  bookAr: string;
  bookEn: string;
  authorAr: string;
  authorEn: string;
  eraAr: string;
  eraEn: string;
  sectionAr: string;
  sectionEn: string;
  verificationKind: VerificationKind;
}

export const CORE_BIBLIOGRAPHY: ScholarlyCitation[] = [
  {
    id: 'ajurrumiyyah',
    bookAr: 'متن الآجرّوميّة في علم العربيّة',
    bookEn: 'Matn al-Ājurrūmiyyah',
    authorAr: 'الإمام أبو عبد الله محمد بن داود الصنهاجي (ابن آجرّوم)',
    authorEn: 'Imām Ibn Ājurrūm al-Ṣinhājī',
    eraAr: 'توفي ٧٢٣ هـ / ١٣٢٣ م',
    eraEn: 'd. 723 AH / 1323 CE',
    sectionAr: 'الأصل التأسيسي لتقسيم الكلام والإعراب والمرفوعات والمنصوبات والمجرورات',
    sectionEn: 'Foundational grammar spine: Speech, Iʿrāb, Nominatives, Accusatives, and Genitives',
    verificationKind: 'primary_text',
  },
  {
    id: 'sibawayh',
    bookAr: 'الكتاب (كتاب سيبويه)',
    bookEn: 'Al-Kitāb',
    authorAr: 'عمرو بن عثمان سيبويه',
    authorEn: 'ʿAmr ibn ʿUthmān Sībawayh',
    eraAr: 'توفي ١٨٠ هـ / ٧٩٦ م',
    eraEn: 'd. 180 AH / 796 CE',
    sectionAr: 'باب الإدغام ومخارج الحروف الستة عشر وأبواب التقديم والتأخير وبناء الأوزان',
    sectionEn: 'Sixteen Makhārij al-Ḥurūf articulation zones, word-order fronting, and morphological patterns',
    verificationKind: 'historical_phonetics',
  },
  {
    id: 'maqayis',
    bookAr: 'معجم مقاييس اللغة',
    bookEn: 'Maqāyīs al-Lughah',
    authorAr: 'أحمد بن فارس الرازي',
    authorEn: 'Aḥmad ibn Fāris',
    eraAr: 'توفي ٣٩٥ هـ / ١٠٠٤ م',
    eraEn: 'd. 395 AH / 1004 CE',
    sectionAr: 'ردّ كل جذر ثلاثي إلى أصوله الحسية الموحدة في صحراء الحجاز',
    sectionEn: 'Tracing every triliteral root to its unified physical core meaning',
    verificationKind: 'classical_lexicon',
  },
  {
    id: 'lisan',
    bookAr: 'لسان العرب',
    bookEn: 'Lisān al-ʿArab',
    authorAr: 'جمال الدين محمد بن منظور',
    authorEn: 'Ibn Manẓūr',
    eraAr: 'توفي ٧١١ هـ / ١٣١١ م',
    eraEn: 'd. 711 AH / 1311 CE',
    sectionAr: 'الشواهد الدلالية لجذور (ك ت ب، ع ل م، ج ع ب، أ د م) وألفاظ البادية الحجازية',
    sectionEn: 'Semantic attestations for classical roots and 7th-century material objects (al-juʿbah, al-adīm)',
    verificationKind: 'classical_lexicon',
  },
  {
    id: 'muzhir',
    bookAr: 'المزهر في علوم اللغة وأنواعها',
    bookEn: 'Al-Muzhir fī ʿUlūm al-Lughah',
    authorAr: 'جلال الدين السيوطي',
    authorEn: 'Jalāl al-Dīn al-Suyūṭī',
    eraAr: 'توفي ٩١١ هـ / ١٥٠٥ م',
    eraEn: 'd. 911 AH / 1505 CE',
    sectionAr: 'باب أفصح اللغات (فصحى قريش) ومقارنة عنعنة تميم وفحفحة هذيل وطمطمانية حِمْير',
    sectionEn: 'On Quraysh linguistic primacy and regional tribal dialect comparisons across Arabia',
    verificationKind: 'primary_text',
  },
  {
    id: 'muhkam',
    bookAr: 'المُحكم في نقط المصاحف',
    bookEn: 'Al-Muḥkam fī Naqṭ al-Maṣāḥif',
    authorAr: 'الحافظ أبو عمرو عثمان بن سعيد الداني',
    authorEn: 'Abū ʿAmr al-Dānī',
    eraAr: 'توفي ٤٤٤ هـ / ١٠٥٣ م',
    eraEn: 'd. 444 AH / 1053 CE',
    sectionAr: 'تاريخ الرسم الحجازي المجرّد من النقط وتطوير نقط أبي الأسود الدؤلي وحركات الخليل',
    sectionEn: 'History of early un-dotted Hijazi Rasm, Abū al-Aswad’s vowel dots, and Al-Khalīl’s diacritics',
    verificationKind: 'historical_phonetics',
  },
  {
    id: 'jazariyyah',
    bookAr: 'المقدّمة الجزريّة في التجويد',
    bookEn: 'Al-Muqaddimah al-Jazariyyah',
    authorAr: 'الإمام شمس الدين محمد بن الجزري',
    authorEn: 'Ibn al-Jazarī',
    eraAr: 'توفي ٨٣٣ هـ / ١٤٢٩ م',
    eraEn: 'd. 833 AH / 1429 CE',
    sectionAr: 'باب مخارج الحروف وصفاتها (الضاد والاستطالة والقلقلة والتفخيم)',
    sectionEn: 'Precise articulation points and consonant qualities (Ḍād lateral elongation, Qāf, ʿAyn)',
    verificationKind: 'historical_phonetics',
  },
  {
    id: 'al-ayn',
    bookAr: 'كتاب العين وكتاب العروض',
    bookEn: 'Kitāb al-ʿAyn & Prosody Circles',
    authorAr: 'الخليل بن أحمد الفراهيدي',
    authorEn: 'Al-Khalīl ibn Aḥmad al-Farāhīdī',
    eraAr: 'توفي ١٧٠ هـ / ٧٨٦ م',
    eraEn: 'd. 170 AH / 786 CE',
    sectionAr: 'هندسة التفاعيل والبحور الشعرية (الطويل والكامل والرجز) ومخارج الحلق',
    sectionEn: 'Mathematical foundations of classical Arabic poetic meters (Al-Ṭawīl, Al-Kāmil, Al-Rajaz)',
    verificationKind: 'primary_text',
  },
];

export function getVerificationBadgeLabel(kind: VerificationKind, lang: 'ar' | 'en'): string {
  if (lang === 'ar') {
    switch (kind) {
      case 'primary_text':
        return 'نص تراثي موثّق';
      case 'classical_lexicon':
        return 'معجم لغوي أصيل';
      case 'historical_phonetics':
        return 'ضبط صوتي ورسم تاريخي';
      case 'pedagogical_prose':
        return 'نص تدريبي تعليمي';
    }
  }
  switch (kind) {
    case 'primary_text':
      return 'Verified Primary Text';
    case 'classical_lexicon':
      return 'Classical Lexicon Source';
    case 'historical_phonetics':
      return 'Historical Phonetics / Script';
    case 'pedagogical_prose':
      return 'Pedagogical Practice Prose';
  }
}
