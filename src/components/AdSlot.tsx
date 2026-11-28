interface AdSlotProps {
  slotId: string;
  label: string;
}

export function AdSlot({slotId, label}: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className="no-print mx-auto w-full max-w-5xl px-4 sm:px-6 my-6"
    >
      {/* Media.net Ad Container — reserved min-height prevents CLS; replace inner placeholder with Media.net script tag in production */}
      <div
        id={slotId}
        data-ad-provider="media-net"
        className="flex min-h-[100px] sm:min-h-[120px] w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 text-center"
      >
        <span className="text-[11px] font-medium tracking-wide text-slate-400">
          {label}
        </span>
      </div>
    </aside>
  );
}
