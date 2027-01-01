import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/[0.06] dark:border-white/[0.06]">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="flex items-center gap-3">
          <Logo compact />
          <p className="text-sm text-ink/50 dark:text-slate-500">A calm space for focused study.</p>
        </div>
        <p className="text-[0.8rem] text-ink/45 dark:text-slate-500">
          Your notes, highlights and progress stay in this browser.
        </p>
      </div>
    </footer>
  );
}
