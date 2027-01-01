import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRightIcon, BookOpenIcon, CheckIcon, RotateIcon, XIcon } from './Icons.jsx';
import { useStudy } from '../lib/store.jsx';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz({ topic, onBackToRead }) {
  const { recordQuiz } = useStudy();
  const total = topic.quiz.length;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [finished, setFinished] = useState(false);

  const question = topic.quiz[index];
  const answered = selected !== null;
  const isCorrect = answered && selected === question.answer;

  const score = useMemo(
    () => answers.reduce((sum, answer, i) => sum + (answer === topic.quiz[i].answer ? 1 : 0), 0),
    [answers, topic.quiz]
  );

  function choose(optionIndex) {
    if (answered) return;
    setSelected(optionIndex);
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = optionIndex;
      return next;
    });
  }

  function next() {
    if (!answered) return;
    if (index + 1 < total) {
      setIndex(index + 1);
      setSelected(null);
      return;
    }
    recordQuiz(topic.slug, score, total);
    setFinished(true);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setAnswers([]);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / total) * 100);
    const strong = pct >= 70;
    const radius = 52;
    const circumference = 2 * Math.PI * radius;

    return (
      <motion.div
        key="result"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl border border-ink/[0.08] bg-white p-7 text-center shadow-card sm:p-10 dark:border-white/[0.08] dark:bg-night-soft dark:shadow-none"
      >
        <div className="relative mx-auto grid size-36 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="9" className="stroke-ink/[0.07] dark:stroke-white/10" />
            <motion.circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              strokeWidth="9"
              strokeLinecap="round"
              className={strong ? 'stroke-emerald-500' : 'stroke-amber-500'}
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference * (1 - pct / 100) }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            />
          </svg>
          <div>
            <p className="font-serif text-4xl font-medium leading-none text-ink dark:text-slate-50">
              {score}
              <span className="text-xl text-ink/40 dark:text-slate-500">/{total}</span>
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-ink/45 dark:text-slate-400">{pct}%</p>
          </div>
        </div>

        <p
          className={`mt-6 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
            strong ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400' : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
          }`}
        >
          {strong ? <CheckIcon className="size-3.5" /> : <RotateIcon className="size-3.5" />}
          {strong ? 'Quiz complete' : 'Keep going'}
        </p>

        <h2 className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] text-ink dark:text-slate-50">
          {strong ? 'Nicely done.' : 'Good effort — review and try again.'}
        </h2>
        <p className="mx-auto mt-3 max-w-[46ch] text-[0.98rem] leading-relaxed text-ink/65 dark:text-slate-400">
          {strong
            ? 'You have a solid grip on this topic. Revisit the note any time to lock it in.'
            : 'Read the note once more, then come back to the quiz. Wrong answers are where learning happens.'}
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-[0.95rem] font-medium text-white transition-colors hover:bg-indigo-500 active:scale-[0.98]"
          >
            <RotateIcon className="size-4" /> Try again
          </button>
          <button
            type="button"
            onClick={onBackToRead}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-[0.95rem] font-medium text-ink/75 transition-colors hover:border-ink/30 hover:text-ink dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white"
          >
            <BookOpenIcon className="size-4" /> {strong ? 'Back to notes' : 'Review the note'}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.8rem] font-medium uppercase tracking-[0.14em] text-ink/45 dark:text-slate-400">
          Question {index + 1} of {total}
        </p>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {topic.quiz.map((q, i) => {
            const done = answers[i] !== undefined;
            const cls = done
              ? answers[i] === q.answer
                ? 'bg-emerald-500'
                : 'bg-red-500'
              : i === index
                ? 'bg-indigo-500'
                : 'bg-ink/10 dark:bg-white/10';
            return <span key={q.id} className={`h-1.5 w-7 rounded-full transition-colors duration-300 ${cls}`} />;
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={question.id}
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="mt-5 font-serif text-2xl font-medium leading-snug tracking-[-0.01em] text-ink sm:text-[1.8rem] dark:text-slate-50">
            {question.question}
          </h2>

          <ul className="mt-6 space-y-3">
            {question.options.map((option, optionIndex) => {
              const isAnswer = optionIndex === question.answer;
              const isPicked = selected === optionIndex;
              let tone =
                'border-ink/10 bg-white text-ink hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-white/10 dark:bg-night-soft dark:text-slate-200 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-400/[0.06]';
              if (answered) {
                if (isAnswer) tone = 'border-emerald-500 bg-emerald-500/[0.08] text-ink dark:bg-emerald-500/10 dark:text-emerald-50';
                else if (isPicked) tone = 'border-red-500 bg-red-500/[0.08] text-ink dark:bg-red-500/10 dark:text-red-50';
                else tone = 'border-ink/[0.07] bg-transparent text-ink/45 dark:border-white/[0.06] dark:text-slate-500';
              }
              const badgeTone =
                answered && isAnswer
                  ? 'border-emerald-500 bg-emerald-500 text-white'
                  : answered && isPicked
                    ? 'border-red-500 bg-red-500 text-white'
                    : 'border-ink/15 text-ink/55 dark:border-white/15 dark:text-slate-400';

              return (
                <li key={option}>
                  <motion.button
                    type="button"
                    onClick={() => choose(optionIndex)}
                    disabled={answered}
                    aria-pressed={isPicked}
                    animate={answered && isPicked && !isAnswer ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                    transition={{ duration: 0.36 }}
                    whileHover={!answered ? { y: -1 } : undefined}
                    whileTap={!answered ? { scale: 0.985 } : undefined}
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3.5 text-left text-[1rem] leading-relaxed transition-colors duration-200 disabled:cursor-default sm:px-5 ${tone}`}
                  >
                    <span className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border text-xs font-semibold ${badgeTone}`}>
                      {LETTERS[optionIndex]}
                    </span>
                    <span className="flex-1">{option}</span>
                    {answered && isAnswer && <CheckIcon className="mt-1 size-5 shrink-0 text-emerald-500" />}
                    {answered && isPicked && !isAnswer && <XIcon className="mt-1 size-5 shrink-0 text-red-500" />}
                  </motion.button>
                </li>
              );
            })}
          </ul>

          <AnimatePresence>
            {answered && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: 6 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-5 rounded-2xl border border-ink/[0.07] bg-ink/[0.03] p-4 sm:p-5 dark:border-white/[0.07] dark:bg-white/[0.04]"
                >
                  <p
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {isCorrect ? <CheckIcon className="size-4" /> : <XIcon className="size-4" />}
                    {isCorrect ? 'Correct' : 'Not quite'}
                  </p>
                  <p className="mt-2 text-[0.96rem] leading-relaxed text-ink/75 dark:text-slate-300">{question.explanation}</p>
                </div>
                <div className="mt-5 flex justify-end">
                  <motion.button
                    type="button"
                    onClick={next}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-[0.95rem] font-medium text-white transition-colors hover:bg-indigo-500"
                  >
                    {index + 1 < total ? 'Next question' : 'See results'}
                    <ArrowRightIcon className="size-4" />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
