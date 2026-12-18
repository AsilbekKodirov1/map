import React, { useState } from 'react';
import {
  Compass,
  Sun,
  Moon,
  LogOut,
  UserCheck,
  Menu,
  X,
} from 'lucide-react';
import { Lang, PageId, Theme, UserProfile } from '../types';
import { translations } from '../data/translations';

interface NavbarProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  setTheme: (t: Theme) => void;
  activePage: PageId;
  setActivePage: (p: PageId) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  theme,
  setTheme,
  activePage,
  setActivePage,
  user,
  onOpenAuth,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = translations[lang];

  // Clean 4-item navigation (no clutter, matching Video 1)
  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.navHome },
    { id: 'academy', label: t.navAcademy },
    { id: 'universities', label: t.navUniversities },
    { id: 'future-plan', label: 'Dashboard' },
  ];

  const handleNav = (id: PageId) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-50 border-b backdrop-blur-xl transition-colors duration-300"
      style={{
        backgroundColor:
          theme === 'dark' ? 'rgba(6, 6, 8, 0.82)' : 'rgba(255, 255, 255, 0.88)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 transition-transform group-hover:scale-105">
            <Compass className="h-4 w-4" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight">
            FUTURE<span className="text-orange-500">MAP</span>
          </span>
        </button>

        {/* Centered 4 Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'text-orange-500 bg-orange-500/10'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Compact Right Controls */}
        <div className="hidden md:flex items-center gap-2">
          {/* Language Pill */}
          <div
            className="flex items-center rounded-lg border p-0.5 text-[11px] font-bold"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {(['uz', 'ru', 'en'] as Lang[]).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 py-1 rounded-md uppercase transition-colors cursor-pointer ${
                  lang === l
                    ? 'bg-orange-500 text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Theme Icon Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'minimal' : 'dark')}
            title={theme === 'dark' ? t.themeMinimal : t.themeDark}
            className="flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer hover:border-orange-500/50"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-zinc-700" />
            )}
          </button>

          {/* Auth */}
          {user ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handleNav('future-plan')}
                className="flex items-center gap-1.5 rounded-lg bg-orange-500/15 border border-orange-500/30 px-3 py-1.5 text-xs font-semibold text-orange-400 cursor-pointer"
              >
                <UserCheck className="h-3.5 w-3.5" />
                <span>{user.name.split(' ')[0]}</span>
              </button>
              <button
                onClick={onLogout}
                title={t.logOut}
                className="flex h-8 w-8 items-center justify-center rounded-lg border text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="rounded-lg bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-orange-500/25 hover:brightness-110 transition-all cursor-pointer"
            >
              {t.signUp}
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg border p-2 cursor-pointer"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-3"
          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-primary)' }}
        >
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium text-left ${
                  activePage === item.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-white/5 text-[var(--text-secondary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-1">
              {(['uz', 'ru', 'en'] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
                    lang === l ? 'bg-orange-500 text-white' : 'bg-white/5'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'minimal' : 'dark')}
              className="px-3 py-1 rounded border text-xs font-medium"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {theme === 'dark' ? 'Minimal White' : 'Dark Obsidian'}
            </button>
            {user ? (
              <button
                onClick={onLogout}
                className="px-3 py-1 rounded bg-rose-500/15 text-rose-400 text-xs font-semibold"
              >
                {t.logOut}
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="px-3 py-1.5 rounded bg-orange-500 text-white text-xs font-semibold"
              >
                {t.signUp}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
