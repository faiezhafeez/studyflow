import { Link } from 'react-router-dom';

export default function Logo({ compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-center gap-2.5 rounded-xl" aria-label="StudyFlow home">
      <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-indigo-600 text-white shadow-[0_8px_20px_-8px_rgba(79,70,229,0.9)] transition-transform duration-300 ease-out group-hover:-rotate-3 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-5"
          aria-hidden="true"
        >
          <path d="M3 5.6c3-.9 6-.8 9 .7 3-1.5 6-1.6 9-.7V18c-3-.9-6-.8-9 .7-3-1.5-6-1.6-9-.7V5.6Z" />
          <path d="M12 6.3v12.4" />
        </svg>
      </span>
      {!compact && (
        <span className="font-serif text-[1.4rem] font-semibold tracking-[-0.02em] text-ink dark:text-slate-50">
          Study<span className="text-indigo-600 dark:text-indigo-400">Flow</span>
        </span>
      )}
    </Link>
  );
}
