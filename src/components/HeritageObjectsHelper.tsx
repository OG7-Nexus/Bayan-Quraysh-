import { useState } from 'react';
import { Volume2, Compass, Layers } from 'lucide-react';
import { HERITAGE_OBJECTS, HeritageObject } from '../data/heritageObjects';
import { speakArabic, playOudPluck } from '../utils/audioEngine';
import { ResilientImage } from './ResilientImage';
import { UILang } from '../i18n/translations';

interface HeritageObjectsHelperProps {
  lang: UILang;
  onEarnXp?: (amount: number, label: string) => void;
}

function ObjectGeometricDiagram({ obj, lang }: { obj: HeritageObject; lang: UILang }) {
  if (obj.id === 'jubah') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36" aria-label={obj.arabicWord}>
        {/* Cutaway geometric schematic of Al-Ju'bah (leather quiver) - zero living beings */}
        <line x1="20" y1="75" x2="340" y2="75" stroke="#8C5E1A" strokeOpacity="0.2" strokeDasharray="4 4" />
        {/* Cylindrical stitched body */}
        <rect x="34" y="46" width="196" height="58" rx="12" fill="#E8D2AA" stroke="#8C5E1A" strokeWidth="1.8" />
        {/* Brass geometric bands */}
        <rect x="52" y="46" width="12" height="58" fill="#C6923A" fillOpacity="0.45" stroke="#8C5E1A" strokeWidth="1.2" />
        <rect x="132" y="46" width="14" height="58" fill="#C6923A" fillOpacity="0.45" stroke="#8C5E1A" strokeWidth="1.2" />
        <rect x="212" y="46" width="16" height="58" fill="#0F5C6E" fillOpacity="0.22" stroke="#0F5C6E" strokeWidth="1.5" />
        {/* 8-point star brass medallion */}
        <polygon
          points="139,63 142,72 151,75 142,78 139,87 136,78 127,75 136,72"
          fill="#9A6012"
          fillOpacity="0.7"
        />
        {/* Reed arrows emerging from open rim */}
        <line x1="228" y1="60" x2="314" y2="60" stroke="#735A3D" strokeWidth="2.2" />
        <polygon points="314,55 328,60 314,65" fill="#0F5C6E" />
        <line x1="228" y1="75" x2="324" y2="75" stroke="#735A3D" strokeWidth="2.2" />
        <polygon points="324,70 338,75 324,80" fill="#0F5C6E" />
        <line x1="228" y1="90" x2="308" y2="90" stroke="#735A3D" strokeWidth="2.2" />
        <polygon points="308,85 322,90 308,95" fill="#0F5C6E" />
        {/* Callout labels */}
        <text x="112" y="30" textAnchor="middle" fill="#735A3D" fontSize="11">
          {lang === 'ar' ? 'بدن الجُعبة (الأديم)' : 'Stitched Leather Cylinder'}
        </text>
        <text x="220" y="30" textAnchor="middle" fill="#0F5C6E" fontSize="11">
          {lang === 'ar' ? 'الفوهة' : 'Brass Rim'}
        </text>
        <text x="295" y="128" textAnchor="middle" fill="#23190E" fontSize="11">
          {lang === 'ar' ? 'السِّهام والنِّصال' : 'Reed Shafts & Points'}
        </text>
      </svg>
    );
  }

  if (obj.id === 'adim_qalam') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36" aria-label={obj.arabicWord}>
        {/* Rolled parchment Adim */}
        <rect x="28" y="36" width="136" height="44" rx="18" fill="#FAF0D7" stroke="#8C5E1A" strokeWidth="1.6" />
        <ellipse cx="154" cy="58" rx="10" ry="22" fill="#EAD5B0" stroke="#8C5E1A" strokeWidth="1.4" />
        <line x1="88" y1="36" x2="88" y2="80" stroke="#9A6012" strokeWidth="2" />
        {/* Reed Qalam with slanted nib */}
        <polygon points="184,104 282,42 292,54 194,116" fill="#C6923A" fillOpacity="0.65" stroke="#735A3D" strokeWidth="1.4" />
        <polygon points="172,118 184,104 194,116" fill="#23190E" />
        {/* Octagonal Brass Inkwell */}
        <polygon points="295,86 318,86 330,98 330,118 318,130 295,130 283,118 283,98" fill="#E8D2AA" stroke="#0F5C6E" strokeWidth="1.6" />
        <circle cx="306" cy="108" r="11" fill="#23190E" fillOpacity="0.85" />
        <text x="90" y="106" textAnchor="middle" fill="#735A3D" fontSize="11">
          {lang === 'ar' ? 'رقّ الأديم' : 'Rolled Adīm'}
        </text>
        <text x="234" y="32" textAnchor="middle" fill="#0F5C6E" fontSize="11">
          {lang === 'ar' ? 'القلم (القَطّة المائلة)' : 'Beveled Reed Nib'}
        </text>
      </svg>
    );
  }

  if (obj.id === 'alam') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36" aria-label={obj.arabicWord}>
        {/* Dune horizon curve */}
        <path d="M16,124 Q120,90 190,112 T344,120" fill="none" stroke="#9A6012" strokeWidth="1.6" />
        {/* Stacked conical stone cairn */}
        <rect x="148" y="92" width="64" height="16" rx="4" fill="#D5B88C" stroke="#735A3D" strokeWidth="1.4" />
        <rect x="155" y="74" width="50" height="16" rx="4" fill="#DEC49A" stroke="#735A3D" strokeWidth="1.4" />
        <rect x="163" y="56" width="34" height="16" rx="4" fill="#E7D1AB" stroke="#735A3D" strokeWidth="1.4" />
        <polygon points="180,26 194,54 166,54" fill="#EAD5B0" stroke="#0F5C6E" strokeWidth="1.6" />
        {/* Sighting lines */}
        <line x1="65" y1="60" x2="170" y2="42" stroke="#0F5C6E" strokeDasharray="3 3" strokeOpacity="0.7" />
        <line x1="295" y1="60" x2="190" y2="42" stroke="#0F5C6E" strokeDasharray="3 3" strokeOpacity="0.7" />
        <text x="180" y="142" textAnchor="middle" fill="#735A3D" fontSize="11">
          {lang === 'ar' ? 'العَلَمُ يهدي القوافل ← ومنه اشتُقّ «العِلْم»' : 'Horizon Cairn (Al-ʿAlam) → Root of ʿIlm'}
        </text>
      </svg>
    );
  }

  if (obj.id === 'duff') {
    return (
      <svg viewBox="0 0 360 150" className="w-full h-36" aria-label={obj.arabicWord}>
        {/* Octagonal frame drum schematic */}
        <polygon
          points="152,18 208,18 242,52 242,98 208,132 152,132 118,98 118,52"
          fill="#8C5E1A"
          fillOpacity="0.22"
          stroke="#8C5E1A"
          strokeWidth="2"
        />
        <circle cx="180" cy="75" r="44" fill="#FAF0D7" stroke="#0F5C6E" strokeWidth="1.8" />
        <circle cx="180" cy="75" r="14" fill="#0F5C6E" fillOpacity="0.18" stroke="#0F5C6E" strokeDasharray="2 2" />
        <text x="180" y="79" textAnchor="middle" fill="#0F5C6E" fontSize="11" fontWeight="700">
          {lang === 'ar' ? 'دُم (—)' : 'Dum (—)'}
        </text>
        <text x="292" y="54" textAnchor="middle" fill="#9A6012" fontSize="11">
          {lang === 'ar' ? 'تَك (◡) على الإطار' : 'Tak (◡) Rim Beat'}
        </text>
        <line x1="234" y1="54" x2="254" y2="54" stroke="#9A6012" strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 150" className="w-full h-36" aria-label={obj.arabicWord}>
      <circle cx="115" cy="75" r="52" fill="#FAF0D7" stroke="#9A6012" strokeWidth="1.6" />
      <circle cx="115" cy="75" r="32" fill="#FFFBF2" stroke="#0F5C6E" strokeWidth="1.5" strokeDasharray="3 3" />
      <text x="115" y="79" textAnchor="middle" fill="#23190E" fontSize="11" fontWeight="700">
        {lang === 'ar' ? 'الجذر' : 'Root'}
      </text>
      <path d="M210,122 L210,66 Q240,26 270,66 L270,122" fill="none" stroke="#8C5E1A" strokeWidth="2" />
      <path d="M270,122 L270,66 Q300,26 330,66 L330,122" fill="none" stroke="#8C5E1A" strokeWidth="2" />
      <text x="270" y="140" textAnchor="middle" fill="#735A3D" fontSize="11">
        {lang === 'ar' ? 'الرِّواق والأَسْطُرلاب' : 'Colonnade Riwāq & Dial'}
      </text>
    </svg>
  );
}

export function HeritageObjectsHelper({ lang, onEarnXp }: HeritageObjectsHelperProps) {
  const [selectedId, setSelectedId] = useState<string>(HERITAGE_OBJECTS[0].id);
  const [viewedIds, setViewedIds] = useState<string[]>([HERITAGE_OBJECTS[0].id]);

  const activeObj = HERITAGE_OBJECTS.find((o) => o.id === selectedId) || HERITAGE_OBJECTS[0];

  const handleSelectObject = (obj: HeritageObject, idx: number) => {
    setSelectedId(obj.id);
    playOudPluck(idx);
    if (!viewedIds.includes(obj.id)) {
      setViewedIds((prev) => [...prev, obj.id]);
      onEarnXp?.(
        10,
        lang === 'ar' ? `تعرّف على ${obj.arabicWord}` : `Visualized ${obj.translit}`
      );
    }
  };

  return (
    <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/15 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-[#9A6012]">
            {lang === 'ar'
              ? 'مُصَوَّرات الأدوات التراثية · شرح بصري لما يصعب تخيّله'
              : 'Visual Artifact Helpers · Concrete Objects Behind Classical Arabic'}
          </p>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#23190E]">
            {lang === 'ar'
              ? 'تخيّل الأدوات العربية الأصيلة: الجُعْبَة، الأديم، العَلَم، والدُّفّ'
              : 'See What the Words Mean: Al-Juʿbah, Al-Adīm, Al-ʿAlam & Al-Duff'}
          </h3>
          <p className="text-sm text-[#5A4630]">
            {lang === 'ar'
              ? 'كثيراً ما تمرّ ألفاظٌ من حياة القرن السابع مثل «الجُعْبَة» أو «الأَدِيم» أو «العَلَم» دون صورة ذهنية واضحة. تصفّح كل أداة بصورتها المتحفية ورسمها التخطيطي وجذرها اللغوي.'
              : 'Classical texts often mention concrete 7th-century objects—like al-juʿbah (leather quiver) or al-adīm (tanned writing parchment)—that are hard to picture. Inspect each artifact’s museum study, geometric anatomy, and root meaning.'}
          </p>
        </div>

        <span className="text-xs font-mono-tech text-[#735A3D] tabular-nums shrink-0">
          {lang === 'ar'
            ? `تمت معاينة ${viewedIds.length}/${HERITAGE_OBJECTS.length}`
            : `Inspected ${viewedIds.length}/${HERITAGE_OBJECTS.length}`}
        </span>
      </div>

      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {HERITAGE_OBJECTS.map((obj, idx) => {
          const isSelected = obj.id === activeObj.id;
          return (
            <button
              key={obj.id}
              type="button"
              onClick={() => handleSelectObject(obj, idx)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isSelected
                  ? 'bg-[#0F5C6E] border-[#0F5C6E] text-[#FFFBF2]'
                  : 'bg-[#FAF3E4] border-[#8C5E1A]/25 text-[#23190E] hover:border-[#0F5C6E]'
              }`}
            >
              <span dir="rtl" className="font-arabic text-sm">
                {obj.arabicWord}
              </span>
              {lang === 'en' && <span className="ms-1.5 opacity-85">({obj.translit})</span>}
            </button>
          );
        })}
      </div>

      {/* Split Visual Stage: Archival Photo + Schematic Anatomy */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
          <div className="relative rounded-xl overflow-hidden border border-[#8C5E1A]/30 aspect-[4/3] bg-[#F3E6CC]">
            <ResilientImage
              src={activeObj.imageSrc}
              alt={lang === 'ar' ? activeObj.titleAr : activeObj.titleEn}
              className="w-full h-full object-cover"
              fallbackTitle={activeObj.arabicWord}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23190E]/90 via-[#23190E]/25 to-transparent flex items-end p-5">
              <div className="space-y-1">
                <p className="text-xs font-mono-tech text-[#F3D18A]">
                  {lang === 'ar' ? `الجذر: ${activeObj.root} · الجمع: ${activeObj.pluralAr}` : `${activeObj.translit} · Root ${activeObj.root}`}
                </p>
                <p className="text-base font-semibold text-[#FFFBF2]">
                  {lang === 'ar' ? activeObj.titleAr : activeObj.titleEn}
                </p>
              </div>
            </div>
          </div>

          {/* Geometric Anatomy Schematic (Strictly Inanimate) */}
          <div className="p-4 rounded-xl bg-[#FAF3E4] border border-[#8C5E1A]/20 space-y-2">
            <div className="flex items-center justify-between text-xs text-[#735A3D]">
              <span className="inline-flex items-center gap-1.5 font-medium text-[#9A6012]">
                <Layers className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'الرسم التخطيطي لأجزاء الأداة' : 'Geometric Cutaway Schematic'}</span>
              </span>
              <span>{lang === 'ar' ? 'بلا تصوير لذوات الأرواح' : 'Aniconic diagram'}</span>
            </div>
            <div dir="ltr">
              <ObjectGeometricDiagram obj={activeObj} lang={lang} />
            </div>
          </div>
        </div>

        {/* Right: Clear Explanation, Root Link & Audio */}
        <div className="lg:col-span-6 bg-[#F7EEDB] border border-[#8C5E1A]/20 rounded-xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#735A3D]">
                  {lang === 'ar' ? 'اللفظ القرشي الموثّق' : 'Classical Arabic Term'}
                </p>
                <p dir="rtl" lang="ar" className="font-arabic text-4xl font-bold text-[#23190E] mt-1">
                  {activeObj.arabicWord}
                </p>
                <p className="text-xs text-[#9A6012] font-medium mt-1">
                  {lang === 'ar'
                    ? `الجمع: ${activeObj.pluralAr} · الجذر: ${activeObj.root}`
                    : `${activeObj.translit} · Plural: ${activeObj.pluralAr} · Root: ${activeObj.root}`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => speakArabic(activeObj.arabicWord, 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'انطق اللفظ' : 'Hear Word'}</span>
              </button>
            </div>

            <div className="p-4 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/20 space-y-1.5">
              <p className="text-xs font-semibold text-[#0F5C6E]">
                {lang === 'ar' ? 'كيف تتخيّلها؟' : 'Visual Mental Picture'}
              </p>
              <p className="text-sm text-[#23190E] leading-relaxed">
                {lang === 'ar' ? activeObj.quickVisualNoteAr : activeObj.quickVisualNoteEn}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#735A3D]">
                {lang === 'ar' ? 'الوصف الدقيق في المعجم' : 'Lexical Definition'}
              </p>
              <p className="text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? activeObj.definitionAr : activeObj.definitionEn}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#9A6012]">
                {lang === 'ar' ? 'العلاقة بالمنهج والبلاغة' : 'Connection to Quraysh Fuṣḥā'}
              </p>
              <p className="text-sm text-[#3F3222] leading-relaxed">
                {lang === 'ar' ? activeObj.linguisticLinkAr : activeObj.linguisticLinkEn}
              </p>
            </div>

            {/* Key Physical Parts Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              {activeObj.parts.map((part) => (
                <div
                  key={part.labelEn}
                  className="p-3 rounded-lg bg-[#FFFBF2] border border-[#8C5E1A]/15 space-y-1"
                >
                  <p className="text-xs font-semibold text-[#23190E]">
                    {lang === 'ar' ? part.labelAr : part.labelEn}
                  </p>
                  <p className="text-[11px] text-[#5A4630] leading-snug">
                    {lang === 'ar' ? part.detailAr : part.detailEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 7th-Century Sentence Witness */}
          <div className="p-4 rounded-xl bg-[#FFFBF2] border border-[#8C5E1A]/25 space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6012]">
                <Compass className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'شاهد فصيح' : 'Classical Usage Example'}</span>
              </span>
              <button
                type="button"
                onClick={() => speakArabic(activeObj.exampleArabic, 3)}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F5C6E] hover:underline cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'استمع للجملة' : 'Hear Sentence'}</span>
              </button>
            </div>
            <p dir="rtl" lang="ar" className="font-arabic text-xl sm:text-2xl text-[#23190E] leading-relaxed">
              {activeObj.exampleArabic}
            </p>
            <p className="text-xs text-[#5A4630]">
              {lang === 'ar' ? activeObj.exampleMeaningAr : activeObj.exampleMeaningEn}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
