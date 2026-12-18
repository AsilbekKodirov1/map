import React, { useEffect, useState } from 'react';
import { Career, Lang, PageId, Theme, UserProfile } from './types';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { CareerTestPage } from './components/CareerTestPage';
import { ExploreCareerPage } from './components/ExploreCareerPage';
import { AcademyPage } from './components/AcademyPage';
import { UniversityFinderPage } from './components/UniversityFinderPage';
import { FuturePlanPage } from './components/FuturePlanPage';
import { AuthModal } from './components/AuthModal';

const STORAGE_USER_KEY = 'future_map_user_v1';
const STORAGE_LANG_KEY = 'future_map_lang_v1';
const STORAGE_THEME_KEY = 'future_map_theme_v1';

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_LANG_KEY) as Lang | null;
    return saved || 'uz';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY) as Theme | null;
    return saved || 'dark';
  });

  const [activePage, setActivePage] = useState<PageId>('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_USER_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : null;
    } catch {
      return null;
    }
  });

  // Guest fallback state for saving universities/careers before signing up
  const [guestSavedUnis, setGuestSavedUnis] = useState<string[]>(['oxford']);
  const [guestTargetCareer, setGuestTargetCareer] = useState<string | null>(null);
  const [guestCompletedAcademy, setGuestCompletedAcademy] = useState<string[]>([]);

  useEffect(() => {
    localStorage.setItem(STORAGE_LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_THEME_KEY, theme);
    if (theme === 'minimal') {
      document.documentElement.classList.add('minimal');
    } else {
      document.documentElement.classList.remove('minimal');
    }
  }, [theme]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  }, [user]);

  const savedUniIds = user ? user.savedUniversityIds : guestSavedUnis;
  const targetCareerId = user ? user.targetCareerId : guestTargetCareer;
  const completedAcademyIds = user ? user.completedAcademyIds : guestCompletedAcademy;

  const handleToggleSaveUni = (id: string) => {
    if (user) {
      const exists = user.savedUniversityIds.includes(id);
      setUser({
        ...user,
        savedUniversityIds: exists
          ? user.savedUniversityIds.filter((u) => u !== id)
          : [...user.savedUniversityIds, id],
      });
    } else {
      setGuestSavedUnis((prev) =>
        prev.includes(id) ? prev.filter((u) => u !== id) : [...prev, id]
      );
    }
  };

  const handleSelectTargetCareer = (id: string) => {
    if (user) {
      setUser({ ...user, targetCareerId: id });
    } else {
      setGuestTargetCareer(id);
    }
  };

  const handleSaveTestResult = (category: Career['category'], topCareerId: string) => {
    if (user) {
      setUser({
        ...user,
        testResultCategory: category,
        targetCareerId: topCareerId,
      });
    } else {
      setGuestTargetCareer(topCareerId);
      setShowAuthModal(true);
    }
  };

  const handleCompleteAcademy = (
    id: string,
    exam: 'ielts' | 'sat',
    isCorrect: boolean
  ) => {
    if (user) {
      const alreadyDone = user.completedAcademyIds.includes(id);
      setUser({
        ...user,
        completedAcademyIds: alreadyDone
          ? user.completedAcademyIds
          : [...user.completedAcademyIds, id],
        ieltsScore:
          exam === 'ielts' && isCorrect && !alreadyDone
            ? Math.min(9.0, user.ieltsScore + 0.5)
            : user.ieltsScore,
        satScore:
          exam === 'sat' && isCorrect && !alreadyDone
            ? Math.min(1600, user.satScore + 30)
            : user.satScore,
      });
    } else if (!guestCompletedAcademy.includes(id)) {
      setGuestCompletedAcademy((prev) => [...prev, id]);
    }
  };

  const handleAuthSuccess = (profile: UserProfile) => {
    const merged: UserProfile = {
      ...profile,
      savedUniversityIds: Array.from(
        new Set([...profile.savedUniversityIds, ...guestSavedUnis])
      ),
      targetCareerId: guestTargetCareer || profile.targetCareerId,
      completedAcademyIds: Array.from(
        new Set([...profile.completedAcademyIds, ...guestCompletedAcademy])
      ),
    };
    setUser(merged);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        setTheme={setTheme}
        activePage={activePage}
        setActivePage={setActivePage}
        user={user}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={() => {
          setUser(null);
          setActivePage('home');
        }}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            theme={theme}
            setActivePage={setActivePage}
            savedUniIds={savedUniIds}
            onToggleSaveUni={handleToggleSaveUni}
          />
        )}

        {activePage === 'career-test' && (
          <CareerTestPage
            lang={lang}
            onSaveResult={handleSaveTestResult}
            onGoToPlan={() => setActivePage('future-plan')}
          />
        )}

        {activePage === 'explore-career' && (
          <ExploreCareerPage
            lang={lang}
            targetCareerId={targetCareerId}
            onSelectTargetCareer={handleSelectTargetCareer}
          />
        )}

        {activePage === 'academy' && (
          <AcademyPage
            lang={lang}
            completedIds={completedAcademyIds}
            onCompleteQuestion={handleCompleteAcademy}
            onSaveIeltsBand={(band) => {
              if (user) {
                setUser({ ...user, ieltsScore: band });
              }
            }}
            onSaveSatScore={(score) => {
              if (user) {
                setUser({ ...user, satScore: score });
              }
            }}
          />
        )}

        {activePage === 'universities' && (
          <UniversityFinderPage
            lang={lang}
            savedIds={savedUniIds}
            onToggleSave={handleToggleSaveUni}
          />
        )}

        {activePage === 'future-plan' && (
          <FuturePlanPage
            lang={lang}
            user={user}
            onOpenAuth={() => setShowAuthModal(true)}
            onUpdateUser={setUser}
            onNavigate={setActivePage}
          />
        )}
      </main>

      {showAuthModal && (
        <AuthModal
          lang={lang}
          theme={theme}
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={handleAuthSuccess}
        />
      )}
    </div>
  );
}

export default App;
