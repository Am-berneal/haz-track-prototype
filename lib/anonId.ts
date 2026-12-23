"use client";

// There is no auth/user-account system in this prototype (see README
// "Untested Surface Area"). "My Reports" still needs *some* way to tell
// "mine" apart from everyone else's without pretending to have real
// identity. This generates a random id once per browser, persists it in
// localStorage, and that's the whole mechanism -- it identifies a browser,
// not a person. Clearing site data / using another browser or device loses
// it, and nothing stops two people sharing a browser from sharing an id.
// That's stated plainly on the My Reports page itself, not hidden.

const STORAGE_KEY = "haz-track/reporterId/v1";

export function getOrCreateReporterId(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const fresh =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `anon-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(STORAGE_KEY, fresh);
    return fresh;
  } catch {
    // localStorage unavailable (private browsing, storage disabled, etc.) --
    // fall back to a per-render id rather than throwing. "My Reports" will
    // just show nothing for this session, which is honest: there's nowhere
    // to persist "mine" at all here.
    return "";
  }
}
