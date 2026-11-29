"use client";

import { useSyncExternalStore } from "react";
import { isChristmasSeason } from "@/lib/utils/christmasSeason";

const RECHECK_INTERVAL_MS = 60_000;

// Re-checks each minute so a tab left open across midnight updates itself.
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, RECHECK_INTERVAL_MS);
  return () => clearInterval(timer);
}

/**
 * Pages are statically built, so the date is checked in the browser — that's
 * what lets the theme switch on and off without a redeploy. The server
 * snapshot is always false.
 */
function useChristmasSeason() {
  return useSyncExternalStore(
    subscribe,
    () => isChristmasSeason(),
    () => false,
  );
}

/** Thin red/green/gold line along the bottom edge of the sticky header. */
export function ChristmasAccent() {
  if (!useChristmasSeason()) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 -bottom-[3px] h-[3px] bg-[repeating-linear-gradient(90deg,#b91c1c_0_24px,#15803d_24px_48px,#d4a017_48px_72px)]"
    />
  );
}

/** Slim greeting below the header. Not sticky, so it scrolls away. */
export function ChristmasBanner() {
  if (!useChristmasSeason()) return null;

  return (
    <div className="bg-[#14532d] px-4 pt-3 pb-2 text-center text-sm font-medium text-white">
      <p className="flex items-center justify-center gap-3">
        <span aria-hidden="true" className="text-[#facc15]">
          ✦
        </span>
        <span>
          Merry Christmas from Akuna Vista <span aria-hidden="true">🎄</span>
        </span>
        <span aria-hidden="true" className="text-[#facc15]">
          ✦
        </span>
      </p>
    </div>
  );
}
