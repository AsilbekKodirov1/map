import React, { useState } from 'react';
import { Sparkles, RotateCcw, CheckCircle2, ArrowRight, BookOpen } from 'lucide-react';
import { Career, Lang } from '../types';
import { translations } from '../data/translations';
import { careersData, testQuestions } from '../data/careers';

interface CareerTestPageProps {
  lang: Lang;
  onSaveResult: (category: Career['category'], topCareerId: string) => void;
  onGoToPlan: () => void;
}

export const CareerTestPage: React.FC<CareerTestPageProps> = ({
  lang,
  onSaveResult,
  onGoToPlan,
}) => {
  const t = translations[lang];
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<Career['category'], number>>({
    tech: 0,
    medicine: 0,
    business: 0,
    engineering: 0,
    design: 0,
  });
  const [finished, setFinished] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentQ = testQuestions[step];

  const handleSelectOption = (
    weights: Record<Career['category'], number>
  ) => {
    const nextScores = { ...scores };
    (Object.keys(weights) as Career['category'][]).forEach((k) => {
      nextScores[k] += weights[k];
    });
    setScores(nextScores);

    if (step + 1 < testQuestions.length) {
      setStep(step + 1);
    } else {
      setFinished(true);
    }
  };

  const getTopCategory = (): Career['category'] => {
    return (Object.keys(scores) as Career['category'][]).reduce((a, b) =>
      scores[a] >= scores[b] ? a : b
    );
  };

  const resetTest = () => {
    setStep(0);
    setScores({ tech: 0, medicine: 0, business: 0, engineering: 0, design: 0 });
    setFinished(false);
    setSaved(false);
  };

  const topCategory = getTopCategory();
  const matchingCareers = careersData.filter((c) => c.category === topCategory);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="text-center space-y-3 mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>{t.testBadge}</span>
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold">{t.testTitle}</h1>
        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto">
          {t.testSubtitle}
        </p>
      </div>

      {!finished ? (
        <div className="glow-card rounded-3xl p-6 sm:p-10 space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-[var(--text-muted)]">
              <span>
                {t.testQuestionOf} {step + 1} / {testQuestions.length}
              </span>
              <span>{Math.round(((step + 1) / testQuestions.length) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-blue-500/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-500"
                style={{ width: `${((step + 1) / testQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold">
            {currentQ.question[lang]}
          </h2>

          <div className="grid gap-3">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectOption(opt.weights)}
                className="flex items-center justify-between rounded-2xl border p-4 text-left text-sm sm:text-base font-medium transition-all hover:border-blue-500 hover:bg-blue-600/10 cursor-pointer group"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span>{opt.label[lang]}</span>
                <ArrowRight className="h-4 w-4 text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 ml-3" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="glow-card rounded-3xl p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'var(--border-subtle)' }}>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                {t.testRecommendedCategory}: {topCategory.toUpperCase()}
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {t.testCompleteTitle}
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  onSaveResult(topCategory, matchingCareers[0]?.id ?? 'ai-engineer');
                  setSaved(true);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-all cursor-pointer ${
                  saved
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-blue-600 to-cyan-500 hover:brightness-110'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{saved ? t.uniSavedBtn : t.testSaveToPlan}</span>
              </button>

              {saved && (
                <button
                  onClick={onGoToPlan}
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold cursor-pointer hover:border-blue-500"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span>{t.navMyPlan}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <button
                onClick={resetTest}
                className="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.testRetake}</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-display text-lg font-bold">{t.testRecommendedCareers}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {matchingCareers.map((career) => (
                <div
                  key={career.id}
                  className="rounded-2xl border p-5 space-y-3"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-lg font-bold">{career.title[lang]}</h4>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      {career.growth}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{career.shortDesc[lang]}</p>
                  <div className="pt-2 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-400">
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
                  <div className="text-xs text-[var(--text-muted)] pt-1">
                    IELTS: <strong className="text-[var(--text-primary)]">{career.ieltsTarget}</strong> • SAT:{' '}
                    <strong className="text-[var(--text-primary)]">{career.satTarget}</strong> •{' '}
                    {career.avgSalary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
