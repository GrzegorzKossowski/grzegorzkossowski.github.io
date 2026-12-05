// src/utils/latestWindow.ts
export const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export type BookStatus = "future" | "recent" | "regular";

export function getBookStatus(date: Date, now: Date = new Date()): BookStatus {
  if (date > now) return "future";
  if (now.getTime() - date.getTime() < THIRTY_DAYS_MS) return "recent";
  return "regular";
}

/**
 * Wybiera okno `size` tytułów z listy posortowanej malejąco po dacie
 * (kształt: Zapowiedzi… Nowości… Regularne…).
 * Priorytet: Nowości → najbliższe Zapowiedzi → najnowsze regularne.
 */
export function pickLatestWindow<T extends { data: { publishDate: Date } }>(
  books: T[],
  now: Date = new Date(),
  size = 4,
): T[] {
  const sorted = [...books].sort(
    (a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf(),
  );
  const statuses = sorted.map((b) => getBookStatus(b.data.publishDate, now));
  const nFuture = statuses.filter((s) => s === "future").length;
  const nRecent = statuses.filter((s) => s === "recent").length;

  const wanted = nFuture - Math.max(0, size - nRecent);
  const start = Math.min(Math.max(wanted, 0), Math.max(0, sorted.length - size));
  return sorted.slice(start, start + size);
}
