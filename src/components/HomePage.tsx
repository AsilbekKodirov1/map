import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Target,
  BookOpen,
  Globe2,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  GraduationCap,
  Compass,
  Award,
  X,
} from 'lucide-react';
import { Lang, PageId, Theme } from '../types';
import { translations } from '../data/translations';
import { universitiesData } from '../data/universities';
import { UniversityCardOpening } from './UniversityCardOpening';
import { TiltCard } from './TiltCard';

interface HomePageProps {
  lang: Lang;
  theme: Theme;
  setActivePage: (p: PageId) => void;
  savedUniIds: string[];
  onToggleSaveUni: (id: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  lang,
  theme,
  setActivePage,
  savedUniIds,
  onToggleSaveUni,
}) => {
  const t = translations[lang];
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 20 });
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang, theme]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const marqueeItems = [
    'University of Oxford',
    'MIT',
    'Stanford University',
    'Harvard University',
    'ETH Zurich',
    'NUS Singapore',
    'University of Cambridge',
    'University of Toronto',
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden"
    >
      {/* Dynamic Cursor-Following Warm Orange Spotlight (Video 1 Style) */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background:
            theme === 'dark'
              ? `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(249, 115, 22, 0.11), transparent 65%)`
              : `radial-gradient(650px circle at ${mousePos.x}% ${mousePos.y}%, rgba(249, 115, 22, 0.05), transparent 65%)`,
        }}
      />

      {/* 1. HERO SECTION + GLOWING ORANGE ARC + DREAM UNIVERSITY DASHBOARD PREVIEW */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:pt-20">
        <div className="mx-auto max-w-3xl text-center space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold text-orange-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            {t.heroTitle1}{' '}
            <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 bg-clip-text text-transparent">
              {t.heroTitle2}
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            {t.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={() => setActivePage('career-test')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-500/30 hover:brightness-110 transition-all cursor-pointer"
            >
              <span>{t.heroCtaPrimary}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setActivePage('future-plan')}
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all hover:border-orange-500/60 cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
            >
              <Target className="h-4 w-4 text-orange-500" />
              <span>Dream University Dashboard</span>
            </button>
          </div>
        </div>

        {/* Glowing Orange Arc & Dashboard Preview (Matching Video 1) */}
        <div className="hero-arc-glow mt-16 sm:mt-20">
          <div className="hero-arc-ring relative z-10 mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[var(--bg-card)] p-5 sm:p-8 backdrop-blur-2xl">
            {/* Top Mockup Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 mb-6"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-500" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Future Map • Dream University &amp; Career OS
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>IELTS 7.5+ &amp; SAT 1500+ Ready</span>
              </div>
            </div>

            {/* 4 Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Dream University', value: 'Oxford', sub: 'Target #1', icon: GraduationCap },
                { label: 'IELTS Readiness', value: '7.5 / 9', sub: 'Reading & Listening', icon: BookOpen },
                { label: 'SAT Math & R/W', value: '1500+', sub: 'Official Drills', icon: TrendingUp },
                { label: t.heroStat4Label, value: '88%', sub: 'Goal Progress', icon: Target },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border p-4 transition-all hover:border-orange-500/45"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor:
                        theme === 'dark' ? 'rgba(9, 9, 11, 0.65)' : 'rgba(249, 250, 251, 0.9)',
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-[var(--text-muted)]">
                        {stat.label}
                      </span>
                      <Icon className="h-4 w-4 text-orange-500" />
                    </div>
                    <div className="font-display text-2xl font-bold">{stat.value}</div>
                    <div className="text-[11px] text-orange-400 font-medium mt-0.5">{stat.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* 3 Interactive Pillars */}
            <div className="grid md:grid-cols-3 gap-4">
              <div
                onClick={() => setActivePage('career-test')}
                className="glow-card rounded-2xl p-4 cursor-pointer"
              >
                <div className="text-xs font-semibold text-orange-400 mb-1">01 • CAREER TEST</div>
                <div className="font-display font-bold text-base mb-2">AI &amp; Software Architect</div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] px-2 py-0.5 rounded bg-orange-500/15 text-orange-400">
                    Math
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-400">
                    Computer Science
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-zinc-500/15 text-zinc-400">
                    Physics
                  </span>
                </div>
              </div>

              <div
                onClick={() => setActivePage('academy')}
                className="glow-card rounded-2xl p-4 cursor-pointer"
              >
                <div className="text-xs font-semibold text-amber-400 mb-1">02 • IELTS &amp; SAT</div>
                <div className="font-display font-bold text-base mb-2">Reading • Listening • Math</div>
                <div className="w-full h-2 rounded-full bg-orange-500/15 overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-orange-500 to-amber-400 rounded-full" />
                </div>
                <div className="text-[11px] text-[var(--text-muted)] mt-2">
                  Real Audio &amp; Interactive Exam Drills
                </div>
              </div>

              <div
                onClick={() => setActivePage('future-plan')}
                className="glow-card rounded-2xl p-4 cursor-pointer"
              >
                <div className="text-xs font-semibold text-emerald-400 mb-1">03 • DREAM CAMPUS</div>
                <div className="font-display font-bold text-base mb-2">Oxford / MIT / Stanford</div>
                <div className="text-xs text-[var(--text-secondary)]">
                  Track gap analysis &amp; admission milestones
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <section
        className="relative z-10 border-y py-5 overflow-hidden"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="animate-marquee flex items-center gap-12">
          {[...marqueeItems, ...marqueeItems].map((uni, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2.5 text-sm font-semibold tracking-wide text-[var(--text-muted)] uppercase whitespace-nowrap"
            >
              <GraduationCap className="h-4 w-4 text-orange-500" />
              <span>{uni}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. BENTO GRID: WHY FUTURE MAP? (Video 1 Bento Style) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="reveal-on-scroll mx-auto max-w-2xl text-center space-y-4 mb-14">
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-400">
            {t.whyBadge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            {t.whyTitle}
          </h2>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base leading-relaxed">
            {t.whySubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Target,
              title: t.whyCard1Title,
              desc: t.whyCard1Desc,
              action: () => setActivePage('career-test'),
            },
            {
              icon: BookOpen,
              title: t.whyCard2Title,
              desc: t.whyCard2Desc,
              action: () => setActivePage('academy'),
            },
            {
              icon: Globe2,
              title: t.whyCard3Title,
              desc: t.whyCard3Desc,
              action: () => setActivePage('universities'),
            },
          ].map((card, i) => {
            const Icon = card.icon;
            return (
              <TiltCard
                key={i}
                onClick={card.action}
                className="reveal-on-scroll glow-card rounded-2xl p-7 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-500">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{card.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400">
                  <span>{t.uniExploreBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </TiltCard>
            );
          })}
        </div>
      </section>

      {/* 3. PLATFORM CAPABILITIES (Video 1 Split Lighting Cards) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 space-y-20">
        <div className="reveal-on-scroll text-center space-y-3">
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-400">
            {t.capBadge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold">{t.capTitle}</h2>
        </div>

        {/* Split 1 */}
        <div className="reveal-on-scroll grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">{t.capFeature1Title}</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">{t.capFeature1Desc}</p>
            <ul className="space-y-2.5 text-sm">
              {[
                'Career Test → Subject Priorities',
                'Explore Future-Proof Careers & Salaries',
                'IELTS Reading, Listening & SAT Math Drills',
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-2.5 text-[var(--text-secondary)]">
                  <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => setActivePage('explore-career')}
              className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-400 transition-colors cursor-pointer"
            >
              <span>{t.navExploreCareer}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <TiltCard className="glow-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-orange-500/25 blur-3xl pointer-events-none" />
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                  Aptitude Matrix
                </span>
                <span className="text-xs text-emerald-400 font-semibold">96% Match</span>
              </div>
              {[
                { name: 'Analytical & Math', pct: 92 },
                { name: 'Tech & Problem Solving', pct: 88 },
                { name: 'Global Communication', pct: 84 },
              ].map((bar, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span>{bar.name}</span>
                    <span className="text-orange-400">{bar.pct}%</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-orange-500/15 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </TiltCard>
        </div>

        {/* Split 2 */}
        <div className="reveal-on-scroll grid lg:grid-cols-2 gap-10 items-center">
          <TiltCard className="order-2 lg:order-1 glow-card rounded-3xl p-6 sm:p-8 relative overflow-hidden">
            <div className="absolute -left-12 -bottom-12 h-48 w-48 rounded-full bg-amber-500/25 blur-3xl pointer-events-none" />
            <div className="relative z-10 space-y-4">
              <div
                className="flex items-center justify-between border-b pb-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-orange-400" />
                  <span className="font-display font-bold">Dream University Dashboard</span>
                </div>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 font-semibold">
                  88% Ready
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[var(--text-muted)]">Target IELTS</div>
                  <div className="text-lg font-bold text-amber-400">7.5 Band</div>
                </div>
                <div className="rounded-xl border p-3" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div className="text-[var(--text-muted)]">Target SAT</div>
                  <div className="text-lg font-bold text-orange-400">1510 / 1600</div>
                </div>
              </div>
              <div
                className="rounded-xl border p-3 text-xs flex items-center justify-between"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span>Dream: University of Oxford</span>
                <span className="text-emerald-400 font-semibold">On Track</span>
              </div>
            </div>
          </TiltCard>

          <div className="order-1 lg:order-2 space-y-5">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Award className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold">{t.capFeature2Title}</h3>
            <p className="text-[var(--text-secondary)] leading-relaxed">{t.capFeature2Desc}</p>
            <button
              onClick={() => setActivePage('future-plan')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              <span>Open Dream Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. UNIVERSITY CARD OPENING SHOWCASE (Video 2 Style) */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="reveal-on-scroll flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-400">
              {t.uniBadge}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">{t.uniTitle}</h2>
            <p className="text-sm text-[var(--text-secondary)]">{t.uniSubtitle}</p>
          </div>
          <button
            onClick={() => setActivePage('universities')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-orange-400 hover:text-orange-300 cursor-pointer"
          >
            <span>{t.uniViewAll}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="reveal-on-scroll">
          <UniversityCardOpening
            universities={universitiesData}
            lang={lang}
            savedIds={savedUniIds}
            onToggleSave={onToggleSaveUni}
            onSelectUniversity={() => setActivePage('universities')}
          />
        </div>
      </section>

      {/* 5. ABOUT US — CEO AMIRJON ABDUSHUKUROV */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="reveal-on-scroll glow-card rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="relative h-36 w-36 rounded-3xl bg-gradient-to-br from-orange-500 via-amber-500 to-orange-700 p-1 shadow-2xl shadow-orange-500/30 mb-5">
                <div className="flex h-full w-full items-center justify-center rounded-[20px] bg-zinc-950 font-display text-4xl font-extrabold text-white">
                  AA
                </div>
              </div>
              <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-400 mb-2">
                {t.aboutCeoRole}
              </span>
              <h3 className="font-display text-2xl font-bold">{t.aboutCeoName}</h3>
              <p className="text-xs font-medium text-amber-400 mt-1">{t.aboutCeoSchool}</p>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-orange-400">
                {t.aboutBadge}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug">
                {t.aboutTitle}
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                {t.aboutCeoBio}
              </p>
              <div
                className="rounded-2xl border p-4 sm:p-5"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor:
                    theme === 'dark' ? 'rgba(9, 9, 11, 0.55)' : 'rgba(249, 250, 251, 0.85)',
                }}
              >
                <div className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
                  {t.aboutMissionTitle}
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{t.aboutMissionDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer
        className="relative z-10 border-t mt-12"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white">
                  <Compass className="h-4 w-4" />
                </div>
                <span className="font-display text-lg font-bold">
                  FUTURE<span className="text-orange-500">MAP</span>
                </span>
              </div>
              <p className="max-w-sm text-sm text-[var(--text-secondary)]">{t.footerDesc}</p>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm mb-3">{t.footerPlatform}</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <button onClick={() => setActivePage('career-test')} className="hover:text-orange-400 cursor-pointer">
                    {t.navCareerTest}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('explore-career')} className="hover:text-orange-400 cursor-pointer">
                    {t.navExploreCareer}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('academy')} className="hover:text-orange-400 cursor-pointer">
                    {t.navAcademy}
                  </button>
                </li>
                <li>
                  <button onClick={() => setActivePage('universities')} className="hover:text-orange-400 cursor-pointer">
                    {t.navUniversities}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm mb-3">{t.footerLegal}</h4>
              <ul className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li>
                  <button onClick={() => setLegalModal('privacy')} className="hover:text-orange-400 cursor-pointer">
                    {t.footerPrivacy}
                  </button>
                </li>
                <li>
                  <button onClick={() => setLegalModal('terms')} className="hover:text-orange-400 cursor-pointer">
                    {t.footerTerms}
                  </button>
                </li>
                <li>
                  <a href="mailto:hello@futuremap.uz" className="hover:text-orange-400">
                    {t.footerContact}: hello@futuremap.uz
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-10 pt-6 border-t flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span>{t.footerRights}</span>
            <span>Samarkand • Oxford International School Initiative</span>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div
            className="w-full max-w-lg rounded-2xl border p-6 shadow-2xl"
            style={{
              backgroundColor: theme === 'dark' ? '#0c0c10' : '#ffffff',
              borderColor: 'var(--border-bright)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold">
                {legalModal === 'privacy' ? t.footerPrivacy : t.footerTerms}
              </h3>
              <button
                onClick={() => setLegalModal(null)}
                className="rounded-lg p-1 hover:bg-orange-500/10 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {legalModal === 'privacy'
                ? 'Future Map stores your career test results, dream university, saved universities, and personal roadmap locally in your browser so your data remains private and under your control.'
                : 'Future Map provides educational guidance, career exploration, IELTS/SAT practice drills, and university admission estimates for students.'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
