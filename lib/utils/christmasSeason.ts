const SYDNEY_MONTH_DAY = new Intl.DateTimeFormat("en-AU", {
  month: "numeric",
  day: "numeric",
  timeZone: "Australia/Sydney",
});

/**
 * True from 1 December to the end of 25 December, every year, judged by the
 * date in Sydney whatever the visitor's own timezone (Sprint 16 F-036).
 */
export function isChristmasSeason(now: Date = new Date()): boolean {
  const parts = SYDNEY_MONTH_DAY.formatToParts(now);
  const valueOf = (type: "month" | "day") => Number(parts.find((p) => p.type === type)?.value);

  return valueOf("month") === 12 && valueOf("day") <= 25;
}
