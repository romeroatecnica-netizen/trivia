import {Globe} from 'lucide-react';
import {SUPPORTED_LANGUAGES} from '../config/seo';
import type {LangCode} from '../types/quiz';

interface HeaderProps {
  lang: LangCode;
  onChangeLang: (lang: LangCode) => void;
  navLabels: {
    play: string;
    challenge: string;
    records: string;
    guide: string;
  };
}

export function Header({lang, onChangeLang, navLabels}: HeaderProps) {
  return (
    <header className="no-print border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#play"
          className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 font-display"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 shrink-0"
            aria-hidden="true"
          >
            <rect width="24" height="24" rx="6" fill="#1E40AF" />
            <path d="M13.5 3.5L6.5 13h5l-1 7.5 7-9.5h-5l1-7.5z" fill="#F59E0B" />
          </svg>
          <span>BlitzQuizCue</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          <a
            href="#play"
            className="hover:text-indigo-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.play}
          </a>
          <a
            href="#challenge-share"
            className="hover:text-indigo-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.challenge}
          </a>
          <a
            href="#records"
            className="hover:text-indigo-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.records}
          </a>
          <a
            href="#guide"
            className="hover:text-indigo-800 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {navLabels.guide}
          </a>
        </nav>

        {/* Zone 3: Instant 10-language selector */}
        <div className="flex items-center shrink-0">
          <label htmlFor="lang-select" className="sr-only">
            Language
          </label>
          <div className="relative flex items-center">
            <Globe className="pointer-events-none absolute start-2.5 h-4 w-4 text-slate-500" aria-hidden="true" />
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as LangCode)}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white ps-8 pe-7 py-1.5 text-xs font-semibold text-slate-800 hover:border-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-700 cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeLabel}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
}
