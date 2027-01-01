import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import ReadingProgress from '../components/ReadingProgress.jsx';
import Quiz from '../components/Quiz.jsx';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookmarkIcon,
  CheckIcon,
  ChevronRightIcon,
  ClockIcon,
  HighlighterIcon,
} from '../components/Icons.jsx';
import { SUBJECT_DOT, getTopic } from '../data/library.js';
import { highlightSegments } from '../lib/highlight.jsx';
import { useStudy } from '../lib/store.jsx';

const TABS = [
  { id: 'read', label: 'Read' },
  { id: 'practice', label: 'Practice' },
];

export default function TopicPage() {
  const { slug } = useParams();
  const location = useLocation();
  const topic = getTopic(slug);
  const {
    setLastRead,
    isBookmarked,
    toggleBookmark,
    isCompleted,
    markComplete,
    addHighlight,
    bag,
  } = useStudy();

  const [tab, setTab] = useState('read');
  const [toolbar, setToolbar] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(0);

  useEffect(() => {
    setTab('read');
    setToolbar(null);
    if (!topic) return undefined;
    setLastRead(topic.slug);
    if (!location.hash) return undefined;
    const id = location.hash.slice(1);
    const timer = window.setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      80
    );
    return () => window.clearTimeout(timer);
  }, [slug, location.hash, topic, setLastRead]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  useEffect(() => {
    if (tab !== 'read') return undefined;
    const clearToolbar = () => setToolbar(null);
    window.addEventListener('scroll', clearToolbar, { passive: true });

    // Track any selection: works for mouse, touch, and keyboard selection.
    let timer = 0;
    const onSelectionChange = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(handleSelect, 160);
    };
    document.addEventListener('selectionchange', onSelectionChange);

    return () => {
      window.removeEventListener('scroll', clearToolbar);
      document.removeEventListener('selectionchange', onSelectionChange);
      window.clearTimeout(timer);
    };
  }, [tab]);

  if (!topic) return <Navigate to="/" replace />;

  const saved = isBookmarked(topic.slug);
  const completed = isCompleted(topic.slug);
  const snippets = bag.highlights.filter((item) => item.topicSlug === topic.slug).map((item) => item.text);

  function handleSelect() {
    const selection = window.getSelection();
    if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
      setToolbar(null);
      return;
    }
    const text = selection.toString().replace(/\s+/g, ' ').trim();
    if (text.length < 3 || text.length > 240) {
      setToolbar(null);
      return;
    }
    const anchorEl = selection.anchorNode?.nodeType === 3 ? selection.anchorNode.parentElement : selection.anchorNode;
    const focusEl = selection.focusNode?.nodeType === 3 ? selection.focusNode.parentElement : selection.focusNode;
    const startPara = anchorEl?.closest?.('[data-p]');
    const endPara = focusEl?.closest?.('[data-p]');
    if (!startPara || !endPara || startPara !== endPara) {
      setToolbar(null);
      return;
    }
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    setToolbar({
      text,
      top: Math.max(rect.top - 48, 76),
      left: Math.min(Math.max(rect.left + rect.width / 2, 96), window.innerWidth - 96),
    });
  }

  function saveHighlight() {
    if (!toolbar) return;
    const added = addHighlight(topic.slug, toolbar.text);
    window.getSelection()?.removeAllRanges();
    setToolbar(null);
    setToast(added ? 'Highlight saved to your Study Bag' : 'Already in your Study Bag');
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2400);
  }

  function openPractice() {
    setTab('practice');
    setToolbar(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-12">
      {tab === 'read' && <ReadingProgress />}

      <Link
        to="/"
        className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink/55 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300"
      >
        <ArrowLeftIcon className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" /> Library
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-14">
        <div className="min-w-0">
          <header className="max-w-[68ch]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[0.78rem] font-medium uppercase tracking-[0.13em] text-ink/50 dark:text-slate-400">
              <span className="inline-flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${SUBJECT_DOT[topic.subject] ?? 'bg-indigo-500'}`} />
                {topic.subject}
              </span>
              <span className="text-ink/20 dark:text-white/15">·</span>
              <span className="inline-flex items-center gap-1.5 normal-case tracking-normal">
                <ClockIcon className="size-4" />
                {topic.readingMinutes} min read
              </span>
              <span className="text-ink/20 dark:text-white/15">·</span>
              <span className="normal-case tracking-normal">{topic.level}</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-serif text-[2rem] font-medium leading-[1.1] tracking-[-0.022em] text-ink sm:text-[2.7rem] dark:text-slate-50"
            >
              {topic.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[62ch] text-[1.08rem] leading-relaxed text-ink/65 dark:text-slate-400"
            >
              {topic.dek}
            </motion.p>
          </header>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div
              className="relative inline-flex rounded-full border border-ink/10 bg-white p-1 dark:border-white/10 dark:bg-night-soft"
              role="tablist"
              aria-label="Study mode"
            >
              {TABS.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setTab(item.id);
                      setToolbar(null);
                    }}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      active ? 'text-white' : 'text-ink/60 hover:text-ink dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="topic-tab-pill"
                        className="absolute inset-0 rounded-full bg-indigo-600"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => toggleBookmark(topic.slug)}
              aria-pressed={saved}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 active:scale-[0.97] ${
                saved
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400'
                  : 'border-ink/12 text-ink/70 hover:border-ink/30 hover:text-ink dark:border-white/12 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
              }`}
            >
              <BookmarkIcon filled={saved} className="size-4" /> {saved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() => markComplete(topic.slug)}
              disabled={completed}
              aria-pressed={completed}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 active:scale-[0.97] ${
                completed
                  ? 'cursor-default border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                  : 'border-ink/12 text-ink/70 hover:border-ink/30 hover:text-ink dark:border-white/12 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white'
              }`}
            >
              <CheckIcon className="size-4" /> {completed ? 'Completed' : 'Mark complete'}
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {tab === 'read' ? (
              <motion.div
                key="read"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="study-prose mt-10 max-w-[68ch]">
                  {topic.sections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-28 [&+&]:mt-11">
                      <h2 className="font-serif text-[1.55rem] font-medium leading-snug tracking-[-0.012em] text-ink sm:text-[1.65rem] dark:text-slate-100">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph, index) => (
                        <p key={index} data-p className={index === 0 ? 'mt-3.5' : undefined}>
                          {highlightSegments(paragraph, snippets).map((segment, i) =>
                            segment.marked ? (
                              <mark key={i} className="study-mark">
                                {segment.text}
                              </mark>
                            ) : (
                              <span key={i}>{segment.text}</span>
                            )
                          )}
                        </p>
                      ))}
                    </section>
                  ))}
                </article>

                <div className="mt-12 max-w-[68ch] rounded-2xl border border-ink/[0.08] bg-white p-6 shadow-card sm:flex sm:items-center sm:justify-between sm:gap-6 dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none">
                  <div>
                    <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-ink dark:text-slate-50">
                      {completed ? 'Topic complete' : 'Finished this note?'}
                    </h2>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-ink/60 dark:text-slate-400">
                      {completed
                        ? 'Nice work. Test yourself, or pick a new topic from the library.'
                        : `Take ${topic.quiz.length} quick questions or mark it complete to keep your streak going.`}
                    </p>
                  </div>
                  <div className="mt-5 flex shrink-0 flex-wrap gap-2.5 sm:mt-0">
                    {!completed && (
                      <button
                        type="button"
                        onClick={() => markComplete(topic.slug)}
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-600 active:scale-[0.97]"
                      >
                        <CheckIcon className="size-4" /> Mark complete
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={openPractice}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-500 active:scale-[0.97]"
                    >
                      Start practice <ArrowRightIcon className="size-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="practice"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 max-w-[68ch]"
              >
                <Quiz key={topic.slug} topic={topic} onBackToRead={() => setTab('read')} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <nav
              aria-label="In this note"
              className="rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-card dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none"
            >
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/45 dark:text-slate-400">
                In this note
              </p>
              <ul className="mt-3 space-y-1">
                {topic.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('read');
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="group flex w-full items-start gap-2 rounded-lg px-2 py-1.5 text-left text-[0.9rem] leading-snug text-ink/65 transition-colors hover:bg-indigo-600/[0.06] hover:text-indigo-700 dark:text-slate-400 dark:hover:bg-indigo-400/10 dark:hover:text-indigo-300"
                    >
                      <ChevronRightIcon className="mt-0.5 size-3.5 shrink-0 text-ink/25 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-indigo-500 dark:text-slate-600" />
                      {section.heading}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-card dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/45 dark:text-slate-400">
                In this topic
              </p>
              <p className="mt-3 text-sm text-ink/60 dark:text-slate-400">
                <span className="font-serif text-2xl font-medium text-ink dark:text-slate-100">{snippets.length}</span>{' '}
                highlight{snippets.length === 1 ? '' : 's'} saved
              </p>
              <p className="mt-4 text-sm text-ink/60 dark:text-slate-400">
                <span className="font-serif text-2xl font-medium text-ink dark:text-slate-100">{topic.quiz.length}</span>{' '}
                practice questions
              </p>
              <p className="mt-4 text-[0.83rem] leading-relaxed text-ink/45 dark:text-slate-500">
                Select any sentence in the note to highlight it. Highlights stay in your Study Bag.
              </p>
            </div>
          </div>
        </aside>
      </div>

      <AnimatePresence>
        {toolbar && (
          <motion.button
            key="highlight-toolbar"
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={saveHighlight}
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            style={{ top: toolbar.top, left: toolbar.left }}
            className="fixed z-30 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper shadow-lift dark:bg-white dark:text-night"
          >
            <HighlighterIcon className="size-4 text-amber-400 dark:text-amber-500" /> Highlight
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key="toast"
            role="status"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-6 z-[70] mx-auto flex w-fit items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-medium text-paper shadow-lift dark:bg-white dark:text-night"
          >
            <span className="size-1.5 rounded-full bg-emerald-400" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
