import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_TRACKED = 10_000;

// Kept in memory, so each server instance counts separately and a restart clears it.
// That is enough to slow down a spammer; use a shared store for a strict limit.
const attempts = new Map<string, number[]>();

/** Records an attempt and says whether this address is still within the limit. */
export function allowRequest(ip: string, now = Date.now()): boolean {
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return false;

  // Re-insert so the map stays ordered from least to most recently seen.
  attempts.delete(ip);
  attempts.set(ip, [...recent, now]);

  if (attempts.size > MAX_TRACKED) {
    const oldest = attempts.keys().next().value;
    if (oldest !== undefined) attempts.delete(oldest);
  }
  return true;
}
