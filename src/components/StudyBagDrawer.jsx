import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { BookmarkIcon, ClockIcon, HighlighterIcon, TrashIcon, XIcon } from './Icons.jsx';
import { SUBJECT_DOT, getTopic } from '../data/library.js';
import { useStudy } from '../lib/store.jsx';
import { useLockScroll } from '../lib/useLockScroll.js';

export default function StudyBagDrawer() {
  const { bagOpen, setBagOpen, bag, toggleBookmark, removeHighlight } = useStudy();
  const closeRef = useRef(null);

  useLockScroll(bagOpen);

  useEffect(() => {
    if (!bagOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setBagOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(timer);
    };
  }, [bagOpen, setBagOpen]);

  const bookmarks = bag.bookmarks.map((entry) => ({ ...entry, topic: getTopic(entry.slug) })).filter((entry) => entry.topic);
  const highlights = bag.highlights;
  const empty = bookmarks.length === 0 && highlights.length === 0;
  const close = () => setBagOpen(false);

  return (
    <AnimatePresence>
      {bagOpen && [
        <motion.div
          key="bag-backdrop"
          className="fixed inset-0 z-[60] bg-night/45 backdrop-blur-sm dark:bg-black/65"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
          aria-hidden="true"
        />,
        <motion.aside
          key="bag-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Study Bag"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'tween', duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
          className="fixed right-0 top-0 z-[61] flex h-full w-full max-w-md flex-col border-l border-ink/[0.08] bg-paper shadow-lift dark:border-white/[0.08] dark:bg-night-soft"
        >
          <div className="flex items-center justify-between gap-3 border-b border-ink/[0.07] px-5 py-4 dark:border-white/[0.07]">
            <div className="flex items-center gap-2.5">
              <BookmarkIcon filled className="size-5 text-amber-500" />
              <h2 className="font-serif text-2xl font-medium tracking-[-0.015em] text-ink dark:text-slate-50">Study Bag</h2>
              <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-xs font-semibold text-ink/55 dark:bg-white/10 dark:text-slate-300">
                {bookmarks.length + highlights.length}
              </span>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close Study Bag"
              className="grid size-9 place-items-center rounded-full text-ink/50 transition-colors hover:bg-ink/5 hover:text-ink dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <XIcon className="size-[1.1rem]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
            {empty ? (
              <div className="mt-10 rounded-2xl border border-dashed border-ink/15 px-6 py-12 text-center dark:border-white/15">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-amber-500/10 text-amber-500">
                  <BookmarkIcon className="size-5" />
                </span>
                <p className="mt-4 font-serif text-xl text-ink dark:text-slate-100">Nothing saved yet</p>
                <p className="mx-auto mt-2 max-w-[30ch] text-sm leading-relaxed text-ink/55 dark:text-slate-400">
                  Highlight a sentence while reading, or tap Save on any topic. It will wait for you here.
                </p>
              </div>
            ) : (
              <>
                {highlights.length > 0 && (
                  <section aria-label="Saved highlights">
                    <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/45 dark:text-slate-400">
                      <HighlighterIcon className="size-3.5 text-amber-500" />
                      Highlights <span className="text-ink/30 dark:text-slate-500">· {highlights.length}</span>
                    </p>
                    <ul className="mt-3 space-y-3">
                      <AnimatePresence initial={false}>
                        {highlights.map((item) => {
                          const topic = getTopic(item.topicSlug);
                          if (!topic) return null;
                          return (
                            <motion.li
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: 20, transition: { duration: 0.18 } }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="rounded-r-xl border-l-[3px] border-amber-400 bg-amber-500/[0.08] py-3 pl-4 pr-2 dark:bg-amber-400/[0.08]"
                            >
                              <p className="font-serif text-[1.02rem] leading-relaxed text-ink dark:text-amber-50/95">“{item.text}”</p>
                              <div className="mt-2 flex items-center justify-between gap-2">
                                <Link
                                  to={`/topic/${topic.slug}`}
                                  onClick={close}
                                  className="truncate text-[0.8rem] font-medium text-indigo-600 hover:underline dark:text-indigo-300"
                                >
                                  {topic.title}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeHighlight(item.id)}
                                  aria-label={`Remove highlight from ${topic.title}`}
                                  className="grid size-7 shrink-0 place-items-center rounded-full text-ink/40 transition-colors hover:bg-ink/[0.06] hover:text-red-500 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-red-400"
                                >
                                  <TrashIcon className="size-4" />
                                </button>
                              </div>
                            </motion.li>
                          );
                        })}
                      </AnimatePresence>
                    </ul>
                  </section>
                )}

                {bookmarks.length > 0 && (
                  <section aria-label="Saved topics" className={highlights.length > 0 ? 'mt-7' : undefined}>
                    <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-ink/45 dark:text-slate-400">
                      <BookmarkIcon className="size-3.5 text-amber-500" />
                      Bookmarks <span className="text-ink/30 dark:text-slate-500">· {bookmarks.length}</span>
                    </p>
                    <ul className="mt-3 space-y-3">
                      <AnimatePresence initial={false}>
                        {bookmarks.map(({ topic }) => (
                          <motion.li
                            key={topic.slug}
                            layout
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: 20, transition: { duration: 0.18 } }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="flex items-start gap-3 rounded-2xl border border-ink/[0.08] bg-white p-4 dark:border-white/[0.08] dark:bg-night"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.13em] text-ink/45 dark:text-slate-400">
                                <span className={`size-1.5 rounded-full ${SUBJECT_DOT[topic.subject] ?? 'bg-indigo-500'}`} />
                                {topic.subject}
                              </p>
                              <Link
                                to={`/topic/${topic.slug}`}
                                onClick={close}
                                className="mt-1 block font-serif text-[1.1rem] font-medium leading-snug text-ink transition-colors hover:text-indigo-700 dark:text-slate-100 dark:hover:text-indigo-300"
                              >
                                {topic.title}
                              </Link>
                              <p className="mt-1.5 inline-flex items-center gap-1.5 text-[0.8rem] text-ink/50 dark:text-slate-400">
                                <ClockIcon className="size-3.5" /> {topic.readingMinutes} min read
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleBookmark(topic.slug)}
                              aria-label={`Remove ${topic.title} from Study Bag`}
                              className="grid size-8 shrink-0 place-items-center rounded-full text-ink/40 transition-colors hover:bg-ink/[0.06] hover:text-red-500 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-red-400"
                            >
                              <TrashIcon className="size-4" />
                            </button>
                          </motion.li>
                        ))}
                      </AnimatePresence>
                    </ul>
                  </section>
                )}
              </>
            )}
          </div>

          <p className="border-t border-ink/[0.07] px-5 py-3 text-[0.78rem] text-ink/45 dark:border-white/[0.07] dark:text-slate-500">
            Saved in this browser only. Nothing is uploaded.
          </p>
        </motion.aside>,
      ]}
    </AnimatePresence>
  );
}
