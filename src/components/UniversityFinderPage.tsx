import React, { useState } from 'react';
import { Search, Bookmark, BookmarkCheck, MapPin, Award, GraduationCap } from 'lucide-react';
import { Lang } from '../types';
import { translations } from '../data/translations';
import { universitiesData } from '../data/universities';
import { UniversityCardOpening } from './UniversityCardOpening';

interface UniversityFinderPageProps {
  lang: Lang;
  savedIds: string[];
  onToggleSave: (id: string) => void;
}

export const UniversityFinderPage: React.FC<UniversityFinderPageProps> = ({
  lang,
  savedIds,
  onToggleSave,
}) => {
  const t = translations[lang];
  const [query, setQuery] = useState('');
  const [countryFilter, setCountryFilter] = useState('all');

  const countries = Array.from(new Set(universitiesData.map((u) => u.country.en)));

  const filtered = universitiesData.filter((u) => {
    const matchesCountry = countryFilter === 'all' || u.country.en === countryFilter;
    const q = query.toLowerCase();
    const matchesQ =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.country[lang].toLowerCase().includes(q) ||
      u.topMajors.some((m) => m.toLowerCase().includes(q));
    return matchesCountry && matchesQ;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-12">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400">
          {t.uniBadge}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">{t.uniTitle}</h1>
        <p className="text-sm text-[var(--text-secondary)]">{t.uniSubtitle}</p>
      </div>

      {/* Interactive Card Opening Showcase */}
      <UniversityCardOpening
        universities={universitiesData}
        lang={lang}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
      />

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between pt-4">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.finderSearchPlaceholder}
            className="w-full rounded-xl border bg-[var(--bg-card)] pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-500"
            style={{ borderColor: 'var(--border-subtle)' }}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCountryFilter('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              countryFilter === 'all'
                ? 'bg-blue-600 text-white'
                : 'border text-[var(--text-secondary)]'
            }`}
            style={countryFilter === 'all' ? {} : { borderColor: 'var(--border-subtle)' }}
          >
            {t.finderAllCountries}
          </button>
          {countries.map((c) => (
            <button
              key={c}
              onClick={() => setCountryFilter(c)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                countryFilter === c
                  ? 'bg-blue-600 text-white'
                  : 'border text-[var(--text-secondary)]'
              }`}
              style={countryFilter === c ? {} : { borderColor: 'var(--border-subtle)' }}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* University Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((uni) => {
          const isSaved = savedIds.includes(uni.id);
          return (
            <div
              key={uni.id}
              className="glow-card rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={uni.image}
                    alt={uni.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-blue-600/90 px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Rank #{uni.rank}
                  </span>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-slate-200 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    <span>
                      {uni.city[lang]}, {uni.country[lang]}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-display text-lg font-bold">{uni.name}</h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {uni.shortDesc[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {uni.topMajors.slice(0, 3).map((m, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 space-y-3">
                <div
                  className="grid grid-cols-3 gap-2 rounded-xl border p-2.5 text-center text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">{t.finderIelts}</div>
                    <div className="font-bold text-cyan-400">{uni.ieltsMin}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">{t.finderSat}</div>
                    <div className="font-bold text-blue-400">{uni.satRange}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-muted)]">{t.finderAcceptance}</div>
                    <div className="font-bold">{uni.acceptanceRate}</div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                  <Award className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{uni.scholarship[lang]}</span>
                </div>

                <button
                  onClick={() => onToggleSave(uni.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                    isSaved
                      ? 'bg-emerald-500 text-white'
                      : 'bg-blue-600/15 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white'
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
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-[var(--text-muted)] flex flex-col items-center gap-2">
          <GraduationCap className="h-8 w-8 text-blue-500" />
          <p>No universities match your search.</p>
        </div>
      )}
    </div>
  );
};
