# بيان قريش — Bayan Quraysh

> **A Strictly Free, Non-Commercial Interactive Academy for 7th-Century Classical Arabic (*Quraysh Fuṣḥā*)**  
> **Conceived & originated by [OG7](#attribution-and-non-commercial-terms).**  
> **Strictly Free Only: No selling, paywalling, monetization, or profit of any kind.**

---

## What Is Bayan Quraysh?

**Bayan Quraysh (`بيان قريش`)** is a free interactive Arabic-first (`dir="rtl"`, full English toggle) learning platform built to teach **Classical Arabic as spoken in 7th-century Hijaz and Makkah (*Quraysh Fuṣḥā*)**. Rather than focusing on modern conversational slang, it bridges foundational Islamic grammatical scholarship (*Matn al-Ājurrūmiyyah*), triliteral root morphology (*Al-Ṣarf*), early un-dotted *Ḥijāzī* manuscript reading (*Rasm*), classical case endings (*Iʿrāb*), and authentic acoustic pronunciation (*Makhārij al-Ḥurūf*).

### Key Interactive Studios & Features

1. **Mastery Scroll, Daily Streak & Spaced Repetition (`طومار الإنجاز`)**
   - Tracks XP, rank progression, module completion, root mastery, and **daily learning streaks**.
   - Built-in **Spaced Repetition System (SRS)** flashcards with intervals and **portable JSON ledger export/import** (zero mandatory accounts or cloud lock-in).
2. **12-Chapter Sequential *Al-Ājurrūmiyyah* Track & Graded Readings (`المتن والقراءة`)**
   - All 12 canonical chapters of *Matn al-Ājurrūmiyyah* with verified classical scholarly citations (*المصادر*), sequential mastery gates (plus placement skip), and graded Hijazi texts toggleable **with or without *Tashkīl***.
3. **7th-Century Dialogue, Dictation & Microphone Speaking Lab (`المحادثة والنطق`)**
   - Interactive roleplay across Makkah & *Sūq ʿUkāẓ*, blind audio dictation, and a microphone speaking lab with **self-recording A/B comparison** alongside `0.75×` slow / `1.0×` standard recitation speeds.
4. **4-Stage Systematic Curriculum & Composition Lab (`المسار المنهجي`)**
   - Progressive adaptive drills and an interactive Classical Arabic sentence & *Iʿrāb* evaluator.
5. **Hijazi *Rasm* Script & *Makhārij* Lab (`الرسم الحجازي`)**
   - Layered 7th-century paleography toggling (**Bare *Rasm* → Dotted *Iʿjām* → Full *Tashkīl***), scribe decoding challenges, and deep pharyngeal/uvular articulation drills (`ض، ق، ع، ح، ص، ط`).
6. **Quraysh Root Astrolabe (`مرصد الجذور`)**
   - Explore 3-letter roots across 7 morphological patterns (*Fāʿil*, *Mafʿūl*, *Mafʿal*, *Tafʿīl*, *Faʿīl*, *Istifʿāl*), solve pattern-forging challenges, or analyze any custom 3-letter Arabic root.
7. **Quraysh Lexicon & Tribal Compass (`معجم قريش`)**
   - Contrast 7th-century *Quraysh Fuṣḥā* with regional Arabian dialectal phenomena (*Tamīm ʿAnʿanah*, *Hudhayl Faḥfaḥah*, *Ṭayy Dhū*, *Ḥimyar Am-*) and explore Makkahn idioms.
8. **Case-Ending *Iʿrāb* Builder (`صناعة الإعراب`) & Classical Poetic Meter (`أوزان الشعر`)**
   - Hands-on manipulation of `-u`, `-a`, `-i` endings and classical prosody (*Al-Ṭawīl*, *Al-Kāmil*, *Al-Rajaz*).
9. **Non-Musical Arabian Ambient Sounds & White Noise (`أجواء هادئة`)**
   - Built-in Web Audio environmental soundscape generator (**Desert Wind**, **Majlis Hearth & Embers**, **Oasis Spring**, **Hijaz Night Brown Noise**) with zero musical instruments or melodies.
10. **Standalone Zero-API-Key Architecture**
    - Runs 100% free without requiring any external AI API key via deterministic local Classical Arabic engines and browser Web Speech (`ar-SA`), while seamlessly upgrading to Gemini AI & neural voices if `GEMINI_API_KEY` is provided.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons, Web Audio API
- **Backend**: Node.js (v22+) + Express (`server.ts`)
- **Optional AI Enhancement**: `@google/genai` (only used when `GEMINI_API_KEY` is configured)

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (runs on http://localhost:3000)
npm run dev

# 3. Type-check and build for production
npm run lint
npm run build
npm start
```

> **Note:** No API key is required to run or deploy the app. If you wish to enable optional live Gemini TTS voices and cloud evaluation, copy `.env.example` to `.env` and add `GEMINI_API_KEY`.

---

## Open for Contributions

This project is **strictly free and non-commercial**, left openly on GitHub for developers, Arabic linguists, teachers, and students who wish to develop and improve it further for beneficial knowledge.

See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for ideas and guidelines on contributing new readings, roots, dialects, pre-rendered audio clips, or UI enhancements.

---

## Attribution and Non-Commercial Terms

**Conceived & originated by OG7.**

- **Strictly Free Only**: This application, its source code, and the concept/idea behind it are provided strictly **free of charge**.
- **No Selling or Profit**: Selling, paywalling, paid subscriptions, ad monetization, or making financial profit of any kind out of this app, its derivatives, or OG7's idea is **strictly prohibited**.
- **Attribution**: Anyone who forks, hosts, or builds upon this project must keep clear attribution crediting **OG7** as the original creator and keep all derivative works strictly free under [`LICENSE`](./LICENSE).
