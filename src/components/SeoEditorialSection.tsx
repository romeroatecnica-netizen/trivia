import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import type {EditorialContent} from '../i18n/editorial';

interface SeoEditorialSectionProps {
  editorial: EditorialContent;
  transparentNotice: string;
}

export function SeoEditorialSection({editorial, transparentNotice}: SeoEditorialSectionProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="seo-guide-heading"
      className="no-print mx-auto max-w-6xl px-4 py-6 sm:px-6"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-8 space-y-8">
        {/* Intro */}
        <div className="max-w-3xl">
          <h2
            id="seo-guide-heading"
            className="text-xl font-extrabold text-slate-900 sm:text-2xl font-display text-balance"
          >
            {editorial.sectionHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {editorial.sectionSubheading}
          </p>
        </div>

        {/* 4 Editorial Articles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {editorial.sections.map((sec) => (
            <article key={sec.title} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
              <h3 className="text-base font-bold text-slate-900 font-display">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
            </article>
          ))}
        </div>

        {/* Collapsible Interactive FAQ */}
        <div className="border-t border-slate-200 pt-6">
          <h3 className="text-lg font-extrabold text-slate-900 font-display">
            {editorial.faqHeading}
          </h3>
          <div className="mt-4 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
            {editorial.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-start text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm leading-relaxed text-slate-600">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Transparent Client-Side Notice */}
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
          {transparentNotice}
        </div>
      </div>
    </section>
  );
}
