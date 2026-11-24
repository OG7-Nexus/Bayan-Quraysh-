import { ROOTS } from '../data/curriculum';

export type ModuleKey =
  | 'curriculum'
  | 'textbook'
  | 'immersion'
  | 'script'
  | 'astrolabe'
  | 'lexicon'
  | 'irab'
  | 'meter'
  | 'trial';

export interface RootMasteryRecord {
  id: string;
  letters: [string, string, string];
  translit: string;
  coreMeaning: string;
  coreMeaningAr: string;
  patternsExplored: string[];
  forgeSolved: boolean;
  audioHeard: number;
  customAnalyzed?: boolean;
}

export interface XpEventRecord {
  id: string;
  amount: number;
  label: string;
  module?: ModuleKey;
  timestamp: number;
}

export interface SrsCardRecord {
  id: string;
  category: 'root' | 'matn' | 'lexicon';
  promptAr: string;
  promptEn: string;
  answerAr: string;
  answerEn: string;
  sourceRef: string;
  intervalDays: number;
  reps: number;
  dueAt: number;
  lastReviewedAt?: number;
}

export interface LearningStreak {
  current: number;
  longest: number;
  lastActiveDate: string | null;
}

export interface LearningProgressState {
  modulesProgress: Record<ModuleKey, number>;
  completedModules: ModuleKey[];
  rootMastery: Record<string, RootMasteryRecord>;
  xpHistory: XpEventRecord[];
  trialBestScore: { score: number; total: number } | null;
  srsQueue: SrsCardRecord[];
  streak: LearningStreak;
}

const STORAGE_KEY = 'bayan_learning_progress_v1';

export function getLocalDateKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getPreviousLocalDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return '';
  const prev = new Date(y, m - 1, d - 1);
  return getLocalDateKey(prev);
}

export function normalizeStreakForToday(
  streak: Partial<LearningStreak> | undefined,
  now = new Date()
): LearningStreak {
  const today = getLocalDateKey(now);
  const yesterday = getPreviousLocalDateKey(today);
  const lastActiveDate = typeof streak?.lastActiveDate === 'string' ? streak.lastActiveDate : null;
  const savedCurrent = typeof streak?.current === 'number' && streak.current > 0 ? Math.floor(streak.current) : 0;
  const savedLongest = typeof streak?.longest === 'number' && streak.longest > 0 ? Math.floor(streak.longest) : 0;
  const isStillAlive = lastActiveDate === today || lastActiveDate === yesterday;
  const current = isStillAlive ? Math.max(1, savedCurrent) : 0;
  return {
    current,
    longest: Math.max(savedLongest, current),
    lastActiveDate,
  };
}

export function isStreakActiveToday(streak: LearningStreak | undefined, now = new Date()): boolean {
  return streak?.lastActiveDate === getLocalDateKey(now) && (streak?.current || 0) > 0;
}

export function recordDailyStreakActivity(
  streak: LearningStreak | undefined,
  now = new Date()
): LearningStreak {
  const today = getLocalDateKey(now);
  const yesterday = getPreviousLocalDateKey(today);
  const normalized = normalizeStreakForToday(streak, now);

  if (normalized.lastActiveDate === today) {
    const current = Math.max(1, normalized.current);
    return {
      current,
      longest: Math.max(normalized.longest, current),
      lastActiveDate: today,
    };
  }

  if (normalized.lastActiveDate === yesterday) {
    const current = normalized.current + 1;
    return {
      current,
      longest: Math.max(normalized.longest, current),
      lastActiveDate: today,
    };
  }

  return {
    current: 1,
    longest: Math.max(normalized.longest, 1),
    lastActiveDate: today,
  };
}

function buildInitialRootMastery(): Record<string, RootMasteryRecord> {
  const map: Record<string, RootMasteryRecord> = {};
  for (const r of ROOTS) {
    map[r.id] = {
      id: r.id,
      letters: r.letters,
      translit: r.translit,
      coreMeaning: r.coreMeaning,
      coreMeaningAr: r.coreMeaningAr,
      patternsExplored: [],
      forgeSolved: false,
      audioHeard: 0,
    };
  }
  return map;
}

export function buildInitialSrsQueue(now = Date.now()): SrsCardRecord[] {
  return [
    {
      id: 'srs-matn-kalam',
      category: 'matn',
      promptAr: 'ما أركان الكلام التامّ في متن الآجرّوميّة؟',
      promptEn: 'What are the 4 conditions of complete Kalām in Al-Ājurrūmiyyah?',
      answerAr: 'اللَّفْظُ المُرَكَّبُ المُفِيدُ بِالوَضْعِ',
      answerEn: 'Articulated sound (Lafẓ), Composed (Murakkab), Complete (Mufīd), Arabic convention (Bi-l-Waḍʿ)',
      sourceRef: 'متن الآجرّوميّة · باب الكلام',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
    {
      id: 'srs-root-elm',
      category: 'root',
      promptAr: 'ما الأصل الحسيّ لجذر «ع ل م» في لسان الحجاز؟',
      promptEn: 'What physical desert object anchors the root ʿ-L-M?',
      answerAr: 'العَلَمُ: الحَجَرُ المَنْصُوبُ لِلهِدَايَةِ فِي الصَّحْرَاءِ',
      answerEn: 'Al-ʿAlam: a stone landmark cairn guiding travelers safely',
      sourceRef: 'لسان العرب ومقاييس اللغة (ع ل م)',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
    {
      id: 'srs-matn-irab',
      category: 'matn',
      promptAr: 'أيّ قسم من الإعراب يختص بالأسماء وأيها يختص بالأفعال؟',
      promptEn: 'Which Iʿrāb case is exclusive to nouns, and which is exclusive to verbs?',
      answerAr: 'الخَفْضُ (ـِ) لِلْأَسْمَاءِ فَقَطْ، وَالجَزْمُ (ـْ) لِلْأَفْعَالِ فَقَطْ',
      answerEn: 'Khafḍ/Jarr (-i) is exclusive to nouns; Jazm (-0) is exclusive to verbs',
      sourceRef: 'متن الآجرّوميّة · باب الإعراب',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
    {
      id: 'srs-lex-jubah',
      category: 'lexicon',
      promptAr: 'ما المقصود بـ«الجُعْبَة» و«الأَدِيم» في نصوص القرن السابع؟',
      promptEn: 'What are Al-Juʿbah and Al-Adīm in 7th-century Hijazi prose?',
      answerAr: 'الجُعْبَة: كنانة السهام الجلدية · الأَدِيم: الجلد المدبوغ للكتابة',
      answerEn: 'Al-Juʿbah: leather arrow-quiver · Al-Adīm: tanned leather writing parchment',
      sourceRef: 'لسان العرب (ج ع ب / أ د م)',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
    {
      id: 'srs-matn-inna',
      category: 'matn',
      promptAr: 'كيف يختلف عمل «إِنَّ» عن عمل «كَانَ» في المبتدأ والخبر؟',
      promptEn: 'How do Inna and Kāna govern subject & predicate oppositely?',
      answerAr: '«كَانَ» ترفع الاسم وتنصب الخبر · «إِنَّ» تنصب الاسم وترفع الخبر',
      answerEn: 'Kāna: Subject -u, Predicate -a · Inna: Subject -a, Predicate -u',
      sourceRef: 'متن الآجرّوميّة · العوامل الداخلة',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
    {
      id: 'srs-root-sdq',
      category: 'root',
      promptAr: 'ما الأصل الحسيّ لجذر «ص د ق» وكيف اشتُقّ منه الصدق؟',
      promptEn: 'What physical image underpins the root Ṣ-D-Q?',
      answerAr: 'صَلَابَةُ الرُّمْحِ الَّذِي لَا يَنْثَنِي — فَالقَوْلُ الصَّادِقُ ثَابِتٌ مُطَابِقٌ لِلْحَقِّ',
      answerEn: 'A rigid, unbending spear shaft — speech aligned firmly with reality',
      sourceRef: 'مقاييس اللغة لابن فارس (ص د ق)',
      intervalDays: 1,
      reps: 0,
      dueAt: now,
    },
  ];
}

export function createDefaultProgress(): LearningProgressState {
  return {
    modulesProgress: {
      curriculum: 0,
      textbook: 0,
      immersion: 0,
      script: 0,
      astrolabe: 0,
      lexicon: 0,
      irab: 0,
      meter: 0,
      trial: 0,
    },
    completedModules: [],
    rootMastery: buildInitialRootMastery(),
    xpHistory: [],
    trialBestScore: null,
    srsQueue: buildInitialSrsQueue(),
    streak: {
      current: 0,
      longest: 0,
      lastActiveDate: null,
    },
  };
}

export function loadLearningProgress(): LearningProgressState {
  const base = createDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    const mergedRoots = { ...base.rootMastery };
    if (parsed.rootMastery && typeof parsed.rootMastery === 'object') {
      for (const [k, v] of Object.entries(parsed.rootMastery)) {
        if (v && typeof v === 'object') {
          mergedRoots[k] = {
            ...(mergedRoots[k] || {}),
            ...v,
            patternsExplored: Array.isArray(v.patternsExplored) ? v.patternsExplored : [],
          } as RootMasteryRecord;
        }
      }
    }

    const srsQueue =
      Array.isArray(parsed.srsQueue) && parsed.srsQueue.length > 0
        ? parsed.srsQueue
        : base.srsQueue;

    return {
      modulesProgress: {
        ...base.modulesProgress,
        ...(parsed.modulesProgress || {}),
      },
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      rootMastery: mergedRoots,
      xpHistory: Array.isArray(parsed.xpHistory) ? parsed.xpHistory.slice(0, 12) : [],
      trialBestScore: parsed.trialBestScore || null,
      srsQueue,
      streak: normalizeStreakForToday(parsed.streak),
    };
  } catch {
    return base;
  }
}

export function saveLearningProgress(state: LearningProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeRootMasteryPercent(record: RootMasteryRecord | undefined): number {
  if (!record) return 0;
  const patternScore = Math.min(65, Math.round((record.patternsExplored.length / 7) * 65));
  const forgeScore = record.forgeSolved ? 25 : 0;
  const audioScore = Math.min(10, record.audioHeard * 5);
  return Math.min(100, patternScore + forgeScore + audioScore);
}

export function getDueSrsCards(queue: SrsCardRecord[], now = Date.now()): SrsCardRecord[] {
  return queue.filter((c) => c.dueAt <= now).sort((a, b) => a.dueAt - b.dueAt);
}

export function applySrsReview(
  queue: SrsCardRecord[],
  cardId: string,
  rating: 'again' | 'good' | 'mastered',
  now = Date.now()
): SrsCardRecord[] {
  const dayMs = 24 * 60 * 60 * 1000;
  return queue.map((card) => {
    if (card.id !== cardId) return card;
    if (rating === 'again') {
      return {
        ...card,
        intervalDays: 1,
        reps: 0,
        dueAt: now + 10 * 60 * 1000, // 10 minutes retry
        lastReviewedAt: now,
      };
    }
    if (rating === 'good') {
      const nextDays = Math.min(21, Math.max(1, card.intervalDays * 2));
      return {
        ...card,
        intervalDays: nextDays,
        reps: card.reps + 1,
        dueAt: now + nextDays * dayMs,
        lastReviewedAt: now,
      };
    }
    const masteredDays = Math.min(30, Math.max(7, card.intervalDays * 3));
    return {
      ...card,
      intervalDays: masteredDays,
      reps: card.reps + 1,
      dueAt: now + masteredDays * dayMs,
      lastReviewedAt: now,
    };
  });
}

export interface PortableLedgerSnapshot {
  schemaVersion: 1;
  exportedAt: string;
  xp: number;
  progress: LearningProgressState;
  stageMastery?: Record<number, number>;
  textbookCompleted?: string[];
  immersionCompleted?: string[];
}

export function buildPortableSnapshot(xp: number, progress: LearningProgressState): string {
  let stageMastery: Record<number, number> | undefined;
  let textbookCompleted: string[] | undefined;
  let immersionCompleted: string[] | undefined;
  try {
    const s1 = localStorage.getItem('bayan_stage_mastery');
    if (s1) stageMastery = JSON.parse(s1);
    const s2 = localStorage.getItem('bayan_textbook_completed');
    if (s2) textbookCompleted = JSON.parse(s2);
    const s3 = localStorage.getItem('bayan_immersion_completed');
    if (s3) immersionCompleted = JSON.parse(s3);
  } catch {
    // Ignore storage read errors
  }

  const snapshot: PortableLedgerSnapshot = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    xp,
    progress,
    stageMastery,
    textbookCompleted,
    immersionCompleted,
  };
  return JSON.stringify(snapshot, null, 2);
}

export function parsePortableSnapshot(rawJson: string): PortableLedgerSnapshot {
  const parsed = JSON.parse(rawJson) as Partial<PortableLedgerSnapshot>;
  if (
    parsed.schemaVersion !== 1 ||
    typeof parsed.xp !== 'number' ||
    !parsed.progress ||
    typeof parsed.progress !== 'object'
  ) {
    throw new Error('Invalid Bayan Quraysh ledger snapshot file.');
  }
  const base = createDefaultProgress();
  return {
    schemaVersion: 1,
    exportedAt: parsed.exportedAt || new Date().toISOString(),
    xp: Math.max(0, Math.round(parsed.xp)),
    progress: {
      ...base,
      ...parsed.progress,
      modulesProgress: {
        ...base.modulesProgress,
        ...(parsed.progress.modulesProgress || {}),
      },
      rootMastery: {
        ...base.rootMastery,
        ...(parsed.progress.rootMastery || {}),
      },
      srsQueue:
        Array.isArray(parsed.progress.srsQueue) && parsed.progress.srsQueue.length > 0
          ? parsed.progress.srsQueue
          : base.srsQueue,
      streak: normalizeStreakForToday(parsed.progress.streak),
    },
    stageMastery: parsed.stageMastery,
    textbookCompleted: parsed.textbookCompleted,
    immersionCompleted: parsed.immersionCompleted,
  };
}
