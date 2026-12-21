/**
 * Upper bound for a spieltagIndex. Kicktipp pools are not only Bundesliga
 * (34 matchdays): Premier League has 38, ice hockey leagues and cups 50+.
 * This is a sanity cap, not the season length — Kicktipp answers an index
 * past the end of the season with the current matchday, so callers that
 * walk the season must still check what the page actually served.
 */
export const MAX_MATCHDAY = 99;

export function isValidMatchday(n: number): boolean {
  return Number.isInteger(n) && n >= 1 && n <= MAX_MATCHDAY;
}
