import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  MapPin,
  GraduationCap,
  Award,
} from 'lucide-react';
import { Lang, University } from '../types';
import { translations } from '../data/translations';

interface UniversityCardOpeningProps {
  universities: University[];
  lang: Lang;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectUniversity?: (uni: University) => void;
}

export const UniversityCardOpening: React.FC<UniversityCardOpeningProps> = ({
  universities,
  lang,
  savedIds,
  onToggleSave,
  onSelectUniversity,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = translations[lang];

  if (universities.length === 0) return null;

  const activeUni = universities[activeIndex % universities.length];
  const orderedCards = [
    ...universities.slice(activeIndex + 1),
    ...universities.slice(0, activeIndex),
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + universities.length) % universities.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % universities.length);
  };

  const progressPct = ((activeIndex + 1) / universities.length) * 100;
  const isSaved = savedIds.includes(activeUni.id);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-white/15 bg-zinc-950 text-white shadow-2xl min-h-[560px] lg:min-h-[620px] flex flex-col justify-between">
      {/* Full-bleed background image */}
      <div key={activeUni.id} className="absolute inset-0 animate-bg-reveal">
        <img
          src={activeUni.image}
          alt={activeUni.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/50" />
      </div>

      {/* Top progress bar */}
      <div className="relative z-10 h-1 w-full bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="relative z-10 flex flex-1 flex-col lg:flex-row items-end lg:items-center justify-between gap-8 p-6 sm:p-10 lg:p-12">
        {/* Left Info */}
        <div key={`info-${activeUni.id}`} className="max-w-xl space-y-5 animate-text-slide">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/35 bg-orange-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-orange-300 backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5" />
            <span>
              {activeUni.city[lang]}, {activeUni.country[lang]}
            </span>
            <span className="text-orange-400">•</span>
            <span>World Rank #{activeUni.rank}</span>
          </div>

          <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[1.08] text-white">
            {activeUni.name}
          </h3>

          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {activeUni.fullDesc[lang]}
          </p>

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-md">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                {t.finderIelts}
              </div>
              <div className="text-base font-bold text-amber-300">{activeUni.ieltsMin}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-md">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                {t.finderSat}
              </div>
              <div className="text-base font-bold text-orange-300">{activeUni.satRange}</div>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 backdrop-blur-md">
              <div className="text-[11px] uppercase tracking-wider text-zinc-400">
                {t.finderAcceptance}
              </div>
              <div className="text-base font-bold text-white">{activeUni.acceptanceRate}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-300 font-medium">
            <Award className="h-4 w-4 shrink-0" />
            <span>{activeUni.scholarship[lang]}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onToggleSave(activeUni.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                isSaved
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/35 hover:brightness-110'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  <span>{t.uniSavedBtn}</span>
                </>
              ) : (
                <>
                  <Bookmark className="h-4 w-4" />
                  <span>{t.uniSaveBtn}</span>
                </>
              )}
            </button>

            {onSelectUniversity && (
              <button
                onClick={() => onSelectUniversity(activeUni)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md hover:bg-white/20 transition-all cursor-pointer"
              >
                <GraduationCap className="h-4 w-4" />
                <span>{t.uniExploreBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right: Expandable / Opening Cards Row */}
        <div className="w-full lg:w-auto flex flex-col items-end gap-5">
          <div className="flex gap-3.5 overflow-x-auto pb-2 max-w-full lg:max-w-[540px] no-scrollbar">
            {orderedCards.slice(0, 4).map((uni) => {
              const targetIdx = universities.findIndex((u) => u.id === uni.id);
              return (
                <button
                  key={uni.id}
                  onClick={() => setActiveIndex(targetIdx)}
                  className="group relative h-56 w-40 sm:h-64 sm:w-44 shrink-0 overflow-hidden rounded-2xl border border-white/20 text-left shadow-xl transition-all duration-500 hover:w-48 hover:border-orange-400 hover:shadow-orange-500/30 cursor-pointer"
                >
                  <img
                    src={uni.image}
                    alt={uni.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/95 via-zinc-950/35 to-transparent" />
                  <div className="absolute top-3 left-3 h-1 w-6 rounded-full bg-orange-400 transition-all group-hover:w-10" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-[10px] font-medium uppercase tracking-wider text-orange-300">
                      {uni.country[lang]}
                    </div>
                    <div className="font-display text-sm font-bold leading-snug text-white line-clamp-2">
                      {uni.name}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex w-full items-center justify-between lg:justify-end gap-6">
            <div className="flex items-center gap-2.5">
              <button
                onClick={handlePrev}
                aria-label="Previous university"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-orange-500 hover:border-orange-400 transition-all cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next university"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-orange-500 hover:border-orange-400 transition-all cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="font-display text-3xl font-bold tracking-tight text-white/90">
              {String(activeIndex + 1).padStart(2, '0')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
