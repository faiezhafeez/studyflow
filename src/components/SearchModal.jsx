import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, BookOpenIcon, SearchIcon, XIcon } from './Icons.jsx';
import { SUBJECT_DOT, topics } from '../data/library.js';
import { useStudy } from '../lib/store.jsx';
import { useLockScroll } from '../lib/useLockScroll.js';

function buildIndex() {
  return [
    ...topics.map((topic) => ({
      key: `topic:${topic.slug}`,
      type: 'topic',
      slug: topic.slug,
      title: topic.title,
      subject: topic.subject,
      snippet: topic.dek,
      haystack: `${topic.title} ${topic.subject} ${topic.dek}`.toLowerCase(),
    })),
    ...topics.flatMap((topic) =>
      topic.sections.map((section) => ({
        key: `section:${topic.slug}:${section.id}`,
        type: 'section',
        slug: topic.slug,
        sectionId: section.id,
        title: section.heading,
        subject: topic.subject,
        snippet: topic.title,
        haystack: `${section.heading} ${topic.title} ${section.paragraphs.join(' ')}`.toLowerCase(),
      }))
    ),
  ];
}

const INDEX = buildIndex();

function Kbd({ children }) {
  return (
    <kbd className="rounded border border-ink/10 bg-white px-1 py-0.5 font-sans text-[0.68rem] dark:border-white/10 dark:bg-white/[0.06]">
      {children}
    </kbd>
  );
}

function ResultRow({ item, active, onHover, onSelect }) {
  return (
    <button
      type="button"
      data-active={active}
      onMouseEnter={onHover}
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-150 ${
        active ? 'bg-indigo-600/[0.08] dark:bg-indigo-400/10' : 'hover:bg-ink/[0.04] dark:hover:bg-white/[0.05]'
      }`}
    >
      <span
        className={`grid size-8 shrink-0 place-items-center rounded-lg ${
          item.type === 'topic'
            ? 'bg-indigo-600/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-300'
            : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
        }`}
      >
        {item.type === 'topic' ? <BookOpenIcon className="size-4" /> : <SearchIcon className="size-4" />}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[0.95rem] font-medium text-ink dark:text-slate-100">{item.title}</span>
        <span className="mt-0.5 flex items-center gap-1.5 text-[0.8rem] text-ink/50 dark:text-slate-400">
          <span className={`size-1.5 shrink-0 rounded-full ${SUBJECT_DOT[item.subject] ?? 'bg-indigo-500'}`} />
          <span className="truncate">
            {item.subject} · {item.snippet}
          </span>
        </span>
      </span>
      <ArrowRightIcon className={`size-4 shrink-0 text-indigo-500 transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`} />
    </button>
  );
}

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useStudy();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  useLockScroll(searchOpen);

  useEffect(() => {
    if (!searchOpen) return undefined;
    setQuery('');
    setActive(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(timer);
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (event) => {
      const key = event.key.toLowerCase();
      if (key === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }
      if (event.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INDEX.filter((item) => item.type === 'topic');
    const tokens = q.split(/\s+/);
    return INDEX.filter((item) => tokens.every((token) => item.haystack.includes(token)))
      .sort((a, b) => (a.type === b.type ? 0 : a.type === 'topic' ? -1 : 1))
      .slice(0, 12);
  }, [query]);

  const topicResults = results.filter((item) => item.type === 'topic');
  const noteResults = results.filter((item) => item.type === 'section');

  useEffect(() => {
    setActive((current) => (results.length === 0 ? 0 : Math.min(current, results.length - 1)));
  }, [results]);

  useEffect(() => {
    if (!searchOpen) return;
    const el = listRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [active, searchOpen]);

  function openItem(item) {
    setSearchOpen(false);
    navigate(`/topic/${item.slug}${item.sectionId ? `#${item.sectionId}` : ''}`);
  }

  function onInputKeyDown(event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (results.length) setActive((active + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (results.length) setActive((active - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const item = results[active];
      if (item) openItem(item);
    }
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search"
          className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[10vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div
            className="absolute inset-0 bg-night/45 backdrop-blur-sm dark:bg-black/65"
            aria-hidden="true"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSearchOpen(false);
            }}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search notes"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[40rem] overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-lift dark:border-white/10 dark:bg-night-soft"
          >
            <div className="flex items-center gap-3 border-b border-ink/[0.07] px-4 dark:border-white/[0.07]">
              <SearchIcon className="size-5 shrink-0 text-ink/40 dark:text-slate-400" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                onKeyDown={onInputKeyDown}
                type="text"
                placeholder="Search topics and notes…"
                aria-label="Search topics and notes"
                autoComplete="off"
                spellCheck="false"
                className="h-14 w-full min-w-0 bg-transparent text-[1.02rem] text-ink outline-none placeholder:text-ink/35 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="grid size-8 shrink-0 place-items-center rounded-full text-ink/40 transition-colors hover:bg-ink/5 hover:text-ink dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <XIcon className="size-4" />
              </button>
            </div>

            <div ref={listRef} className="max-h-[56vh] overflow-y-auto overscroll-contain p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="font-serif text-xl text-ink dark:text-slate-100">No matches for “{query.trim()}”</p>
                  <p className="mt-1.5 text-sm text-ink/55 dark:text-slate-400">
                    Try a subject like Biology, or a word such as energy.
                  </p>
                </div>
              ) : (
                <>
                  {topicResults.length > 0 && (
                    <p className="px-3 pb-1 pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/40 dark:text-slate-500">
                      Topics
                    </p>
                  )}
                  {topicResults.map((item, i) => (
                    <ResultRow key={item.key} item={item} active={active === i} onHover={() => setActive(i)} onSelect={() => openItem(item)} />
                  ))}
                  {noteResults.length > 0 && (
                    <p className="px-3 pb-1 pt-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink/40 dark:text-slate-500">
                      Notes
                    </p>
                  )}
                  {noteResults.map((item, i) => {
                    const idx = topicResults.length + i;
                    return (
                      <ResultRow key={item.key} item={item} active={active === idx} onHover={() => setActive(idx)} onSelect={() => openItem(item)} />
                    );
                  })}
                </>
              )}
            </div>

            <div className="hidden items-center justify-between border-t border-ink/[0.07] px-4 py-2.5 text-[0.72rem] text-ink/45 sm:flex dark:border-white/[0.07] dark:text-slate-500">
              <span className="flex items-center gap-3">
                <span>
                  <Kbd>↑</Kbd> <Kbd>↓</Kbd> to move
                </span>
                <span>
                  <Kbd>↵</Kbd> to open
                </span>
              </span>
              <span>
                <Kbd>esc</Kbd> to close
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
