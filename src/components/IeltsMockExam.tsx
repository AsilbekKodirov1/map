import React, { useEffect, useRef, useState } from 'react';
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Clock,
  Maximize2,
  ShieldAlert,
  Flag,
  Highlighter,
  ChevronRight,
  Award,
  Square,
  Play,
  RotateCcw,
  Info,
} from 'lucide-react';
import { Difficulty, Lang } from '../types';
import {
  rawListeningToBand,
  rawReadingToBand,
  estimateWritingBand,
  estimateSpeakingBand,
  calculateOverallBand,
  countWords,
} from '../utils/ieltsScoring';

interface QuestionItem {
  id: string;
  question_order: number;
  text: string;
  answer: string;
  accepted_answers?: string[];
  options?: string[];
}

interface QuestionGroup {
  id: string;
  group_order: number;
  question_type: string;
  instructions: string;
  questions: QuestionItem[];
}

interface ListeningSection {
  id: string;
  section_number: number;
  title: string;
  question_groups: QuestionGroup[];
}

interface ReadingPassage {
  id: string;
  passage_number: number;
  title: string;
  content: string;
  question_groups: QuestionGroup[];
}

interface WritingTask {
  id: string;
  task_number: number;
  task_type: string;
  title: string;
  prompt: string;
  min_words: number;
}

export type IeltsScope = 'full' | 'listening' | 'reading' | 'writing' | 'speaking';
export type ExamMode = 'practice' | 'exam';

interface IeltsMockExamProps {
  lang: Lang;
  difficulty: Difficulty;
  scope: IeltsScope;
  mode: ExamMode;
  onSaveBandScore: (overallBand: number) => void;
}

type ExamModule = 'listening' | 'reading' | 'writing' | 'speaking';
type ExamState = 'intro' | 'active' | 'terminated' | 'completed';

const MODULE_SECONDS: Record<ExamModule, number> = {
  listening: 30 * 60,
  reading: 60 * 60,
  writing: 60 * 60,
  speaking: 14 * 60,
};

const SPEAKING_PROMPTS = [
  {
    part: 1,
    title: 'Part 1: Introduction & Interview (4–5 mins)',
    questions: [
      'Can you tell me about your hometown or the city where you currently study?',
      'What subjects do you enjoy studying most, and why?',
      'Do you prefer studying alone in a quiet room or with friends in a library?',
    ],
  },
  {
    part: 2,
    title: 'Part 2: Individual Long Turn (1 min prep • 1–2 mins speaking)',
    cueCard:
      'Describe a future career or academic goal you are working toward.\nYou should say:\n• What the goal or career is\n• Why you chose this path\n• What skills or exams (such as IELTS/SAT) you need for it\n• And explain how achieving it will impact your future.',
    questions: [],
  },
  {
    part: 3,
    title: 'Part 3: Two-way Discussion (4–5 mins)',
    questions: [
      'How has artificial intelligence changed the way young people prepare for careers?',
      'Should universities value practical projects as much as standardized test scores?',
    ],
  },
];

export const IeltsMockExam: React.FC<IeltsMockExamProps> = ({
  lang,
  difficulty,
  scope,
  mode,
  onSaveBandScore,
}) => {
  const [loading, setLoading] = useState(true);
  const [listeningSections, setListeningSections] = useState<ListeningSection[]>([]);
  const [readingPassages, setReadingPassages] = useState<ReadingPassage[]>([]);
  const [writingTasks, setWritingTasks] = useState<WritingTask[]>([]);

  const [examState, setExamState] = useState<ExamState>('intro');
  const [activeModule, setActiveModule] = useState<ExamModule>('listening');
  const [timeLeft, setTimeLeft] = useState<number>(MODULE_SECONDS.listening);

  // Listening state
  const [lSectionIdx, setLSectionIdx] = useState(0);
  const [lAnswers, setLAnswers] = useState<Record<number, string>>({});
  const [lFlagged, setLFlagged] = useState<number[]>([]);
  const [audioStarted, setAudioStarted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Reading state
  const [rPassageIdx, setRPassageIdx] = useState(0);
  const [rAnswers, setRAnswers] = useState<Record<number, string>>({});
  const [rFlagged, setRFlagged] = useState<number[]>([]);
  const [highlights, setHighlights] = useState<Record<number, string[]>>({});

  // Writing state
  const [wTaskIdx, setWTaskIdx] = useState(0);
  const [wText1, setWText1] = useState('');
  const [wText2, setWText2] = useState('');

  // Speaking state
  const [sPartIdx, setSPartIdx] = useState(0);
  const [prepSeconds, setPrepSeconds] = useState<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrls, setRecordedUrls] = useState<Record<number, string>>({});
  const [totalSpeakSeconds, setTotalSpeakSeconds] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const examRootRef = useRef<HTMLDivElement>(null);

  // Load CC BY 4.0 JSON datasets from /ielts-mock/ based on difficulty
  useEffect(() => {
    setLoading(true);
    const readingFile =
      difficulty === 'easy'
        ? '/ielts-mock/reading/reading-easy.json'
        : difficulty === 'hard'
        ? '/ielts-mock/reading/reading-hard.json'
        : '/ielts-mock/reading/reading.json';

    Promise.all([
      fetch('/ielts-mock/listening/manifest.json').then((r) => r.json()),
      fetch(readingFile).then((r) => r.json()),
      fetch('/ielts-mock/writing/writing.json').then((r) => r.json()),
    ])
      .then(([lData, rData, wData]) => {
        setListeningSections(lData.sections || []);
        setReadingPassages(rData.passages || []);
        setWritingTasks(wData.tasks || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [difficulty]);

  // Countdown timer
  useEffect(() => {
    if (examState !== 'active') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextModule();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examState, activeModule]);

  // Speaking Part 2 prep timer + recording seconds tracker
  useEffect(() => {
    if (prepSeconds === null || prepSeconds <= 0) return;
    const t = setTimeout(() => setPrepSeconds(prepSeconds - 1), 1000);
    return () => clearTimeout(t);
  }, [prepSeconds]);

  useEffect(() => {
    if (!isRecording) return;
    const t = setInterval(() => setTotalSpeakSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [isRecording]);

  // Full-Screen Exam Lockdown Listener (only enforced in Exam Mode)
  useEffect(() => {
    if (examState !== 'active' || mode !== 'exam') return;

    const onFsChange = () => {
      if (!document.fullscreenElement) {
        stopAllMedia();
        setExamState('terminated');
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        stopAllMedia();
        setExamState('terminated');
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };

    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [examState]);

  const stopAllMedia = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const startMockExam = async () => {
    setLAnswers({});
    setRAnswers({});
    setLFlagged([]);
    setRFlagged([]);
    setWText1('');
    setWText2('');
    setRecordedUrls({});
    setTotalSpeakSeconds(0);
    setLSectionIdx(0);
    setRPassageIdx(0);
    setWTaskIdx(0);
    setSPartIdx(0);
    const firstModule: ExamModule = scope === 'full' ? 'listening' : scope;
    setActiveModule(firstModule);
    setTimeLeft(MODULE_SECONDS[firstModule]);
    setAudioStarted(false);

    if (mode === 'exam') {
      try {
        if (examRootRef.current?.requestFullscreen) {
          await examRootRef.current.requestFullscreen();
        }
      } catch {
        // Ignore if sandboxed iframe blocks fullscreen
      }
    }
    setExamState('active');
  };

  const handleNextModule = () => {
    stopAllMedia();
    if (scope !== 'full') {
      finishFullExam();
      return;
    }
    if (activeModule === 'listening') {
      setActiveModule('reading');
      setTimeLeft(MODULE_SECONDS.reading);
    } else if (activeModule === 'reading') {
      setActiveModule('writing');
      setTimeLeft(MODULE_SECONDS.writing);
    } else if (activeModule === 'writing') {
      setActiveModule('speaking');
      setTimeLeft(MODULE_SECONDS.speaking);
    } else {
      finishFullExam();
    }
  };

  const computeScores = () => {
    let lCorrect = 0;
    listeningSections.forEach((sec) =>
      sec.question_groups.forEach((g) =>
        g.questions.forEach((q) => {
          const userAns = (lAnswers[q.question_order] || '').trim().toLowerCase();
          const accepted = (q.accepted_answers || [q.answer]).map((a) => a.trim().toLowerCase());
          if (userAns && accepted.includes(userAns)) lCorrect++;
        })
      )
    );

    let rCorrect = 0;
    readingPassages.forEach((pas) =>
      pas.question_groups.forEach((g) =>
        g.questions.forEach((q) => {
          const userAns = (rAnswers[q.question_order] || '').trim().toLowerCase();
          const accepted = (q.accepted_answers || [q.answer]).map((a) => a.trim().toLowerCase());
          if (userAns && accepted.includes(userAns)) rCorrect++;
        })
      )
    );

    const lBand = rawListeningToBand(lCorrect);
    const rBand = rawReadingToBand(rCorrect);
    const wBand = estimateWritingBand(countWords(wText1), countWords(wText2));
    const sBand = estimateSpeakingBand(Object.keys(recordedUrls).length, totalSpeakSeconds);
    const overall = calculateOverallBand(lBand, rBand, wBand, sBand);

    return { lCorrect, rCorrect, lBand, rBand, wBand, sBand, overall };
  };

  const finishFullExam = () => {
    stopAllMedia();
    const { overall } = computeScores();
    onSaveBandScore(overall);
    setExamState('completed');
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleHighlightSelection = () => {
    const sel = window.getSelection()?.toString().trim();
    if (!sel || sel.length < 3) return;
    setHighlights((prev) => {
      const curr = prev[rPassageIdx] || [];
      if (curr.includes(sel)) return prev;
      return { ...prev, [rPassageIdx]: [...curr, sel] };
    });
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedUrls((prev) => ({ ...prev, [sPartIdx]: url }));
        stream.getTracks().forEach((tr) => tr.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setIsRecording(true);
    } catch {
      alert('Microphone permission is required for IELTS Speaking.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  if (loading) {
    return (
      <div className="glow-card rounded-3xl p-10 text-center text-sm text-[var(--text-secondary)]">
        Loading IELTS Academic Full Mock Exam...
      </div>
    );
  }

  // Render helper for Listening & Reading question inputs
  const renderQuestionInput = (
    q: QuestionItem,
    qType: string,
    answers: Record<number, string>,
    setAnswers: React.Dispatch<React.SetStateAction<Record<number, string>>>
  ) => {
    const val = answers[q.question_order] || '';

    if (qType === 'true-false-not-given') {
      return (
        <div className="flex flex-wrap gap-2 mt-2">
          {['TRUE', 'FALSE', 'NOT GIVEN'].map((opt) => (
            <button
              key={opt}
              onClick={() => setAnswers((p) => ({ ...p, [q.question_order]: opt }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                val === opt
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      );
    }

    if (qType === 'yes-no-not-given') {
      return (
        <div className="flex flex-wrap gap-2 mt-2">
          {['YES', 'NO', 'NOT GIVEN'].map((opt) => (
            <button
              key={opt}
              onClick={() => setAnswers((p) => ({ ...p, [q.question_order]: opt }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                val === opt
                  ? 'bg-orange-500 text-white border-orange-500'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      );
    }

    if (q.options && q.options.length > 0) {
      return (
        <div className="grid gap-2 mt-2">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => setAnswers((p) => ({ ...p, [q.question_order]: opt }))}
              className={`px-3.5 py-2 rounded-lg text-left text-xs font-medium border cursor-pointer ${
                val === opt
                  ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      );
    }

    return (
      <input
        type="text"
        value={val}
        onChange={(e) => setAnswers((p) => ({ ...p, [q.question_order]: e.target.value }))}
        placeholder="Type your answer..."
        className="mt-2 w-full max-w-sm rounded-lg border bg-transparent px-3 py-1.5 text-sm outline-none focus:border-orange-500"
        style={{ borderColor: 'var(--border-subtle)' }}
      />
    );
  };

  const scores = examState === 'completed' || examState === 'terminated' ? computeScores() : null;

  return (
    <div
      ref={examRootRef}
      className={
        examState === 'active'
          ? 'min-h-screen bg-[var(--bg-primary)] p-4 sm:p-6 flex flex-col gap-4 overflow-y-auto'
          : 'space-y-6'
      }
    >
      {/* INTRO SCREEN */}
      {examState === 'intro' && (
        <div className="glow-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-orange-500/15 border border-orange-500/30 px-3 py-1 text-xs font-bold text-orange-400 mb-2">
                IELTS Academic • {scope.toUpperCase()} • {difficulty.toUpperCase()} •{' '}
                {mode === 'exam' ? 'EXAM LOCKDOWN' : 'PRACTICE MODE'}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                {scope === 'full'
                  ? 'Full 4-Part IELTS Academic Simulation'
                  : `IELTS ${scope.charAt(0).toUpperCase() + scope.slice(1)} Module`}
              </h2>
            </div>
            <button
              onClick={startMockExam}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-orange-500/30 hover:brightness-110 cursor-pointer"
            >
              <Maximize2 className="h-4 w-4" />
              <span>
                {mode === 'exam'
                  ? lang === 'uz'
                    ? 'Full-Screen Imtihonni Boshlash'
                    : lang === 'ru'
                    ? 'Начать экзамен (Full-Screen)'
                    : 'Start Full-Screen Exam'
                  : lang === 'uz'
                  ? 'Oddiy Mashqni Boshlash'
                  : lang === 'ru'
                  ? 'Начать тренировку'
                  : 'Start Practice'}
              </span>
            </button>
          </div>

          {/* 4 Official Modules Overview */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Headphones, title: '1. Listening', meta: '4 Sections • 40 Q • 30 min' },
              { icon: BookOpen, title: '2. Reading', meta: '3 Passages • 40 Q • 60 min' },
              { icon: PenTool, title: '3. Writing', meta: 'Task 1 (150w) + Task 2 (250w)' },
              { icon: Mic, title: '4. Speaking', meta: 'Parts 1, 2, 3 • Mic Recording' },
            ].map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border p-4 space-y-1.5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <Icon className="h-5 w-5 text-orange-400" />
                  <div className="font-display font-bold text-sm">{m.title}</div>
                  <div className="text-xs text-[var(--text-muted)]">{m.meta}</div>
                </div>
              );
            })}
          </div>

          {/* Honest Attribution & Exam Rules Notice */}
          <div
            className="rounded-2xl border p-4 flex items-start gap-3 text-xs text-[var(--text-secondary)]"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <Info className="h-4 w-4 text-orange-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p>
                <strong>Dataset Attribution (CC BY 4.0):</strong> Listening (40 Q, 4 MP3s),
                Reading (40 Q, 3 Passages), and Writing tasks are sourced from the open-source{' '}
                <em>LuchoBazz/ielts-ai-dataset</em> (AI-generated IELTS practice mock, not an
                official Cambridge past paper).
              </p>
              <p className="text-rose-400 font-medium">
                Exam Lockdown Rule: Exiting Full-Screen or switching browser tabs immediately
                terminates the exam.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE EXAM HEADER BAR */}
      {examState === 'active' && (
        <div
          className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border px-5 py-3 bg-[var(--bg-card)]"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-display font-bold text-sm uppercase tracking-wider text-orange-400">
              IELTS Academic • {activeModule.toUpperCase()} ({difficulty})
            </span>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                mode === 'exam'
                  ? 'bg-rose-500/15 text-rose-400'
                  : 'bg-emerald-500/15 text-emerald-400'
              }`}
            >
              {mode === 'exam' ? 'Full-Screen Locked' : 'Practice Mode'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 font-mono text-base font-bold text-amber-400">
              <Clock className="h-4 w-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>
            <button
              onClick={handleNextModule}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-xs font-bold text-white cursor-pointer"
            >
              <span>
                {scope !== 'full' || activeModule === 'speaking'
                  ? 'Finish & Score'
                  : 'Next Section'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* MODULE 1: LISTENING */}
      {examState === 'active' && activeModule === 'listening' && listeningSections.length > 0 && (
        <div className="space-y-5 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 bg-[var(--bg-card)]" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex flex-wrap gap-2">
              {listeningSections.map((sec, idx) => (
                <button
                  key={sec.id}
                  onClick={() => {
                    setLSectionIdx(idx);
                    setAudioStarted(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    lSectionIdx === idx
                      ? 'bg-orange-500 text-white'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Section {sec.section_number}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <audio
                ref={audioRef}
                src={`/ielts-mock/listening/section-${listeningSections[lSectionIdx].section_number}.mp3`}
                onEnded={() => {
                  if (lSectionIdx + 1 < listeningSections.length) {
                    setLSectionIdx(lSectionIdx + 1);
                    setAudioStarted(false);
                  }
                }}
              />
              <button
                disabled={audioStarted}
                onClick={() => {
                  audioRef.current?.play();
                  setAudioStarted(true);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white disabled:opacity-50 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{audioStarted ? 'Audio Playing (Exam Mode)' : 'Play Section Audio'}</span>
              </button>
            </div>
          </div>

          <div className="glow-card rounded-2xl p-6 space-y-6">
            <h3 className="font-display text-lg font-bold">
              Section {listeningSections[lSectionIdx].section_number}:{' '}
              {listeningSections[lSectionIdx].title}
            </h3>

            {listeningSections[lSectionIdx].question_groups.map((grp) => (
              <div key={grp.id} className="space-y-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="text-xs font-semibold text-orange-400">{grp.instructions}</p>
                {grp.questions.map((q) => (
                  <div key={q.id} className="rounded-xl border p-4 space-y-1" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium">
                        <span className="font-bold text-orange-400 mr-2">Q{q.question_order}.</span>
                        {q.text}
                      </div>
                      <button
                        onClick={() =>
                          setLFlagged((p) =>
                            p.includes(q.question_order)
                              ? p.filter((x) => x !== q.question_order)
                              : [...p, q.question_order]
                          )
                        }
                        className={`p-1 rounded cursor-pointer ${
                          lFlagged.includes(q.question_order) ? 'text-amber-400' : 'text-zinc-500'
                        }`}
                      >
                        <Flag className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    {renderQuestionInput(q, grp.question_type, lAnswers, setLAnswers)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 2: READING (Split Pane + Highlighter + 1..40 Navigation) */}
      {examState === 'active' && activeModule === 'reading' && readingPassages.length > 0 && (
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              {readingPassages.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setRPassageIdx(idx)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    rPassageIdx === idx
                      ? 'bg-orange-500 text-white'
                      : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  Passage {p.passage_number}
                </button>
              ))}
            </div>

            <button
              onClick={handleHighlightSelection}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-300 cursor-pointer"
            >
              <Highlighter className="h-3.5 w-3.5" />
              <span>Highlight Selected Text</span>
            </button>
          </div>

          {/* Split Pane */}
          <div className="grid lg:grid-cols-2 gap-5 flex-1">
            {/* Left: Passage */}
            <div
              className="glow-card rounded-2xl p-6 overflow-y-auto max-h-[62vh] space-y-4"
            >
              <h3 className="font-display text-xl font-bold">
                {readingPassages[rPassageIdx].title}
              </h3>
              {(highlights[rPassageIdx] || []).length > 0 && (
                <div className="flex flex-wrap gap-1.5 pb-2 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                  {highlights[rPassageIdx].map((h, i) => (
                    <span key={i} className="text-[11px] bg-amber-400/25 text-amber-200 px-2 py-0.5 rounded">
                      “{h.slice(0, 40)}...”
                    </span>
                  ))}
                </div>
              )}
              <div className="text-sm leading-relaxed text-[var(--text-secondary)] whitespace-pre-line">
                {readingPassages[rPassageIdx].content}
              </div>
            </div>

            {/* Right: Questions */}
            <div className="glow-card rounded-2xl p-6 overflow-y-auto max-h-[62vh] space-y-5">
              {readingPassages[rPassageIdx].question_groups.map((grp) => (
                <div key={grp.id} className="space-y-3 border-b pb-4 last:border-none" style={{ borderColor: 'var(--border-subtle)' }}>
                  <p className="text-xs font-semibold text-orange-400">{grp.instructions}</p>
                  {grp.questions.map((q) => (
                    <div key={q.id} className="rounded-xl border p-3.5 space-y-1" style={{ borderColor: 'var(--border-subtle)' }}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-medium">
                          <span className="font-bold text-orange-400 mr-2">Q{q.question_order}.</span>
                          {q.text}
                        </div>
                        <button
                          onClick={() =>
                            setRFlagged((p) =>
                              p.includes(q.question_order)
                                ? p.filter((x) => x !== q.question_order)
                                : [...p, q.question_order]
                            )
                          }
                          className={`p-1 rounded cursor-pointer ${
                            rFlagged.includes(q.question_order) ? 'text-amber-400' : 'text-zinc-500'
                          }`}
                        >
                          <Flag className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      {renderQuestionInput(q, grp.question_type, rAnswers, setRAnswers)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* 1..40 Question Navigator */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border p-3 bg-[var(--bg-card)]" style={{ borderColor: 'var(--border-subtle)' }}>
            {Array.from({ length: 40 }, (_, i) => i + 1).map((num) => {
              const answered = Boolean(rAnswers[num]?.trim());
              const flagged = rFlagged.includes(num);
              return (
                <span
                  key={num}
                  className={`h-7 w-7 flex items-center justify-center rounded text-[11px] font-bold border ${
                    flagged
                      ? 'border-amber-400 bg-amber-400/20 text-amber-300'
                      : answered
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)]'
                  }`}
                >
                  {num}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* MODULE 3: WRITING (Task 1 & Task 2 + Word Counter) */}
      {examState === 'active' && activeModule === 'writing' && writingTasks.length > 0 && (
        <div className="space-y-4 flex-1">
          <div className="flex gap-2">
            {writingTasks.map((wt, idx) => (
              <button
                key={wt.id}
                onClick={() => setWTaskIdx(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  wTaskIdx === idx
                    ? 'bg-orange-500 text-white'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Task {wt.task_number} ({wt.min_words}+ words)
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <div className="glow-card rounded-2xl p-6 space-y-4">
              <h3 className="font-display text-lg font-bold">
                {writingTasks[wTaskIdx].title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] whitespace-pre-line leading-relaxed">
                {writingTasks[wTaskIdx].prompt}
              </p>
              {writingTasks[wTaskIdx].task_number === 1 && (
                <img
                  src="/ielts-mock/writing/task1-chart.jpeg"
                  alt="IELTS Writing Task 1 Chart"
                  className="w-full rounded-xl border border-white/10"
                />
              )}
            </div>

            <div className="glow-card rounded-2xl p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-orange-400">
                  Minimum: {writingTasks[wTaskIdx].min_words} words
                </span>
                <span>
                  Word Count:{' '}
                  <strong
                    className={
                      countWords(wTaskIdx === 0 ? wText1 : wText2) >=
                      writingTasks[wTaskIdx].min_words
                        ? 'text-emerald-400'
                        : 'text-amber-400'
                    }
                  >
                    {countWords(wTaskIdx === 0 ? wText1 : wText2)}
                  </strong>
                </span>
              </div>
              <textarea
                value={wTaskIdx === 0 ? wText1 : wText2}
                onChange={(e) =>
                  wTaskIdx === 0 ? setWText1(e.target.value) : setWText2(e.target.value)
                }
                placeholder="Write your academic response here..."
                className="flex-1 min-h-[340px] w-full rounded-xl border bg-transparent p-4 text-sm leading-relaxed outline-none focus:border-orange-500 resize-none"
                style={{ borderColor: 'var(--border-subtle)' }}
              />
            </div>
          </div>
        </div>
      )}

      {/* MODULE 4: SPEAKING (Parts 1, 2, 3 + Mic Recording) */}
      {examState === 'active' && activeModule === 'speaking' && (
        <div className="glow-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap gap-2">
            {SPEAKING_PROMPTS.map((sp, idx) => (
              <button
                key={sp.part}
                onClick={() => setSPartIdx(idx)}
                className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                  sPartIdx === idx
                    ? 'bg-orange-500 text-white'
                    : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                Part {sp.part}
              </button>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold">
            {SPEAKING_PROMPTS[sPartIdx].title}
          </h3>

          {SPEAKING_PROMPTS[sPartIdx].cueCard ? (
            <div className="rounded-2xl border border-orange-500/30 bg-orange-500/10 p-5 space-y-3">
              <p className="text-sm whitespace-pre-line leading-relaxed">
                {SPEAKING_PROMPTS[sPartIdx].cueCard}
              </p>
              <button
                onClick={() => setPrepSeconds(60)}
                className="rounded-lg bg-orange-500 px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                {prepSeconds !== null
                  ? `Prep Timer: ${prepSeconds}s`
                  : 'Start 1-Minute Preparation'}
              </button>
            </div>
          ) : (
            <ul className="space-y-2.5 text-sm text-[var(--text-secondary)]">
              {SPEAKING_PROMPTS[sPartIdx].questions.map((q, i) => (
                <li key={i} className="rounded-xl border p-3.5" style={{ borderColor: 'var(--border-subtle)' }}>
                  {i + 1}. {q}
                </li>
              ))}
            </ul>
          )}

          {/* Microphone Recorder */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
              >
                <Mic className="h-4 w-4" />
                <span>Start Microphone Recording</span>
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="inline-flex items-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-bold text-white animate-pulse cursor-pointer"
              >
                <Square className="h-4 w-4 fill-current" />
                <span>Stop Recording ({totalSpeakSeconds}s)</span>
              </button>
            )}

            {recordedUrls[sPartIdx] && (
              <audio controls src={recordedUrls[sPartIdx]} className="h-9" />
            )}
          </div>
        </div>
      )}

      {/* COMPLETED / TERMINATED BAND REPORT */}
      {(examState === 'completed' || examState === 'terminated') && scores && (
        <div className="glow-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-5" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-3">
              {examState === 'terminated' ? (
                <ShieldAlert className="h-8 w-8 text-rose-400" />
              ) : (
                <Award className="h-8 w-8 text-orange-400" />
              )}
              <div>
                <h2 className="font-display text-2xl font-bold">
                  {examState === 'terminated'
                    ? 'Exam Terminated (Full-Screen Exited)'
                    : 'IELTS Academic Band Score Report'}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Saved to your Dream University Dashboard
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-center text-white">
              <div className="text-[11px] uppercase font-bold">Overall Band</div>
              <div className="font-display text-3xl font-extrabold">{scores.overall.toFixed(1)}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-4 gap-4">
            <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs text-[var(--text-muted)]">Listening ({scores.lCorrect}/40)</div>
              <div className="font-display text-2xl font-bold text-orange-400">{scores.lBand.toFixed(1)}</div>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs text-[var(--text-muted)]">Reading ({scores.rCorrect}/40)</div>
              <div className="font-display text-2xl font-bold text-amber-400">{scores.rBand.toFixed(1)}</div>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs text-[var(--text-muted)]">Writing (Est.)</div>
              <div className="font-display text-2xl font-bold text-emerald-400">{scores.wBand.toFixed(1)}</div>
            </div>
            <div className="rounded-2xl border p-4" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-xs text-[var(--text-muted)]">Speaking (Est.)</div>
              <div className="font-display text-2xl font-bold text-cyan-400">{scores.sBand.toFixed(1)}</div>
            </div>
          </div>

          <button
            onClick={startMockExam}
            className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Retake Full Mock Exam</span>
          </button>
        </div>
      )}
    </div>
  );
};
