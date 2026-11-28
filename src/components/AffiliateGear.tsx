import {ExternalLink} from 'lucide-react';

interface AffiliateItem {
  title: string;
  desc: string;
  query: string;
  cta: string;
}

interface AffiliateGearProps {
  heading: string;
  disclosure: string;
  items: AffiliateItem[];
}

export function AffiliateGear({heading, disclosure, items}: AffiliateGearProps) {
  return (
    <section
      aria-labelledby="affiliate-gear-heading"
      className="no-print mx-auto max-w-6xl px-4 sm:px-6 my-8"
    >
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2
            id="affiliate-gear-heading"
            className="text-lg font-bold text-slate-900 font-display"
          >
            {heading}
          </h2>
          <p className="text-xs text-slate-500">{disclosure}</p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const href = `https://www.amazon.es/s?k=${encodeURIComponent(item.query)}&tag=bastelar-21`;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 font-display">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
                <a
                  href={href}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="mt-4 inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-indigo-800 hover:border-indigo-700 hover:bg-indigo-50 transition-colors whitespace-nowrap"
                >
                  <span>{item.cta}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
