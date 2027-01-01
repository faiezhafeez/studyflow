import { motion } from 'framer-motion';
import Logo from './Logo.jsx';
import { BookmarkIcon, FlameIcon, MoonIcon, SearchIcon, SunIcon } from './Icons.jsx';
import { useStudy } from '../lib/store.jsx';

const SHORTCUT = /Mac|iPhone|iPad|iPod/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K';

export default function Header() {
  const { theme, toggleTheme, streak, bag, setSearchOpen, setBagOpen } = useStudy();
  const bagCount = bag.highlights.length + bag.bookmarks.length;

  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.06] bg-paper/85 backdrop-blur-xl dark:border-white/[0.06] dark:bg-night/80">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Logo />

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search notes"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-ink/10 bg-white px-3 text-sm text-ink/50 transition-colors duration-200 hover:border-ink/25 hover:text-ink/80 sm:w-56 sm:justify-between sm:pr-2 dark:border-white/10 dark:bg-night-soft dark:text-slate-400 dark:hover:border-white/25 dark:hover:text-slate-200"
          >
            <span className="inline-flex items-center gap-2">
              <SearchIcon className="size-[1.1rem]" />
              <span className="hidden sm:inline">Search notes…</span>
            </span>
            <kbd className="hidden rounded-md border border-ink/10 bg-ink/[0.04] px-1.5 py-0.5 font-sans text-[0.68rem] font-medium text-ink/45 sm:inline-block dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-400">
              {SHORTCUT}
            </kbd>
          </button>

          {streak > 0 && (
            <span
              title={`${streak}-day study streak`}
              className="hidden h-10 items-center gap-1.5 rounded-full bg-amber-500/10 px-3 text-sm font-semibold text-amber-700 md:inline-flex dark:text-amber-400"
            >
              <FlameIcon className="size-[1.1rem]" />
              {streak}
              <span className="sr-only">day streak</span>
            </span>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className="grid size-10 place-items-center rounded-full border border-ink/10 bg-white text-ink/60 transition-colors duration-200 hover:border-ink/25 hover:text-ink active:scale-95 dark:border-white/10 dark:bg-night-soft dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white"
          >
            <motion.span
              key={theme}
              initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="grid place-items-center"
            >
              {theme === 'dark' ? <SunIcon className="size-[1.15rem]" /> : <MoonIcon className="size-[1.15rem]" />}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setBagOpen(true)}
            aria-label={`Open Study Bag, ${bagCount} saved item${bagCount === 1 ? '' : 's'}`}
            className="relative inline-flex h-10 items-center gap-2 rounded-full bg-indigo-600 px-3 text-sm font-medium text-white shadow-[0_10px_24px_-12px_rgba(79,70,229,0.9)] transition-colors duration-200 hover:bg-indigo-500 active:scale-95 sm:px-4"
          >
            <BookmarkIcon className="size-[1.05rem]" />
            <span className="hidden sm:inline">Study Bag</span>
            {bagCount > 0 && (
              <span className="grid min-w-5 place-items-center rounded-full bg-white/20 px-1.5 text-[0.7rem] font-semibold leading-5">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
