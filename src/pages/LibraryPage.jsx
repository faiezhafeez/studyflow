import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import TopicCard from '../components/TopicCard.jsx';
import { ArrowRightIcon, BookmarkIcon, FlameIcon } from '../components/Icons.jsx';
import { SUBJECTS, topics } from '../data/library.js';
import { useStudy } from '../lib/store.jsx';

const FILTERS = ['All', ...SUBJECTS];

export default function LibraryPage() {
  const { streak, completedCount, quizAverage, lastRead, bag, setBagOpen } = useStudy();
  const [filter, setFilter] = useState('All');

  const visible = useMemo(() => (filter === 'All' ? topics : topics.filter((topic) => topic.subject === filter)), [filter]);
  const continueTopic = lastRead ? topics.find((topic) => topic.slug === lastRead.slug) : null;
  const savedCount = bag.highlights.length + bag.bookmarks.length;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pt-16">
      <section className="grid items-end gap-10 lg:grid-cols-[1.45fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            StudyFlow Library
          </p>
          <h1 className="mt-4 font-serif text-[2.35rem] font-medium leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.35rem] dark:text-slate-50">
            Read deeply. Practise gently.
            <span className="block text-ink/45 dark:text-slate-500">Remember longer.</span>
          </h1>
          <p className="mt-5 max-w-[48ch] text-[1.05rem] leading-relaxed text-ink/65 dark:text-slate-400">
            Short, clear notes on real topics, with quick quizzes that show you why an answer is right. Highlight as
            you read and keep everything in your Study Bag.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              to={continueTopic ? `/topic/${continueTopic.slug}` : `/topic/${topics[0].slug}`}
              className="group inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-[0.95rem] font-medium text-white shadow-[0_12px_28px_-14px_rgba(79,70,229,0.9)] transition-colors duration-200 hover:bg-indigo-500 active:scale-[0.98]"
            >
              {continueTopic ? 'Continue reading' : 'Start with a topic'}
              <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#library"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-[0.95rem] font-medium text-ink/75 transition-colors duration-200 hover:border-ink/30 hover:text-ink dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
            >
              Browse library
            </a>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-ink/[0.08] bg-white p-6 shadow-card sm:p-7 dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-ink/45 dark:text-slate-400">
              Your rhythm
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <FlameIcon className="size-3.5" />
              {streak}-day streak
            </span>
          </div>
          <p className="mt-4 font-serif text-[2.6rem] font-medium leading-none tracking-tight text-ink dark:text-slate-50">
            {completedCount}
            <span className="text-xl text-ink/35 dark:text-slate-500"> / {topics.length}</span>
          </p>
          <p className="mt-1.5 text-sm text-ink/55 dark:text-slate-400">topics marked complete</p>
          <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-ink/[0.07] dark:bg-white/10">
            <motion.div
              className="h-full rounded-full bg-emerald-500"
              initial={{ width: 0 }}
              animate={{ width: `${(completedCount / topics.length) * 100}%` }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-ink/[0.07] pt-5 text-sm dark:border-white/[0.08]">
            <div>
              <dt className="text-ink/50 dark:text-slate-400">Quiz average</dt>
              <dd className="mt-1 font-serif text-2xl font-medium text-ink dark:text-slate-100">
                {quizAverage === null ? '—' : `${quizAverage}%`}
              </dd>
            </div>
            <div>
              <dt className="text-ink/50 dark:text-slate-400">In your Study Bag</dt>
              <dd className="mt-1 font-serif text-2xl font-medium text-ink dark:text-slate-100">{savedCount}</dd>
            </div>
          </dl>
          {savedCount > 0 && (
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
            >
              <BookmarkIcon className="size-4" /> Open Study Bag
            </button>
          )}
        </motion.aside>
      </section>

      {continueTopic && (
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12"
        >
          <Link
            to={`/topic/${continueTopic.slug}`}
            className="group flex items-center justify-between gap-4 rounded-2xl bg-indigo-600 p-5 text-white shadow-[0_20px_44px_-24px_rgba(79,70,229,0.95)] transition-colors duration-300 hover:bg-indigo-500 sm:p-6"
          >
            <div className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-indigo-100/85">
                Continue where you left off
              </p>
              <p className="mt-1.5 truncate font-serif text-xl font-medium tracking-[-0.01em] sm:text-2xl">
                {continueTopic.title}
              </p>
              <p className="mt-1 text-sm text-indigo-100/80">
                {continueTopic.subject} · {continueTopic.readingMinutes} min read
              </p>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-white/25">
              <ArrowRightIcon className="size-5" />
            </span>
          </Link>
        </motion.section>
      )}

      <section id="library" className="mt-14 scroll-mt-24 sm:mt-20">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-ink/45 dark:text-slate-400">
              The library
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-4xl dark:text-slate-50">
              Pick a topic to begin
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter topics by subject">
            {FILTERS.map((subject) => {
              const active = filter === subject;
              return (
                <button
                  key={subject}
                  type="button"
                  onClick={() => setFilter(subject)}
                  aria-pressed={active}
                  className={`relative rounded-full px-3.5 py-1.5 text-[0.83rem] font-medium transition-colors duration-200 active:scale-[0.97] ${
                    active
                      ? 'text-white'
                      : 'border border-ink/10 bg-white text-ink/65 hover:border-ink/25 hover:text-ink dark:border-white/10 dark:bg-night-soft dark:text-slate-300 dark:hover:border-white/25 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="library-filter-pill"
                      className="absolute inset-0 rounded-full bg-indigo-600 shadow-[0_8px_20px_-10px_rgba(79,70,229,0.9)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{subject}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((topic, index) => (
              <TopicCard key={topic.slug} topic={topic} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
