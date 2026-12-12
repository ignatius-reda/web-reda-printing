import { printAssets, type PrintAssetId } from "@/data/gallery";
import { cn } from "@/lib/utils";

const aspectClasses = {
  "16:10": "aspect-[4/3] lg:aspect-[16/10]",
  "4:3": "aspect-[4/3]",
  "3:4": "aspect-[3/4]",
};

export function PrintAssetPlaceholder({ slot }: { slot: PrintAssetId }) {
  const asset = printAssets[slot];
  return (
    <div
      data-slot={slot}
      className={cn(
        "proof-frame spec relative w-full border bg-paper-warm text-ink-secondary",
        aspectClasses[asset.ratio],
      )}
    >
      <div aria-hidden="true" className="absolute inset-2.5 grid grid-cols-2 place-content-between text-ink-primary/30 *:size-3">
        <span className="border-t border-l border-current" />
        <span className="justify-self-end border-t border-r border-current" />
        <span className="border-b border-l border-current" />
        <span className="justify-self-end border-r border-b border-current" />
      </div>
      <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor"
        className="absolute top-1/2 left-1/2 size-12 -translate-1/2 text-ink-primary/25">
        <path d="M0 24h48M24 0v48" />
        <circle cx="24" cy="24" r="14" />
        <circle cx="24" cy="24" r="6" />
      </svg>
      <div className="absolute inset-x-6 top-5 flex justify-between">
        <span className="text-brand-secondary">{slot}</span>
        {"mobileRatio" in asset ? (
          <>
            <span className="lg:hidden">{asset.mobileRatio}</span>
            <span className="hidden lg:inline">{asset.ratio}</span>
          </>
        ) : <span>{asset.ratio}</span>}
      </div>
      <div className="absolute inset-x-6 bottom-5 text-balance">{asset.label}</div>
    </div>
  );
}
