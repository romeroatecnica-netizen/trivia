import {Download, Printer, Trash2, Upload} from 'lucide-react';
import {useRef, useState} from 'react';
import type {UiStrings} from '../i18n/translations';
import type {CategoryKey, StoredProfile} from '../types/quiz';
import {exportProfileJson, parseImportedProfileJson} from '../utils/storage';

interface RecordsPanelProps {
  profile: StoredProfile;
  t: UiStrings;
  onUpdateNotes: (notes: string) => void;
  onImportProfile: (next: StoredProfile) => void;
  onResetProfile: () => void;
}

const CATEGORIES: CategoryKey[] = ['all', 'science', 'history', 'geography', 'arts', 'tech'];

export function RecordsPanel({
  profile,
  t,
  onUpdateNotes,
  onImportProfile,
  onResetProfile,
}: RecordsPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [importStatus, setImportStatus] = useState<'idle' | 'ok' | 'err'>('idle');
  const [confirmReset, setConfirmReset] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedProfileJson(text);
      if (parsed) {
        onImportProfile(parsed);
        setImportStatus('ok');
      } else {
        setImportStatus('err');
      }
      window.setTimeout(() => setImportStatus('idle'), 3500);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section id="records" className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 print-surface">
        <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl font-display">
              {t.recordsTitle}
            </h2>
            <p className="mt-1 text-xs text-slate-500">{t.recordsSubtitle}</p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => exportProfileJson(profile)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.exportJsonBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.importJsonBtn}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.printSummaryBtn}</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.clearDataBtn}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    onResetProfile();
                    setConfirmReset(false);
                  }}
                  className="inline-flex min-h-[40px] items-center rounded-lg bg-rose-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer whitespace-nowrap"
                >
                  {t.confirmClearBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  {t.cancelBtn}
                </button>
              </div>
            )}
          </div>
        </div>

        {importStatus !== 'idle' && (
          <p
            className={`mt-3 text-xs font-semibold ${
              importStatus === 'ok' ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {importStatus === 'ok' ? t.importSuccessMsg : t.importErrorMsg}
          </p>
        )}

        {/* All-Time Best Streak + Category Bests */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 p-3.5">
            <div className="text-xs font-semibold text-amber-800">{t.maxStreakEverLabel}</div>
            <div className="mt-1 text-2xl font-extrabold text-amber-700 tabular-nums font-display">
              {profile.maxStreakEver}x
            </div>
          </div>

          {CATEGORIES.map((cat) => {
            const best = profile.bestByCategory[cat];
            return (
              <div key={cat} className="rounded-lg border border-slate-200 bg-slate-50/60 p-3.5">
                <div className="text-xs font-bold text-slate-800">{t.categories[cat]}</div>
                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-slate-600 tabular-nums">
                  <span>
                    {t.bestScoreLabel}:{' '}
                    <strong className="text-indigo-800">
                      {best ? best.bestPoints.toLocaleString() : '—'}
                    </strong>
                  </span>
                  <span>
                    {t.bestCorrectLabel}:{' '}
                    <strong className="text-emerald-700">{best ? best.bestCorrect : '—'}</strong>
                  </span>
                  <span>
                    {t.fastestTimeLabel}:{' '}
                    <strong className="text-slate-900">
                      {best?.fastestSeconds !== null && best?.fastestSeconds !== undefined
                        ? `${best.fastestSeconds.toFixed(1)}${t.secondsSuffix}`
                        : '—'}
                    </strong>
                  </span>
                  <span>
                    {t.roundsPlayedLabel}: <strong>{best ? best.roundsPlayed : 0}</strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent History & Notes Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-slate-900 font-display">{t.recentHistoryTitle}</h3>
            {profile.history.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">{t.noHistoryText}</p>
            ) : (
              <div className="mt-2.5 overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 text-start font-semibold">{t.categoryLabel}</th>
                      <th className="px-3 py-2 text-end font-semibold">{t.hudCorrect}</th>
                      <th className="px-3 py-2 text-end font-semibold">{t.metricSecondsUsed}</th>
                      <th className="px-3 py-2 text-end font-semibold">{t.hudScore}</th>
                      <th className="px-3 py-2 text-end font-semibold">{t.duelTableMetric}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {profile.history.slice(0, 10).map((item) => {
                      const outcomeLabel =
                        item.outcome === 'win'
                          ? t.historyWin
                          : item.outcome === 'loss'
                            ? t.historyLoss
                            : item.outcome === 'tie'
                              ? t.historyTie
                              : t.historySolo;
                      const outcomeClass =
                        item.outcome === 'win'
                          ? 'text-emerald-700'
                          : item.outcome === 'loss'
                            ? 'text-rose-700'
                            : item.outcome === 'tie'
                              ? 'text-amber-700'
                              : 'text-slate-600';
                      return (
                        <tr key={item.id}>
                          <td className="px-3 py-2 font-medium text-slate-800">
                            {t.categories[item.category]} · {item.duration}
                            {t.secondsSuffix}
                          </td>
                          <td className="px-3 py-2 text-end font-semibold text-emerald-700">
                            {item.correct}/{item.total}
                          </td>
                          <td className="px-3 py-2 text-end text-slate-700">
                            {item.seconds.toFixed(1)}
                            {t.secondsSuffix}
                          </td>
                          <td className="px-3 py-2 text-end font-semibold text-indigo-800">
                            {item.points.toLocaleString()}
                          </td>
                          <td className={`px-3 py-2 text-end font-semibold ${outcomeClass}`}>
                            {outcomeLabel}
                            {item.opponentName ? ` (${item.opponentName})` : ''}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <label
              htmlFor="trivia-notes-area"
              className="block text-sm font-bold text-slate-900 font-display"
            >
              {t.notesTitle}
            </label>
            <textarea
              id="trivia-notes-area"
              rows={6}
              value={profile.notes}
              onChange={(e) => onUpdateNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="mt-2.5 w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:border-indigo-800 focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-800"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
