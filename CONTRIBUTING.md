# Contributing to Bayan Quraysh (`بيان قريش`)

Thank you for helping grow **Bayan Quraysh**, a strictly **free, non-commercial** interactive platform for learning 7th-century Classical Arabic (*Quraysh Fuṣḥā*), originated by **OG7** and left open for community development. All contributions must remain free of charge with no selling or profit of any kind.

## Great Areas to Contribute

- **Classical Curriculum & Texts (`src/data/textbookCurriculum.ts`, `src/data/curriculum.ts`)**
  - Add new graded Hijazi passages with accurate *Tashkīl*, English translations, and scholarly citations in `src/data/references.ts`.
- **Expanded Root Lexicon & Local Engines (`src/utils/localArabicEngine.ts`)**
  - Add deeply curated entries for more triliteral Arabic roots (including weak/hollow *muʿtall* roots), stage drills, or richer *Iʿrāb* morphological heuristics so standalone mode keeps getting smarter.
- **Pre-Rendered Curriculum Audio (`scripts/pregenerate-audio.mjs`)**
  - Generate static `.wav` clips mapped in `src/data/staticAudioManifest.ts` so every phrase plays instantaneously offline.
- **Accessibility, Mobile UX & Translations (`src/i18n/translations.ts`)**
  - Add UI translations (e.g., Urdu, French, Indonesian/Malay, Turkish) or keyboard shortcuts for Arabic learners worldwide.

## Content & Aesthetic Guidelines

1. **Accurate *Tashkīl***: All Classical Arabic model words and sentences should include accurate vowel diacritics (*ḥarakāt*) matching *Matn al-Ājurrūmiyyah* / *Lisan al-Arab* standards.
2. **Aniconic Visual Discipline**: Keep visuals focused on geometry, parchment, manuscripts, desert landscapes, architecture, and artifacts—no depictions of living beings.
3. **Zero-Music Ambience**: Any additions to `src/utils/ambientSoundEngine.ts` should remain purely natural environmental / white-noise soundscapes without musical instruments or melodies.
4. **Standalone Reliability**: New interactive features should gracefully work without requiring any paid API key.

## Development Workflow

```bash
npm install
npm run lint
npm run build
npm run dev
```

Pull requests, forks, and curriculum improvements are warmly welcomed—just keep attribution to **OG7** as the original creator.
