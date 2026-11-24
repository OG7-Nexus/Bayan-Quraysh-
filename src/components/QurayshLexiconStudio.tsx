import { useState } from 'react';
import { Compass, Volume2, ArrowLeftRight } from 'lucide-react';
import { DIALECT_REGIONS, BAZAAR_PHRASES } from '../data/curriculum';
import { speakArabic, playOudPluck } from '../utils/audioEngine';
import { ResilientImage } from './ResilientImage';
import { UI_COPY, UILang } from '../i18n/translations';
import stageSoukUkazImg from '../assets/images/stage_souk_ukaz_1795454167919.jpg';

interface QurayshLexiconStudioProps {
  lang: UILang;
  onEarnXp: (amount: number, label: string) => void;
  onRecordModuleProgress?: (moduleKey: 'lexicon', percent: number) => void;
}

export function QurayshLexiconStudio({
  lang,
  onEarnXp,
  onRecordModuleProgress,
}: QurayshLexiconStudioProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('quraysh');
  const [exploredRegions, setExploredRegions] = useState<string[]>(['quraysh']);
  const [activePhraseId, setActivePhraseId] = useState<string>(BAZAAR_PHRASES[0].id);

  const t = UI_COPY[lang].lexicon;
  const activeRegion =
    DIALECT_REGIONS.find((r) => r.id === selectedRegionId) || DIALECT_REGIONS[0];
  const activePhrase =
    BAZAAR_PHRASES.find((p) => p.id === activePhraseId) || BAZAAR_PHRASES[0];

  const handleSelectRegion = (id: string, idx: number) => {
    setSelectedRegionId(id);
    playOudPluck(idx);
    if (!exploredRegions.includes(id)) {
      const next = [...exploredRegions, id];
      setExploredRegions(next);
      const r = DIALECT_REGIONS.find((d) => d.id === id);
      onEarnXp(10, lang === 'ar' ? `استكشاف ${r?.tribeAr ?? id}` : `Explored ${id} dialect`);
      onRecordModuleProgress?.(
        'lexicon',
        Math.round((next.length / DIALECT_REGIONS.length) * 100)
      );
    }
  };

  return (
    <section className="space-y-10" aria-labelledby="lexicon-heading">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#8C5E1A]/20 pb-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9A6012]">{t.kicker}</p>
          <h2 id="lexicon-heading" className="font-display text-2xl sm:text-3xl font-semibold text-[#23190E] text-balance">
            {t.title}
          </h2>
          <p className="text-sm sm:text-base text-[#5A4630]">{t.subtitle}</p>
        </div>
        <div className="text-xs font-mono-tech text-[#735A3D] tabular-nums">
          {t.regionsSurveyed}: <span className="text-[#0F5C6E] font-semibold">{exploredRegions.length}/{DIALECT_REGIONS.length}</span>
        </div>
      </div>

      {/* Arabian Peninsula Dialect Compass */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#9A6012]">
              <Compass className="w-4 h-4" />
              <span>{t.mapHeader}</span>
            </span>
            <span className="text-xs text-[#735A3D]">{t.selectBeacon}</span>
          </div>

          <div dir="ltr" className="relative w-full aspect-[4/3.6] bg-[#F5EBD6] rounded-lg border border-[#8C5E1A]/20 overflow-hidden">
            <svg viewBox="0 0 420 380" className="w-full h-full" aria-label={t.mapHeader}>
              <circle cx="168" cy="215" r="175" fill="none" stroke="#9A6012" strokeOpacity="0.18" strokeDasharray="3 5" />
              <circle cx="168" cy="215" r="115" fill="none" stroke="#9A6012" strokeOpacity="0.22" strokeDasharray="2 4" />
              <circle cx="168" cy="215" r="55" fill="none" stroke="#0F5C6E" strokeOpacity="0.25" />

              <path
                d="M115,45 L210,38 L295,95 L360,155 L385,220 L340,295 L255,345 L180,335 L155,275 L125,215 L108,140 Z"
                fill="#EAD5B0"
                fillOpacity="0.85"
                stroke="#9A6012"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />

              <path
                d="M135,105 L155,175 L175,235 L205,295"
                fill="none"
                stroke="#9A6012"
                strokeOpacity="0.35"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {DIALECT_REGIONS.filter((r) => r.id !== 'quraysh').map((r) => (
                <line
                  key={`arc-${r.id}`}
                  x1={168}
                  y1={215}
                  x2={r.coordinates.x}
                  y2={r.coordinates.y}
                  stroke={selectedRegionId === r.id ? '#0F5C6E' : '#9A6012'}
                  strokeOpacity={selectedRegionId === r.id ? 0.85 : 0.25}
                  strokeWidth={selectedRegionId === r.id ? 2 : 1}
                  strokeDasharray={selectedRegionId === r.id ? 'none' : '3 3'}
                />
              ))}

              {DIALECT_REGIONS.map((region, idx) => {
                const isSelected = region.id === selectedRegionId;
                const isQuraysh = region.id === 'quraysh';
                return (
                  <g
                    key={region.id}
                    onClick={() => handleSelectRegion(region.id, idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={lang === 'ar' ? region.tribeAr : region.tribe}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectRegion(region.id, idx);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle
                        cx={region.coordinates.x}
                        cy={region.coordinates.y}
                        r="20"
                        fill="none"
                        stroke={isQuraysh ? '#9A6012' : '#0F5C6E'}
                        strokeOpacity="0.55"
                        strokeWidth="1.4"
                      />
                    )}
                    {isQuraysh ? (
                      <polygon
                        points={`${region.coordinates.x},${region.coordinates.y - 11} ${region.coordinates.x + 4},${region.coordinates.y - 4} ${region.coordinates.x + 11},${region.coordinates.y} ${region.coordinates.x + 4},${region.coordinates.y + 4} ${region.coordinates.x},${region.coordinates.y + 11} ${region.coordinates.x - 4},${region.coordinates.y + 4} ${region.coordinates.x - 11},${region.coordinates.y} ${region.coordinates.x - 4},${region.coordinates.y - 4}`}
                        fill={isSelected ? '#9A6012' : '#B87D20'}
                        stroke="#FFFBF2"
                        strokeWidth="1.2"
                      />
                    ) : (
                      <polygon
                        points={`${region.coordinates.x},${region.coordinates.y - 8} ${region.coordinates.x + 8},${region.coordinates.y} ${region.coordinates.x},${region.coordinates.y + 8} ${region.coordinates.x - 8},${region.coordinates.y}`}
                        fill={isSelected ? '#0F5C6E' : '#FFFBF2'}
                        stroke={isSelected ? '#23190E' : '#9A6012'}
                        strokeOpacity={isSelected ? 1 : 0.7}
                        strokeWidth="1.3"
                      />
                    )}
                    <text
                      x={region.coordinates.x}
                      y={region.coordinates.y + 23}
                      textAnchor="middle"
                      fill="#23190E"
                      fontSize="12"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {lang === 'ar' ? region.tribeAr : region.tribe}
                    </text>
                  </g>
                );
              })}

              <g transform="translate(362, 54)" opacity="0.7">
                <circle cx="0" cy="0" r="18" fill="none" stroke="#9A6012" strokeWidth="1" />
                <polygon points="0,-14 3,0 0,14 -3,0" fill="#9A6012" />
                <text x="0" y="-22" textAnchor="middle" fill="#735A3D" fontSize="10">{t.northAbbr}</text>
              </g>
            </svg>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {DIALECT_REGIONS.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRegion(r.id, idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  r.id === selectedRegionId
                    ? 'bg-[#0F5C6E] text-[#FFFBF2]'
                    : 'bg-[#F7EEDB] text-[#3F3222] border border-[#8C5E1A]/20 hover:border-[#0F5C6E]'
                }`}
              >
                {lang === 'ar' ? r.tribeAr : r.tribe}
              </button>
            ))}
          </div>
        </div>

        {/* Dialect Comparison Deck */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-6">
          <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 space-y-5 flex-1 shadow-sm">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#0F5C6E]">
                {lang === 'ar'
                  ? `${activeRegion.regionAr} · ${activeRegion.phenomenonAr}`
                  : `${activeRegion.region} · ${activeRegion.phenomenon}`}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#23190E]">
                {lang === 'ar' ? activeRegion.tribeAr : activeRegion.tribe}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-[#FAF3E4] border border-[#9A6012]/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#9A6012]">{t.qurayshStandardLabel}</span>
                  <button
                    type="button"
                    onClick={() => speakArabic(activeRegion.qurayshForm, 0)}
                    className="p-1 text-[#0F5C6E] hover:text-[#23190E] cursor-pointer"
                    aria-label={t.qurayshStandardLabel}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p dir="rtl" lang="ar" className="font-arabic text-xl text-[#23190E]">
                  {activeRegion.qurayshForm}
                </p>
                {lang === 'en' && (
                  <p className="text-xs font-mono-tech text-[#5A4630]">{activeRegion.qurayshTranslit}</p>
                )}
              </div>

              <div className="p-4 rounded-lg bg-[#FAF3E4] border border-[#0F5C6E]/30 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0F5C6E]">
                    {activeRegion.id === 'quraysh'
                      ? t.everydayVariant
                      : lang === 'ar'
                        ? `${t.tribalVariantSuffix} ${activeRegion.tribeAr}`
                        : `${activeRegion.tribe} ${t.tribalVariantSuffix}`}
                  </span>
                  <ArrowLeftRight className="w-3.5 h-3.5 text-[#0F5C6E]" />
                </div>
                <p dir="rtl" lang="ar" className="font-arabic text-xl text-[#23190E]">
                  {activeRegion.tribalForm}
                </p>
                {lang === 'en' && (
                  <p className="text-xs font-mono-tech text-[#5A4630]">{activeRegion.tribalTranslit}</p>
                )}
              </div>
            </div>

            <div className="text-xs text-[#735A3D]">
              {t.meaningLabel}:{' '}
              <span className="text-[#23190E] font-medium">
                {lang === 'ar' ? activeRegion.meaningAr : activeRegion.meaning}
              </span>
            </div>

            <p className="text-sm text-[#3F3222] leading-relaxed pt-2 border-t border-[#8C5E1A]/15">
              {lang === 'ar' ? activeRegion.linguisticInsightAr : activeRegion.linguisticInsight}
            </p>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-[#8C5E1A]/25 h-44 shadow-sm">
            <ResilientImage
              src={stageSoukUkazImg}
              alt={t.courtyardTag}
              className="w-full h-full object-cover"
              fallbackTitle={t.courtyardTag}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#23190E]/90 via-[#23190E]/45 to-transparent flex items-end p-5">
              <div>
                <p className="text-xs text-[#F3D18A]">{t.courtyardTag}</p>
                <p className="text-sm text-[#FFFBF2] mt-0.5">{t.courtyardNote}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Makkahn Expressions Deck */}
      <div className="bg-[#FFFBF2] border border-[#8C5E1A]/25 rounded-xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div>
          <h3 className="font-display text-xl font-semibold text-[#23190E]">{t.bazaarTitle}</h3>
          <p className="text-sm text-[#5A4630] mt-1">{t.bazaarSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-2">
            {BAZAAR_PHRASES.map((phrase, idx) => {
              const isSelected = phrase.id === activePhrase.id;
              return (
                <button
                  key={phrase.id}
                  type="button"
                  onClick={() => {
                    setActivePhraseId(phrase.id);
                    speakArabic(phrase.arabic, idx);
                  }}
                  className={`w-full text-start p-4 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#F3E6CC] border-[#0F5C6E] text-[#23190E]'
                      : 'bg-[#FAF3E4] border-[#8C5E1A]/20 text-[#3F3222] hover:border-[#0F5C6E]'
                  }`}
                >
                  <div className="min-w-0">
                    <p dir="rtl" lang="ar" className="font-arabic text-lg text-[#23190E] truncate">
                      {phrase.arabic}
                    </p>
                    <p className="text-xs text-[#735A3D] truncate mt-0.5">
                      {lang === 'ar' ? phrase.meaningAr : phrase.english}
                    </p>
                  </div>
                  <Volume2 className="w-4 h-4 text-[#0F5C6E] shrink-0" />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 bg-[#F7EEDB] border border-[#8C5E1A]/20 rounded-xl p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-start justify-between gap-4">
              <span className="text-xs font-semibold text-[#0F5C6E]">{t.selectedIdiom}</span>
              <button
                type="button"
                onClick={() => speakArabic(activePhrase.arabic, 2)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F5C6E] text-[#FFFBF2] text-xs font-medium hover:bg-[#147287] transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>{t.speakPhrase}</span>
              </button>
            </div>

            <div className="space-y-2 py-2">
              <p dir="rtl" lang="ar" className="font-arabic text-3xl sm:text-4xl text-[#23190E] leading-loose">
                {activePhrase.arabic}
              </p>
              {lang === 'en' && (
                <p className="text-sm font-mono-tech text-[#9A6012]">{activePhrase.translit}</p>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-[#8C5E1A]/15">
              <div>
                <p className="text-xs text-[#735A3D]">{t.meaningLabel}</p>
                <p className="text-base font-medium text-[#23190E] mt-0.5">
                  {lang === 'ar' ? activePhrase.meaningAr : activePhrase.english}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{t.literalRootLabel}</p>
                <p className="text-sm text-[#0F5C6E] font-medium mt-0.5">
                  {lang === 'ar' ? activePhrase.literalRootAr : activePhrase.literalRoot}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#735A3D]">{t.historicalContextLabel}</p>
                <p className="text-sm text-[#3F3222] mt-0.5">
                  {lang === 'ar' ? activePhrase.contextAr : activePhrase.context}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
