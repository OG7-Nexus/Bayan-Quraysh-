import {
  BAZAAR_PHRASES,
  DERIVED_MATRIX,
  DIALECT_REGIONS,
  IRAB_SCENARIOS,
  MAKHARIJ_LETTERS,
  PATTERNS,
  POETIC_METERS,
  RASM_WORDS,
  ROOTS,
  TRIAL_QUESTIONS,
} from './curriculum';
import {
  DIALOGUE_SCENARIOS,
  DICTATION_DRILLS,
  SPEECH_DRILLS,
} from './immersionCurriculum';
import { TEXTBOOK_CHAPTERS } from './textbookCurriculum';

export type StaticAudioCategory =
  | 'invocation'
  | 'matn'
  | 'textbook_token'
  | 'textbook_reading'
  | 'root'
  | 'lexicon'
  | 'script'
  | 'meter'
  | 'irab'
  | 'dialogue'
  | 'dictation'
  | 'speech'
  | 'heritage'
  | 'trial'
  | 'srs';

export interface StaticAudioManifestEntry {
  id: string;
  text: string;
  voiceName: 'Charon' | 'Fenrir' | 'Puck';
  publicPath: string;
  category: StaticAudioCategory;
}

function normalizeArabicLookup(input: string): string {
  return input.trim().replace(/\s+/g, ' ');
}

const LEGACY_PRESERVED_IDS = new Map<string, string>([
  ['لِسَانٌ عَرَبِيٌّ مُبِينٌ', 'invocation-lisan'],
  [
    'الكَلَامُ هُوَ اللَّفْظُ المُرَكَّبُ المُفِيدُ بِالوَضْعِ، وَأَقْسَامُهُ ثَلَاثَةٌ: اسْمٌ، وَفِعْلٌ، وَحَرْفٌ جَاءَ لِمَعْنًى.',
    'matn-ch1-kalam',
  ],
  [
    'الإِعْرَابُ هُوَ تَغْيِيرُ أَوَاخِرِ الكَلِمِ لِاخْتِلَافِ العَوَامِلِ الدَّاخِلَةِ عَلَيْهَا لَفْظاً أَوْ تَقْدِيراً.',
    'matn-ch2-irab',
  ],
  [
    'المَعْرِفَةُ خَمْسَةُ أَشْيَاءَ: الاِسْمُ المُضْمَرُ، وَالاِسْمُ العَلَمُ، وَالاِسْمُ المُبْهَمُ، وَالاِسْمُ الَّذِي فِيهِ الأَلِفُ وَاللَّامُ، وَمَا أُضِيفَ إِلَى وَاحِدٍ مِنْ هَذِهِ الأَرْبَعَةِ.',
    'matn-ch3-marifah',
  ],
  ['الفَاعِلُ هُوَ الاسْمُ المَرْفُوعُ المَذْكُورُ قَبْلَهُ فِعْلُهُ.', 'matn-ch5-fail'],
  ['أَضَاءَ القَمَرُ فِي الفَضَاءِ الفَسِيحِ', 'spk-dhad'],
  ['قَرَأَ القَارِئُ فِي الرِّوَاقِ القَدِيمِ', 'spk-qaf'],
  ['عَرَفَ العَالِمُ العَلَمَ فِي عُكَاظَ', 'spk-ayn'],
  ['صَحَّتِ الحِكْمَةُ بِالصِّدْقِ الصَّافِي', 'spk-ha-sad'],
  ['كَتَبَ الكَاتِبُ العَهْدَ بِالمِدَادِ', 'spk-irab-endings'],
  ['طَلَبَ الطَّالِبُ الكِتَابَ بِتَأَنٍّ', 'spk-ta-ta'],
  ['الجُعْبَة', 'her-jubah'],
  ['الأَدِيم وَالقَلَم وَالمِدَاد', 'her-adim'],
  ['العَلَم (المَعْلَم الحجري)', 'her-alam'],
  ['الدُّفّ', 'her-duff'],
]);

function buildStaticAudioManifest(): StaticAudioManifestEntry[] {
  const entries: StaticAudioManifestEntry[] = [];
  const seenTexts = new Set<string>();
  const usedIds = new Set<string>();

  const register = (
    preferredId: string,
    rawText: string,
    category: StaticAudioCategory,
    voiceName: 'Charon' | 'Fenrir' | 'Puck' = 'Charon'
  ) => {
    const clean = normalizeArabicLookup(rawText);
    if (!clean || seenTexts.has(clean)) return;

    const legacyId = LEGACY_PRESERVED_IDS.get(clean);
    let finalId = legacyId || preferredId;
    let suffix = 2;
    while (usedIds.has(finalId)) {
      finalId = `${preferredId}-${suffix}`;
      suffix += 1;
    }

    seenTexts.add(clean);
    usedIds.add(finalId);
    entries.push({
      id: finalId,
      text: clean,
      voiceName,
      publicPath: `/audio/${finalId}.wav`,
      category,
    });
  };

  // 1. Hero Invocation
  register('invocation-lisan', 'لِسَانٌ عَرَبِيٌّ مُبِينٌ', 'invocation');

  // 2. Full 12-Chapter Textbook Track (Matn + Word Tokens + Graded Readings)
  for (const ch of TEXTBOOK_CHAPTERS) {
    register(`matn-${ch.id}`, ch.matnArabic, 'matn');
    register(`reading-${ch.id}`, ch.passageVocalized, 'textbook_reading');
    ch.tokens.forEach((tok, tokIdx) => {
      register(`tok-${ch.id}-${tokIdx + 1}`, tok.word, 'textbook_token');
    });
  }

  // 3. Immersion Speaking Drills, Dictation Drills & Roleplay Starters
  for (const drill of SPEECH_DRILLS) {
    register(drill.id, drill.arabicPhrase, 'speech');
  }
  for (const dict of DICTATION_DRILLS) {
    register(`dict-${dict.id}`, dict.arabicTarget, 'dictation');
  }
  for (const sc of DIALOGUE_SCENARIOS) {
    register(`dlg-${sc.id}-open`, sc.openingScholarArabic, 'dialogue');
    sc.starterReplies.forEach((rep, rIdx) => {
      register(`dlg-${sc.id}-rep-${rIdx + 1}`, rep.arabic, 'dialogue');
    });
  }

  // 4. Root Astrolabe (8 Core Roots x 7 Morphological Patterns + Example Sentences + Spaced Letters)
  for (const root of ROOTS) {
    register(`root-${root.id}-letters`, root.letters.join(' '), 'root');
    const matrix = DERIVED_MATRIX[root.id];
    if (!matrix) continue;
    for (const pat of PATTERNS) {
      const derived = matrix[pat.id];
      if (!derived) continue;
      register(`root-${root.id}-${pat.id}-word`, derived.arabic, 'root');
      register(`root-${root.id}-${pat.id}-ex`, derived.exampleArabic, 'root');
    }
  }

  // 5. Quraysh Lexicon & Tribal Compass
  for (const region of DIALECT_REGIONS) {
    register(`lex-region-${region.id}`, region.qurayshForm, 'lexicon');
  }
  for (const phrase of BAZAAR_PHRASES) {
    register(`lex-phrase-${phrase.id}`, phrase.arabic, 'lexicon');
  }

  // 6. Hijazi Script & Acoustic Makharij
  for (const rasm of RASM_WORDS) {
    register(`script-rasm-${rasm.id}`, rasm.vocalized, 'script');
  }
  for (const makhraj of MAKHARIJ_LETTERS) {
    register(`script-makhraj-${makhraj.translit.replace(/[^a-zA-Z0-9]/g, '') || 'let'}`, makhraj.qurayshWord, 'script');
  }

  // 7. Poetic Meters
  for (const meter of POETIC_METERS) {
    register(`meter-${meter.id}`, meter.baytArabic, 'meter');
  }

  // 8. I'rab Case-Ending Scenarios
  for (const sc of IRAB_SCENARIOS) {
    for (const variant of sc.variants) {
      register(`irab-${sc.id}-${variant.id}`, variant.arabic, 'irab');
    }
  }

  // 9. Heritage Visual Helper Objects & Examples
  const HERITAGE_STATIC_ITEMS: Array<{ id: string; word: string; example: string }> = [
    {
      id: 'jubah',
      word: 'الجُعْبَة',
      example: 'نَظَمَ الأَوْتَارَ وَحَفِظَ السِّهَامَ فِي الجُعْبَةِ المَخْرُوزَةِ',
    },
    {
      id: 'adim',
      word: 'الأَدِيم وَالقَلَم وَالمِدَاد',
      example: 'كَتَبَ الكَاتِبُ العَهْدَ عَلَى الأَدِيمِ بِالقَلَمِ وَالمِدَادِ',
    },
    {
      id: 'alam',
      word: 'العَلَم (المَعْلَم الحجري)',
      example: 'أَقَامُوا مَعْلَماً عَلَى الرَّبْوَةِ يَهْتَدِي بِهِ السَّارِي',
    },
    {
      id: 'duff',
      word: 'الدُّفّ',
      example: 'ضَبَطَ الإِيقَاعَ عَلَى الدُّفِّ فِي تَفْعِيلَةِ الطَّوِيلِ',
    },
    {
      id: 'riwaq',
      word: 'الأَسْطُرْلَاب وَالرِّوَاق',
      example: 'رِوَاقٌ مَنُورٌ بِالمَصَابِيحِ وَأَسْطُرْلَابٌ مَضْبُوطُ الحَلَقَاتِ',
    },
  ];
  for (const her of HERITAGE_STATIC_ITEMS) {
    register(`her-${her.id}`, her.word, 'heritage');
    register(`her-${her.id}-ex`, her.example, 'heritage');
  }

  // 10. Daily Trial Arabic Cues
  for (const q of TRIAL_QUESTIONS) {
    if (q.arabicCue) {
      register(`trial-${q.id}`, q.arabicCue, 'trial');
    }
  }

  // 11. Spaced Repetition (SRS) Answers
  const SRS_ANSWERS: Array<{ id: string; text: string }> = [
    { id: 'srs-matn-kalam', text: 'اللَّفْظُ المُرَكَّبُ المُفِيدُ بِالوَضْعِ' },
    { id: 'srs-root-elm', text: 'العَلَمُ: الحَجَرُ المَنْصُوبُ لِلهِدَايَةِ فِي الصَّحْرَاءِ' },
    {
      id: 'srs-matn-irab',
      text: 'الخَفْضُ (ـِ) لِلْأَسْمَاءِ فَقَطْ، وَالجَزْمُ (ـْ) لِلْأَفْعَالِ فَقَطْ',
    },
    {
      id: 'srs-lex-jubah',
      text: 'الجُعْبَة: كنانة السهام الجلدية · الأَدِيم: الجلد المدبوغ للكتابة',
    },
    {
      id: 'srs-matn-inna',
      text: '«كَانَ» ترفع الاسم وتنصب الخبر · «إِنَّ» تنصب الاسم وترفع الخبر',
    },
    {
      id: 'srs-root-sdq',
      text: 'صَلَابَةُ الرُّمْحِ الَّذِي لَا يَنْثَنِي — فَالقَوْلُ الصَّادِقُ ثَابِتٌ مُطَابِقٌ لِلْحَقِّ',
    },
  ];
  for (const srs of SRS_ANSWERS) {
    register(srs.id, srs.text, 'srs');
  }

  return entries;
}

export const STATIC_AUDIO_MANIFEST: StaticAudioManifestEntry[] = buildStaticAudioManifest();

const manifestLookup = new Map<string, StaticAudioManifestEntry>();
for (const entry of STATIC_AUDIO_MANIFEST) {
  const norm = normalizeArabicLookup(entry.text);
  manifestLookup.set(`${entry.voiceName}:${norm}`, entry);
  manifestLookup.set(`default:${norm}`, entry);
}

export function findStaticAudioEntry(
  text: string,
  voiceName: string
): StaticAudioManifestEntry | null {
  const clean = normalizeArabicLookup(text);
  return (
    manifestLookup.get(`${voiceName}:${clean}`) ||
    manifestLookup.get(`default:${clean}`) ||
    null
  );
}

export function getStaticAudioStats(): {
  totalClips: number;
  byCategory: Record<string, number>;
} {
  const byCategory: Record<string, number> = {};
  for (const entry of STATIC_AUDIO_MANIFEST) {
    byCategory[entry.category] = (byCategory[entry.category] || 0) + 1;
  }
  return { totalClips: STATIC_AUDIO_MANIFEST.length, byCategory };
}
