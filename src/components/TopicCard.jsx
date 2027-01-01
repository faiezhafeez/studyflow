import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookmarkIcon, CheckIcon, ClockIcon } from './Icons.jsx';
import { SUBJECT_DOT } from '../data/library.js';
import { useStudy } from '../lib/store.jsx';

export default function TopicCard({ topic, index = 0 }) {
  const { isBookmarked, toggleBookmark, isCompleted, quizResults } = useStudy();
  const saved = isBookmarked(topic.slug);
  const done = isCompleted(topic.slug);
  const quiz = quizResults[topic.slug];

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { delay: Math.min(index, 6) * 0.05, duration: 0.38, ease: [0.22, 1, 0.36, 1] },
      }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
      whileHover={{ y: -3 }}
      className="group relative flex flex-col rounded-2xl border border-ink/[0.08] bg-white p-5 shadow-card transition-shadow duration-300 hover:shadow-lift sm:p-6 dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none dark:hover:border-white/15"
    >
      <span className="inline-flex items-center gap-2 pr-10 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink/55 dark:text-slate-400">
        <span className={`size-1.5 rounded-full ${SUBJECT_DOT[topic.subject] ?? 'bg-indigo-500'}`} />
        {topic.subject}
      </span>

      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          toggleBookmark(topic.slug);
        }}
        aria-pressed={saved}
        aria-label={saved ? `Remove ${topic.title} from Study Bag` : `Save ${topic.title} to Study Bag`}
        className={`absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full transition-colors duration-200 ${
          saved
            ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
            : 'text-ink/40 hover:bg-ink/5 hover:text-ink/70 dark:text-slate-500 dark:hover:bg-white/10 dark:hover:text-slate-200'
        }`}
      >
        <motion.span whileTap={{ scale: 0.8 }} className="grid place-items-center">
          <BookmarkIcon filled={saved} className="size-[1.15rem]" />
        </motion.span>
      </button>

      <h3 className="mt-3 pr-6 font-serif text-[1.45rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink transition-colors duration-200 group-hover:text-indigo-700 dark:text-slate-50 dark:group-hover:text-indigo-300">
        <Link to={`/topic/${topic.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">
          {topic.title}
        </Link>
      </h3>

      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/65 dark:text-slate-400">{topic.dek}</p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-[0.82rem] text-ink/50 dark:text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <ClockIcon className="size-4" />
          {topic.readingMinutes} min read
        </span>
        {done ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 font-medium text-emerald-700 dark:text-emerald-400">
            <CheckIcon className="size-3.5" />
            Completed
          </span>
        ) : quiz ? (
          <span className="rounded-full bg-indigo-600/10 px-2.5 py-1 font-medium text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-300">
            Quiz {quiz.score}/{quiz.total}
          </span>
        ) : null}
      </div>
    </motion.article>
  );
}
