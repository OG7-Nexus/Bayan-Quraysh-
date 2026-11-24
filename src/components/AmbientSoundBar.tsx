import { useEffect, useState } from 'react';
import { ChevronDown, Droplets, Flame, Moon, VolumeX, Wind } from 'lucide-react';
import {
  AMBIENT_SCENES,
  AmbientSceneId,
  getSavedPreferredAmbientScene,
  setAmbientScene,
  setAmbientVolume,
  subscribeAmbientSound,
} from '../utils/ambientSoundEngine';
import { UILang } from '../i18n/translations';

interface AmbientSoundBarProps {
  lang: UILang;
}

function getSceneIcon(scene: AmbientSceneId) {
  switch (scene) {
    case 'desert-wind':
      return Wind;
    case 'majlis-fire':
      return Flame;
    case 'oasis-spring':
      return Droplets;
    case 'hijaz-night':
      return Moon;
    default:
      return Wind;
  }
}

export function AmbientSoundBar({ lang }: AmbientSoundBarProps) {
  const [open, setOpen] = useState(false);
  const [scene, setScene] = useState<AmbientSceneId>('off');
  const [volume, setVolume] = useState(0.35);

  useEffect(() => {
    return subscribeAmbientSound((state) => {
      setScene(state.scene);
      setVolume(state.volume);
    });
  }, []);

  const activeMeta = AMBIENT_SCENES.find((s) => s.id === scene);
  const ActiveIcon = getSceneIcon(scene);
  const isPlaying = scene !== 'off';

  const handleQuickToggle = () => {
    if (isPlaying) {
      setAmbientScene('off');
    } else {
      setAmbientScene(getSavedPreferredAmbientScene());
    }
  };

  return (
    <div className="relative">
      <div className="inline-flex items-center rounded-lg bg-[#FAF3E4] border border-[#8C5E1A]/20 text-xs overflow-hidden">
        <button
          type="button"
          onClick={handleQuickToggle}
          title={
            lang === 'ar'
              ? 'أجواء عربية طبيعية وضوضاء بيضاء للتركيز (بدون موسيقى)'
              : 'Non-musical Arabian natural ambience & white noise'
          }
          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
            isPlaying
              ? 'bg-[#0F5C6E] text-[#FFFBF2] font-medium'
              : 'text-[#5A4630] hover:text-[#23190E]'
          }`}
        >
          <ActiveIcon className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isPlaying && activeMeta
              ? lang === 'ar'
                ? activeMeta.titleAr
                : activeMeta.titleEn
              : lang === 'ar'
                ? 'أجواء هادئة'
                : 'Ambience'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={lang === 'ar' ? 'اختيار صوت البيئة والضوضاء البيضاء' : 'Choose ambient white noise'}
          className="px-2 py-1.5 border-s border-[#8C5E1A]/20 text-[#5A4630] hover:text-[#23190E] hover:bg-[#F3E6CC]/60 transition-colors cursor-pointer"
        >
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <div
          className={`absolute top-full mt-2 z-40 w-80 sm:w-96 rounded-xl bg-[#FFFBF2] border border-[#8C5E1A]/30 shadow-lg p-4 space-y-3.5 ${
            lang === 'ar' ? 'left-0 sm:right-auto' : 'right-0'
          }`}
        >
          <div className="flex items-start justify-between gap-3 border-b border-[#8C5E1A]/15 pb-2.5">
            <div>
              <p className="font-display text-sm font-semibold text-[#23190E]">
                {lang === 'ar' ? 'أجواء عربية طبيعية وضوضاء بيضاء' : 'Arabian Cultural Ambience & White Noise'}
              </p>
              <p className="text-[11px] text-[#0F5C6E] font-medium mt-0.5">
                {lang === 'ar'
                  ? 'أصوات طبيعية خالصة للتركيز والمطالعة · بدون موسيقى'
                  : 'Pure environmental & white-noise textures · Zero music'}
              </p>
            </div>
            {isPlaying && (
              <button
                type="button"
                onClick={() => setAmbientScene('off')}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#8C5E1A]/25 text-[11px] text-[#5A4630] hover:text-[#23190E] cursor-pointer shrink-0"
              >
                <VolumeX className="w-3 h-3" />
                <span>{lang === 'ar' ? 'إيقاف' : 'Mute'}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2">
            {AMBIENT_SCENES.map((item) => {
              const Icon = getSceneIcon(item.id);
              const selected = scene === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAmbientScene(selected ? 'off' : item.id)}
                  className={`w-full text-start p-2.5 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                    selected
                      ? 'bg-[#0F5C6E]/10 border-[#0F5C6E] text-[#23190E]'
                      : 'bg-[#FAF3E4]/75 border-[#8C5E1A]/20 hover:border-[#8C5E1A]/45 text-[#3F3222]'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                      selected ? 'bg-[#0F5C6E] text-[#FFFBF2]' : 'bg-[#F3E6CC] text-[#9A6012]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-[#23190E]">
                      {lang === 'ar' ? item.titleAr : item.titleEn}
                    </p>
                    <p className="text-[11px] text-[#5A4630] leading-snug mt-0.5">
                      {lang === 'ar' ? item.descAr : item.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-[#8C5E1A]/15 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] text-[#5A4630]">
              <span>{lang === 'ar' ? 'شدّة الصوت الخلفي' : 'Ambient Level'}</span>
              <span className="font-mono-tech tabular-nums text-[#9A6012] font-semibold">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={90}
              value={Math.round(volume * 100)}
              onChange={(e) => setAmbientVolume(Number(e.target.value) / 100)}
              aria-label={lang === 'ar' ? 'شدة صوت الأجواء الطبيعية' : 'Ambient volume'}
              className="w-full accent-[#0F5C6E] cursor-pointer"
            />
          </div>
        </div>
      )}
    </div>
  );
}
