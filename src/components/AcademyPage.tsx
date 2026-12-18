import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Award,
  Calculator,
  Headphones,
  FileText,
  Maximize2,
  ShieldAlert,
  RotateCcw,
  PenTool,
  Mic,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Difficulty, Lang } from '../types';
import { translations } from '../data/translations';
import { academyQuestions } from '../data/academy';
import { ExamMode, IeltsMockExam, IeltsScope } from './IeltsMockExam';

interface AcademyPageProps {
  lang: Lang;
  completedIds: string[];
  onCompleteQuestion: (id: string, exam: 'ielts' | 'sat', isCorrect: boolean) => void;
  onSaveIeltsBand?: (band: number) => void;
  onSaveSatScore?: (score: number) => void;
}

type ExamFamily = 'ielts' | 'sat';
type SatScope = 'full' | 'math' | 'writing';
type SatStatus = 'idle' | 'active' | 'terminated' | 'finished';

export const AcademyPage: React.FC<AcademyPageProps> = ({
  lang,
  completedIds,
  onCompleteQuestion,
  onSaveIeltsBand,
  onSaveSatScore,
}) => {
  const t = translations[lang];

  const [examFamily, setExamFamily] = useState<ExamFamily>('ielts');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [mode, setMode] = useState<ExamMode>('practice');
  const [ieltsScope, setIeltsScope] = useState<IeltsScope>('full');
  const [satScope, setSatScope] = useState<SatScope>('full');

  // SAT Runner state
  const [satStatus, setSatStatus] = useState<SatStatus>('idle');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const satContainerRef = useRef<HTMLDivElement>(null);

  // Filter SAT questions by scope & difficulty (fallback to all difficulties if full mock)
  const satQuestions = academyQuestions.filter((q) => {
    if (q.exam !== 'sat') return false;
    const scopeMatch = satScope === 'full' ? true : q.skill === satScope;
    const diffMatch = satScope === 'full' ? true : q.difficulty === difficulty;
    return scopeMatch && diffMatch;
  });

  const activeSatList = satQuestions.length > 0 ? satQuestions : academyQuestions.filter((q) => q.exam === 'sat');
  const currentSat = activeSatList[qIndex % activeSatList.length];

  // Full-Screen Exam Lockdown for SAT Exam Mode
  useEffect(() => {
    if (examFamily !== 'sat' || satStatus !== 'active' || mode !== 'exam') return;

    const handleFs = () => {
      if (!document.fullscreenElement) setSatStatus('terminated');
    };
    const handleVis = () => {
      if (document.hidden) {
        setSatStatus('terminated');
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      }
    };

    document.addEventListener('fullscreenchange', handleFs);
    document.addEventListener('visibilitychange', handleVis);
    return () => {
      document.removeEventListener('fullscreenchange', handleFs);
      document.removeEventListener('visibilitychange', handleVis);
    };
  }, [examFamily, satStatus, mode]);

  const startSatSession = async () => {
    setQIndex(0);
    setSelectedOpt(null);
    setChecked(false);
    setSessionCorrect(0);
    setSessionAnswered(0);

    if (mode === 'exam') {
      try {
        if (satContainerRef.current?.requestFullscreen) {
          await satContainerRef.current.requestFullscreen();
        }
      } catch {
        // Ignore if blocked
      }
    }
    setSatStatus('active');
  };

  const finishSatSession = (correctCount: number, totalCount: number) => {
    const ratio = totalCount > 0 ? correctCount / totalCount : 0;
    const estimatedSat = Math.round((400 + ratio * 1200) / 10) * 10;
    onSaveSatScore?.(estimatedSat);
    setSatStatus('finished');
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };

  const handleCheckSat = () => {
    if (selectedOpt === null) return;
    setChecked(true);
    const isCorrect = selectedOpt === currentSat.correctIndex;
    setSessionAnswered((p) => p + 1);
    if (isCorrect) setSessionCorrect((p) => p + 1);
    onCompleteQuestion(currentSat.id, 'sat', isCorrect);
  };

  const handleNextSat = () => {
    if (qIndex + 1 >= activeSatList.length) {
      finishSatSession(sessionCorrect, activeSatList.length);
    } else {
      setQIndex((p) => p + 1);
      setSelectedOpt(null);
      setChecked(false);
    }
  };

  const ieltsScopes: { id: IeltsScope; label: string; icon: React.ElementType }[] = [
    { id: 'full', label: 'Full 4-Part Mock', icon: Layers },
    { id: 'listening', label: 'Listening', icon: Headphones },
    { id: 'reading', label: 'Reading', icon: BookOpen },
    { id: 'writing', label: 'Writing', icon: PenTool },
    { id: 'speaking', label: 'Speaking', icon: Mic },
  ];

  const satScopes: { id: SatScope; label: string; icon: React.ElementType }[] = [
    { id: 'full', label: 'Full Digital SAT', icon: Layers },
    { id: 'math', label: 'SAT Math', icon: Calculator },
    { id: 'writing', label: 'SAT Reading & Writing', icon: FileText },
  ];

  const difficulties: { id: Difficulty; label: Record<Lang, string> }[] = [
    { id: 'easy', label: { uz: 'Oson', ru: 'Лёгкий', en: 'Easy' } },
    { id: 'medium', label: { uz: 'O‘rtacha', ru: 'Средний', en: 'Medium' } },
    { id: 'hard', label: { uz: 'Qiyin', ru: 'Сложный', en: 'Hard' } },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-xs font-semibold text-orange-400">
          <Award className="h-3.5 w-3.5" />
          <span>{t.academyBadge}</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">{t.academyTitle}</h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t.academySubtitle}
        </p>
      </div>

      {/* Control Bar: Exam Family + Difficulty + Mode */}
      <div
        className="glow-card rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row items-center justify-between gap-4"
      >
        {/* 1. IELTS vs SAT */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setExamFamily('ielts')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              examFamily === 'ielts'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25'
                : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            IELTS Academic
          </button>
          <button
            onClick={() => {
              setExamFamily('sat');
              setSatStatus('idle');
            }}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              examFamily === 'sat'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25'
                : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
            }`}
          >
            Digital SAT
          </button>
        </div>

        {/* 2. Difficulty: Easy / Medium / Hard */}
        <div className="flex items-center gap-1.5 rounded-xl border p-1" style={{ borderColor: 'var(--border-subtle)' }}>
          {difficulties.map((d) => (
            <button
              key={d.id}
              onClick={() => {
                setDifficulty(d.id);
                setSatStatus('idle');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                difficulty === d.id
                  ? 'bg-orange-500 text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {d.label[lang]}
            </button>
          ))}
        </div>

        {/* 3. Mode: Practice (Oddiy) vs Exam (Full-Screen) */}
        <div className="flex items-center gap-1.5 rounded-xl border p-1" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            onClick={() => setMode('practice')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'practice'
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {lang === 'uz' ? 'Oddiy (Practice)' : lang === 'ru' ? 'Обычный' : 'Practice'}
            </span>
          </button>
          <button
            onClick={() => setMode('exam')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
              mode === 'exam'
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {lang === 'uz' ? 'Imtihon (Full-Screen)' : lang === 'ru' ? 'Экзамен' : 'Exam Mode'}
            </span>
          </button>
        </div>
      </div>

      {/* Scope / Part Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {examFamily === 'ielts'
          ? ieltsScopes.map((sc) => {
              const Icon = sc.icon;
              const active = ieltsScope === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => setIeltsScope(sc.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-orange-500/40'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{sc.label}</span>
                </button>
              );
            })
          : satScopes.map((sc) => {
              const Icon = sc.icon;
              const active = satScope === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => {
                    setSatScope(sc.id);
                    setSatStatus('idle');
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white shadow-md shadow-orange-500/25'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-orange-500/40'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{sc.label}</span>
                </button>
              );
            })}
      </div>

      {/* IELTS VIEW */}
      {examFamily === 'ielts' && (
        <IeltsMockExam
          key={`${ieltsScope}-${difficulty}-${mode}`}
          lang={lang}
          difficulty={difficulty}
          scope={ieltsScope}
          mode={mode}
          onSaveBandScore={(band) => onSaveIeltsBand?.(band)}
        />
      )}

      {/* SAT VIEW */}
      {examFamily === 'sat' && (
        <div
          ref={satContainerRef}
          className={
            satStatus === 'active' && mode === 'exam'
              ? 'min-h-screen bg-[var(--bg-primary)] p-6 flex flex-col justify-center overflow-y-auto'
              : ''
          }
        >
          {satStatus === 'idle' && (
            <div className="glow-card rounded-3xl p-8 text-center space-y-5 max-w-2xl mx-auto">
              <span className="inline-block rounded-full bg-orange-500/15 border border-orange-500/30 px-3 py-1 text-xs font-bold text-orange-400">
                Digital SAT • {satScope.toUpperCase()} • {difficulty.toUpperCase()} •{' '}
                {mode === 'exam' ? 'EXAM LOCKDOWN' : 'PRACTICE MODE'}
              </span>
              <h2 className="font-display text-2xl font-bold">
                {satScope === 'full'
                  ? 'Full Digital SAT Simulation (R&W + Math)'
                  : `SAT ${satScope === 'math' ? 'Math' : 'Reading & Writing'} Practice`}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                {activeSatList.length} questions ready •{' '}
                {mode === 'exam'
                  ? 'Full-Screen Lockdown enabled (exiting ends the test)'
                  : 'Practice mode with instant explanations'}
              </p>
              <button
                onClick={startSatSession}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-orange-500/30 cursor-pointer"
              >
                <Maximize2 className="h-4 w-4" />
                <span>
                  {mode === 'exam' ? 'Start Full-Screen SAT' : 'Start SAT Practice'}
                </span>
              </button>
            </div>
          )}

          {(satStatus === 'terminated' || satStatus === 'finished') && (
            <div className="glow-card rounded-3xl p-8 text-center space-y-5 max-w-2xl mx-auto">
              <div
                className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border ${
                  satStatus === 'terminated'
                    ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                    : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                }`}
              >
                {satStatus === 'terminated' ? (
                  <ShieldAlert className="h-7 w-7" />
                ) : (
                  <Award className="h-7 w-7" />
                )}
              </div>
              <h2 className="font-display text-2xl font-bold">
                {satStatus === 'terminated'
                  ? 'SAT Exam Terminated (Full-Screen Exited)'
                  : 'Digital SAT Completed!'}
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                Correct: <strong className="text-orange-400">{sessionCorrect} / {sessionAnswered}</strong>{' '}
                • Estimated SAT Score:{' '}
                <strong className="text-amber-400">
                  {Math.round((400 + (sessionAnswered > 0 ? sessionCorrect / sessionAnswered : 0) * 1200) / 10) * 10} / 1600
                </strong>
              </p>
              <button
                onClick={startSatSession}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.testRetake}</span>
              </button>
            </div>
          )}

          {satStatus === 'active' && (
            <div className="glow-card rounded-3xl p-6 sm:p-8 space-y-6 max-w-3xl mx-auto w-full">
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  {currentSat.section[lang]} • Q{qIndex + 1}/{activeSatList.length}
                </span>
                <span className="text-xs text-[var(--text-muted)]">
                  Completed: {completedIds.length}
                </span>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-bold">
                {currentSat.prompt[lang]}
              </h2>

              <div className="grid gap-3">
                {currentSat.options.map((opt, idx) => {
                  let cls = 'border-[var(--border-subtle)]';
                  if (checked) {
                    if (idx === currentSat.correctIndex)
                      cls = 'border-emerald-500 bg-emerald-500/15 text-emerald-400';
                    else if (idx === selectedOpt)
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-400';
                  } else if (selectedOpt === idx) {
                    cls = 'border-orange-500 bg-orange-500/15';
                  }
                  return (
                    <button
                      key={idx}
                      disabled={checked}
                      onClick={() => setSelectedOpt(idx)}
                      className={`rounded-xl border p-4 text-left text-sm font-medium transition-all cursor-pointer ${cls}`}
                    >
                      <span className="font-bold mr-2 text-orange-400">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {checked && (
                <div
                  className={`rounded-2xl border p-4 space-y-1.5 ${
                    selectedOpt === currentSat.correctIndex
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-rose-500/40 bg-rose-500/10'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-sm">
                    {selectedOpt === currentSat.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                        <span className="text-emerald-400">{t.academyCorrect}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-rose-400" />
                        <span className="text-rose-400">{t.academyIncorrect}</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    {currentSat.explanation[lang]}
                  </p>
                </div>
              )}

              <div className="flex justify-end gap-3 pt-2">
                {!checked ? (
                  <button
                    disabled={selectedOpt === null}
                    onClick={handleCheckSat}
                    className="rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-40 cursor-pointer"
                  >
                    {t.academyCheckAnswer}
                  </button>
                ) : (
                  <button
                    onClick={handleNextSat}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
                  >
                    <span>{t.academyNext}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
