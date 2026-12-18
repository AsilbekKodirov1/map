import React, { useState } from 'react';
import { Search, Target, CheckCircle2, TrendingUp, BookOpen } from 'lucide-react';
import { Career, Lang } from '../types';
import { translations } from '../data/translations';
import { careersData } from '../data/careers';

interface ExploreCareerPageProps {
  lang: Lang;
  targetCareerId: string | null;
  onSelectTargetCareer: (id: string) => void;
}

export const ExploreCareerPage: React.FC<ExploreCareerPageProps> = ({
  lang,
  targetCareerId,
  onSelectTargetCareer,
}) => {
  const t = translations[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | Career['category']>('all');

  const categories: ('all' | Career['category'])[] = [
    'all',
    'tech',
    'medicine',
    'business',
    'engineering',
    'design',
  ];

  const filtered = careersData.filter((c) => {
    const matchesCat = category === 'all' || c.category === category;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      c.title[lang].toLowerCase().includes(q) ||
      c.shortDesc[lang].toLowerCase().includes(q) ||
      c.subjects.some((s) => s[lang].toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400">
          {t.careerBadge}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">{t.careerTitle}</h1>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.careerSearchPlaceholder}
            className="w-full rounded-xl border bg-[var(--bg-card)] pl-10 pr-4 py-2.5 text-sm outline-none focus:border-blue-500"
            style={{ borderColor: 'var(--border-subtle)' }}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wide transition-all cursor-pointer ${
                category === cat
                  ? 'bg-blue-600 text-white'
                  : 'border text-[var(--text-secondary)] hover:border-blue-500/40'
              }`}
              style={category === cat ? {} : { borderColor: 'var(--border-subtle)' }}
            >
              {cat === 'all' ? t.careerAll : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Career Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((career) => {
          const isTarget = targetCareerId === career.id;
          return (
            <div
              key={career.id}
              className="glow-card rounded-2xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400">
                    {career.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                    <TrendingUp className="h-3.5 w-3.5" />
                    {career.growth}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold">{career.title[lang]}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {career.fullDesc[lang]}
                </p>

                <div className="pt-2 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-400">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>{t.careerSubjects}:</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {career.subjects.map((sub, i) => (
                      <span
                        key={i}
                        className="text-xs px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      >
                        {sub[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <div className="text-[var(--text-muted)]">{t.careerSalary}</div>
                    <div className="font-bold">{career.avgSalary}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-muted)]">IELTS / SAT</div>
                    <div className="font-bold">
                      {career.ieltsTarget} • {career.satTarget}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onSelectTargetCareer(career.id)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all cursor-pointer ${
                    isTarget
                      ? 'bg-emerald-500 text-white'
                      : 'bg-blue-600/15 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white'
                  }`}
                >
                  {isTarget ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{t.careerSelected}</span>
                    </>
                  ) : (
                    <>
                      <Target className="h-4 w-4" />
                      <span>{t.careerSetTarget}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
