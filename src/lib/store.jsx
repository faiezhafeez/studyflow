import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const KEYS = {
  theme: 'studyflow:theme',
  bag: 'studyflow:bag',
  progress: 'studyflow:progress',
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage may be full or blocked; the app still works in memory */
  }
}

function dayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function computeStreak(activity) {
  const days = new Set(activity);
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  if (!days.has(dayKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!days.has(dayKey(cursor))) return 0;
  }

  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

const StudyContext = createContext(null);

export function StudyProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );

  const [bag, setBag] = useState(() => {
    const stored = read(KEYS.bag, null);
    return {
      highlights: Array.isArray(stored?.highlights) ? stored.highlights : [],
      bookmarks: Array.isArray(stored?.bookmarks) ? stored.bookmarks : [],
    };
  });

  const [progress, setProgress] = useState(() => {
    const stored = read(KEYS.progress, null) || {};
    return {
      lastRead: stored.lastRead ?? null,
      completed: stored.completed && typeof stored.completed === 'object' ? stored.completed : {},
      quiz: stored.quiz && typeof stored.quiz === 'object' ? stored.quiz : {},
      activity: Array.isArray(stored.activity) ? stored.activity : [],
    };
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(KEYS.theme, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    write(KEYS.bag, bag);
  }, [bag]);

  useEffect(() => {
    write(KEYS.progress, progress);
  }, [progress]);

  const toggleTheme = useCallback(() => setTheme((current) => (current === 'dark' ? 'light' : 'dark')), []);

  const touchActivity = useCallback(() => {
    const today = dayKey();
    setProgress((prev) => (prev.activity.includes(today) ? prev : { ...prev, activity: [...prev.activity, today] }));
  }, []);

  const markComplete = useCallback(
    (slug) => {
      setProgress((prev) =>
        prev.completed[slug] ? prev : { ...prev, completed: { ...prev.completed, [slug]: Date.now() } }
      );
      touchActivity();
    },
    [touchActivity]
  );

  const recordQuiz = useCallback(
    (slug, score, total) => {
      setProgress((prev) => ({
        ...prev,
        quiz: { ...prev.quiz, [slug]: { score, total, at: Date.now() } },
      }));
      touchActivity();
    },
    [touchActivity]
  );

  const setLastRead = useCallback((slug) => {
    setProgress((prev) => (prev.lastRead?.slug === slug ? prev : { ...prev, lastRead: { slug, at: Date.now() } }));
  }, []);

  const addHighlight = useCallback(
    (topicSlug, text) => {
      const clean = text.replace(/\s+/g, ' ').trim();
      if (!clean) return false;
      if (bag.highlights.some((item) => item.topicSlug === topicSlug && item.text === clean)) return false;

      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        topicSlug,
        text: clean,
        createdAt: Date.now(),
      };
      setBag((prev) =>
        prev.highlights.some((item) => item.topicSlug === topicSlug && item.text === clean)
          ? prev
          : { ...prev, highlights: [entry, ...prev.highlights] }
      );
      touchActivity();
      return true;
    },
    [bag.highlights, touchActivity]
  );

  const removeHighlight = useCallback((id) => {
    setBag((prev) => ({ ...prev, highlights: prev.highlights.filter((item) => item.id !== id) }));
  }, []);

  const toggleBookmark = useCallback(
    (slug) => {
      const exists = bag.bookmarks.some((item) => item.slug === slug);
      setBag((prev) => {
        const has = prev.bookmarks.some((item) => item.slug === slug);
        return has
          ? { ...prev, bookmarks: prev.bookmarks.filter((item) => item.slug !== slug) }
          : { ...prev, bookmarks: [{ slug, savedAt: Date.now() }, ...prev.bookmarks] };
      });
      if (!exists) touchActivity();
    },
    [bag.bookmarks, touchActivity]
  );

  const isBookmarked = useCallback((slug) => bag.bookmarks.some((item) => item.slug === slug), [bag.bookmarks]);
  const isCompleted = useCallback((slug) => Boolean(progress.completed[slug]), [progress.completed]);

  const streak = useMemo(() => computeStreak(progress.activity), [progress.activity]);
  const completedCount = useMemo(() => Object.keys(progress.completed).length, [progress.completed]);

  const quizAverage = useMemo(() => {
    const entries = Object.values(progress.quiz);
    if (entries.length === 0) return null;
    const total = entries.reduce((sum, entry) => sum + (entry.total ? entry.score / entry.total : 0), 0) / entries.length;
    return Math.round(total * 100);
  }, [progress.quiz]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      streak,
      completedCount,
      quizAverage,
      lastRead: progress.lastRead,
      quizResults: progress.quiz,
      bag,
      addHighlight,
      removeHighlight,
      toggleBookmark,
      isBookmarked,
      markComplete,
      isCompleted,
      recordQuiz,
      setLastRead,
      searchOpen,
      setSearchOpen,
      bagOpen,
      setBagOpen,
    }),
    [
      theme,
      toggleTheme,
      streak,
      completedCount,
      quizAverage,
      progress.lastRead,
      progress.quiz,
      bag,
      addHighlight,
      removeHighlight,
      toggleBookmark,
      isBookmarked,
      markComplete,
      isCompleted,
      recordQuiz,
      setLastRead,
      searchOpen,
      bagOpen,
    ]
  );

  return <StudyContext.Provider value={value}>{children}</StudyContext.Provider>;
}

export function useStudy() {
  const context = useContext(StudyContext);
  if (!context) throw new Error('useStudy must be used inside StudyProvider');
  return context;
}
