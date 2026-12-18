import React, { useState } from 'react';
import { X, Compass } from 'lucide-react';
import { Lang, Theme, UserProfile } from '../types';
import { translations } from '../data/translations';

interface AuthModalProps {
  lang: Lang;
  theme: Theme;
  onClose: () => void;
  onAuthSuccess: (profile: UserProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  lang,
  theme,
  onClose,
  onAuthSuccess,
}) => {
  const t = translations[lang];
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [school, setSchool] = useState('Oxford International School, Samarkand');
  const [grade, setGrade] = useState('10th Grade');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: UserProfile = {
      name: name.trim() || 'Student Explorer',
      email: email.trim() || 'student@futuremap.uz',
      school: school.trim() || 'Oxford International School',
      grade: grade.trim() || '10th Grade',
      targetCareerId: 'ai-engineer',
      dreamUniversityId: 'oxford',
      savedUniversityIds: ['oxford', 'mit'],
      ieltsScore: 7.0,
      satScore: 1420,
      completedAcademyIds: [],
      testResultCategory: null,
      roadmap: [
        {
          id: 'r1',
          title: {
            uz: 'Kasb testini topshirish va yo‘nalishni aniqlash',
            ru: 'Пройти тест профессий и определить направление',
            en: 'Complete Career Test and lock target domain',
          },
          category: 'Career',
          done: true,
        },
        {
          id: 'r2',
          title: {
            uz: 'IELTS Reading & Listening mashqlarini bajarish (7.5+ maqsad)',
            ru: 'Пройти задания IELTS Reading и Listening (цель 7.5+)',
            en: 'Complete IELTS Reading & Listening drills (Target 7.5+)',
          },
          category: 'IELTS',
          done: false,
        },
        {
          id: 'r3',
          title: {
            uz: 'Digital SAT Math bo‘yicha 1500+ strategiyasini mashq qilish',
            ru: 'Отработать задания Digital SAT Math на 1500+',
            en: 'Practice Digital SAT Math for 1500+ score',
          },
          category: 'SAT',
          done: false,
        },
        {
          id: 'r4',
          title: {
            uz: 'Dream Universitet grantlari va deadline sanalarini belgilash',
            ru: 'Отметить дедлайны и гранты Dream-университета',
            en: 'Track Dream University scholarship & application deadlines',
          },
          category: 'University',
          done: false,
        },
      ],
    };
    onAuthSuccess(profile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div
        className="w-full max-w-md rounded-3xl border p-6 sm:p-8 shadow-2xl relative"
        style={{
          backgroundColor: theme === 'dark' ? '#0c0c10' : '#ffffff',
          borderColor: 'var(--border-bright)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 rounded-lg p-1.5 hover:bg-orange-500/10 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white">
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">
              {mode === 'signup' ? t.signUp : t.logIn}
            </h2>
            <p className="text-xs text-[var(--text-muted)]">Future Map Dream University Dashboard</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-semibold mb-1 text-[var(--text-secondary)]">
                {t.authName}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Amirjon Abdushukurov"
                className="w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-orange-500"
                style={{ borderColor: 'var(--border-subtle)' }}
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1 text-[var(--text-secondary)]">
              {t.authEmail}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@futuremap.uz"
              className="w-full rounded-xl border bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-orange-500"
              style={{ borderColor: 'var(--border-subtle)' }}
            />
          </div>

          {mode === 'signup' && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold mb-1 text-[var(--text-secondary)]">
                  {t.authSchool}
                </label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  className="w-full rounded-xl border bg-transparent px-3 py-2 text-xs outline-none focus:border-orange-500"
                  style={{ borderColor: 'var(--border-subtle)' }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-[var(--text-secondary)]">
                  {t.authGrade}
                </label>
                <input
                  type="text"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full rounded-xl border bg-transparent px-3 py-2 text-xs outline-none focus:border-orange-500"
                  style={{ borderColor: 'var(--border-subtle)' }}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 hover:brightness-110 transition-all cursor-pointer"
          >
            {mode === 'signup' ? t.authSubmitSignUp : t.authSubmitLogIn}
          </button>
        </form>

        <div className="mt-5 text-center">
          <button
            onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
            className="text-xs font-medium text-orange-400 hover:underline cursor-pointer"
          >
            {mode === 'signup' ? t.authSwitchToLogin : t.authSwitchToSignUp}
          </button>
        </div>
      </div>
    </div>
  );
};
