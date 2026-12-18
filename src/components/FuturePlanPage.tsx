import React, { useState } from 'react';
import {
  User,
  Target,
  GraduationCap,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  BookOpen,
  LogIn,
  Sparkles,
  TrendingUp,
  ArrowRight,
  Award,
} from 'lucide-react';
import { Lang, PageId, UserProfile } from '../types';
import { translations } from '../data/translations';
import { careersData } from '../data/careers';
import { universitiesData } from '../data/universities';

interface FuturePlanPageProps {
  lang: Lang;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onUpdateUser: (updated: UserProfile) => void;
  onNavigate: (p: PageId) => void;
}

export const FuturePlanPage: React.FC<FuturePlanPageProps> = ({
  lang,
  user,
  onOpenAuth,
  onUpdateUser,
  onNavigate,
}) => {
  const t = translations[lang];
  const [newTaskTitle, setNewTaskTitle] = useState('');

  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center space-y-6">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-400">
          <User className="h-8 w-8" />
        </div>
        <h1 className="font-display text-3xl font-bold">{t.planGuestTitle}</h1>
        <p className="text-[var(--text-secondary)]">{t.planGuestDesc}</p>
        <button
          onClick={onOpenAuth}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 cursor-pointer"
        >
          <LogIn className="h-4 w-4" />
          <span>{t.signUp}</span>
        </button>
      </div>
    );
  }

  const dreamUni =
    universitiesData.find((u) => u.id === user.dreamUniversityId) || universitiesData[0];
  const targetCareer = careersData.find((c) => c.id === user.targetCareerId);
  const savedUnis = universitiesData.filter((u) => user.savedUniversityIds.includes(u.id));

  // Calculate Goal Readiness % toward Dream University
  const ieltsRatio = Math.min(1, user.ieltsScore / dreamUni.ieltsNumeric);
  const satRatio = Math.min(1, user.satScore / dreamUni.satNumeric);
  const roadmapRatio =
    user.roadmap.length > 0
      ? user.roadmap.filter((r) => r.done).length / user.roadmap.length
      : 0;
  const overallReadiness = Math.round((ieltsRatio * 0.35 + satRatio * 0.4 + roadmapRatio * 0.25) * 100);

  const ieltsGap = Math.max(0, +(dreamUni.ieltsNumeric - user.ieltsScore).toFixed(1));
  const satGap = Math.max(0, dreamUni.satNumeric - user.satScore);

  const toggleTask = (taskId: string) => {
    onUpdateUser({
      ...user,
      roadmap: user.roadmap.map((item) =>
        item.id === taskId ? { ...item, done: !item.done } : item
      ),
    });
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onUpdateUser({
      ...user,
      roadmap: [
        ...user.roadmap,
        {
          id: `custom-${Date.now()}`,
          title: { uz: newTaskTitle, ru: newTaskTitle, en: newTaskTitle },
          category: 'Goal',
          done: false,
        },
      ],
    });
    setNewTaskTitle('');
  };

  const removeUni = (uniId: string) => {
    onUpdateUser({
      ...user,
      savedUniversityIds: user.savedUniversityIds.filter((id) => id !== uniId),
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      {/* Top Header + Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-400 mb-2">
            Dream University Dashboard
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{t.planTitle}</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {user.name} • {user.school} ({user.grade})
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => onNavigate('career-test')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold hover:border-orange-500/50 cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Sparkles className="h-3.5 w-3.5 text-orange-400" />
            <span>{t.navCareerTest}</span>
          </button>
          <button
            onClick={() => onNavigate('explore-career')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-semibold hover:border-orange-500/50 cursor-pointer"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Target className="h-3.5 w-3.5 text-orange-400" />
            <span>{t.navExploreCareer}</span>
          </button>
        </div>
      </div>

      {/* DREAM UNIVERSITY HERO DASHBOARD CARD */}
      <div className="relative overflow-hidden rounded-3xl border border-orange-500/30 bg-zinc-950 text-white shadow-2xl">
        <img
          src={dreamUni.image}
          alt={dreamUni.name}
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-zinc-950/60" />

        <div className="relative z-10 p-6 sm:p-8 lg:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 border border-orange-500/40 px-3 py-1 text-xs font-bold text-orange-400">
                <Award className="h-3.5 w-3.5" />
                <span>MY DREAM UNIVERSITY</span>
              </span>

              <select
                value={dreamUni.id}
                onChange={(e) =>
                  onUpdateUser({ ...user, dreamUniversityId: e.target.value })
                }
                className="rounded-lg border border-white/20 bg-zinc-900/90 px-3 py-1 text-xs font-semibold text-white outline-none focus:border-orange-500 cursor-pointer"
              >
                {universitiesData.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-extrabold">
              {dreamUni.name}
            </h2>
            <p className="text-sm text-zinc-300 max-w-xl">{dreamUni.fullDesc[lang]}</p>

            {/* Gap Analysis */}
            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-[11px] text-zinc-400">IELTS Target: {dreamUni.ieltsMin}</div>
                <div className="text-sm font-bold mt-0.5">
                  {ieltsGap === 0 ? (
                    <span className="text-emerald-400">Target Reached!</span>
                  ) : (
                    <span className="text-orange-400">+{ieltsGap} Band needed</span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-[11px] text-zinc-400">SAT Target: {dreamUni.satNumeric}+</div>
                <div className="text-sm font-bold mt-0.5">
                  {satGap === 0 ? (
                    <span className="text-emerald-400">Target Reached!</span>
                  ) : (
                    <span className="text-orange-400">+{satGap} pts needed</span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="text-[11px] text-zinc-400">Acceptance Rate</div>
                <div className="text-sm font-bold text-white mt-0.5">{dreamUni.acceptanceRate}</div>
              </div>
            </div>
          </div>

          {/* Right: Readiness Meter & Sliders */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/80 p-5 sm:p-6 space-y-5 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Admission Readiness
                </div>
                <div className="font-display text-3xl font-extrabold text-orange-400">
                  {overallReadiness}%
                </div>
              </div>
              <TrendingUp className="h-7 w-7 text-orange-400" />
            </div>

            <div className="h-2.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-500"
                style={{ width: `${overallReadiness}%` }}
              />
            </div>

            {/* Interactive Current Score Sliders */}
            <div className="space-y-3 pt-1">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-300">Your IELTS Score</span>
                  <span className="text-orange-400">{user.ieltsScore.toFixed(1)} / 9.0</span>
                </div>
                <input
                  type="range"
                  min="4.5"
                  max="9.0"
                  step="0.5"
                  value={user.ieltsScore}
                  onChange={(e) =>
                    onUpdateUser({ ...user, ieltsScore: parseFloat(e.target.value) })
                  }
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-zinc-300">Your SAT Score</span>
                  <span className="text-amber-400">{user.satScore} / 1600</span>
                </div>
                <input
                  type="range"
                  min="900"
                  max="1600"
                  step="10"
                  value={user.satScore}
                  onChange={(e) =>
                    onUpdateUser({ ...user, satScore: parseInt(e.target.value, 10) })
                  }
                  className="w-full accent-amber-500 cursor-pointer"
                />
              </div>
            </div>

            <button
              onClick={() => onNavigate('academy')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-2.5 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
            >
              <span>Boost Score in IELTS &amp; SAT Academy</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid: Target Career + Saved Universities + Roadmap */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-6">
          {/* Target Career */}
          <div className="glow-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-orange-400">
                <Target className="h-4 w-4" />
                <span>{t.planTargetCareer}</span>
              </div>
              <button
                onClick={() => onNavigate('explore-career')}
                className="text-xs text-[var(--text-muted)] hover:text-orange-400 cursor-pointer"
              >
                Change
              </button>
            </div>
            {targetCareer ? (
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold">{targetCareer.title[lang]}</h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {targetCareer.shortDesc[lang]}
                </p>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-400 pt-1">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{t.careerSubjects}:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {targetCareer.subjects.map((sub, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-0.5 rounded bg-orange-500/15 text-orange-400"
                    >
                      {sub[lang]}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                Take the Career Test or select a career from Explore Career.
              </p>
            )}
          </div>

          {/* Saved Universities */}
          <div className="glow-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-amber-400">
              <GraduationCap className="h-4 w-4" />
              <span>
                {t.planSavedUnis} ({savedUnis.length})
              </span>
            </div>
            {savedUnis.length > 0 ? (
              <div className="space-y-2.5">
                {savedUnis.map((uni) => (
                  <div
                    key={uni.id}
                    className="flex items-center justify-between gap-3 rounded-xl border p-3"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="min-w-0">
                      <div className="font-semibold text-sm truncate">{uni.name}</div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        IELTS {uni.ieltsMin} • SAT {uni.satRange}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onUpdateUser({ ...user, dreamUniversityId: uni.id })}
                        className="text-[10px] font-bold px-2 py-1 rounded bg-orange-500/15 text-orange-400 hover:bg-orange-500 hover:text-white cursor-pointer"
                      >
                        Set Dream
                      </button>
                      <button
                        onClick={() => removeUni(uni.id)}
                        className="text-rose-400 hover:text-rose-300 p-1 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">No saved universities yet.</p>
            )}
          </div>
        </div>

        {/* Right: Roadmap Checklist */}
        <div className="lg:col-span-7 glow-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold">{t.planRoadmap}</h3>
            <span className="text-xs font-semibold text-emerald-400">
              {user.roadmap.filter((r) => r.done).length} / {user.roadmap.length}
            </span>
          </div>

          <form onSubmit={addTask} className="flex gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder={t.planAddTask}
              className="flex-1 rounded-xl border bg-transparent px-4 py-2 text-sm outline-none focus:border-orange-500"
              style={{ borderColor: 'var(--border-subtle)' }}
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-400 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>{t.planAddBtn}</span>
            </button>
          </form>

          <div className="space-y-2.5">
            {user.roadmap.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className="w-full flex items-center gap-3 rounded-xl border p-3.5 text-left transition-all hover:border-orange-500/40 cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {task.done ? (
                  <CheckSquare className="h-5 w-5 text-emerald-400 shrink-0" />
                ) : (
                  <Square className="h-5 w-5 text-orange-400 shrink-0" />
                )}
                <span
                  className={`text-sm flex-1 ${
                    task.done ? 'line-through text-[var(--text-muted)]' : ''
                  }`}
                >
                  {task.title[lang]}
                </span>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-orange-500/10 text-orange-400">
                  {task.category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
