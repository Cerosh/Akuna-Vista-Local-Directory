import { describe, expect, it } from "vitest";
import { isChristmasSeason } from "./christmasSeason";

// Sydney is UTC+11 in December (daylight saving).
describe("isChristmasSeason", () => {
  it.each([
    ["30 Nov, 23:59:59 Sydney", "2026-11-30T12:59:59Z", false],
    ["1 Dec, 00:00 Sydney", "2026-11-30T13:00:00Z", true],
    ["25 Dec, 23:59:59 Sydney", "2026-12-25T12:59:59Z", true],
    ["26 Dec, 00:00 Sydney", "2026-12-25T13:00:00Z", false],
    ["10 Dec in a later year", "2027-12-10T00:00:00Z", true],
    ["mid-year", "2027-06-10T00:00:00Z", false],
  ])("%s -> %s", (_label, iso, expected) => {
    expect(isChristmasSeason(new Date(iso))).toBe(expected);
  });
});
