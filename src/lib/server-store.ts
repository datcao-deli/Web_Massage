import crypto from "node:crypto";

export interface StoredBooking {
  bookingCode: string;
  receivedAt: string;
  payload: unknown;
}

export interface StoredConsultation {
  leadId: string;
  receivedAt: string;
  payload: unknown;
}

const globalState = globalThis as unknown as {
  __pdspaBookingsByKey?: Map<string, StoredBooking>;
  __pdspaBookingsList?: StoredBooking[];
  __pdspaLeads?: StoredConsultation[];
  __pdspaPostLikes?: Map<string, number>;
};

export const bookingsByKey =
  globalState.__pdspaBookingsByKey ??
  (globalState.__pdspaBookingsByKey = new Map<string, StoredBooking>());

export const bookingsList =
  globalState.__pdspaBookingsList ??
  (globalState.__pdspaBookingsList = []);

export const consultationLeads =
  globalState.__pdspaLeads ??
  (globalState.__pdspaLeads = []);

export const postLikesStore =
  globalState.__pdspaPostLikes ??
  (globalState.__pdspaPostLikes = new Map<string, number>());

export function getInitialLikes(slug: string): number {
  const existing = postLikesStore.get(slug);
  if (typeof existing === "number") return existing;
  // Deterministic initial baseline per article slug
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) >>> 0;
  }
  const initial = 14 + (hash % 37);
  postLikesStore.set(slug, initial);
  return initial;
}

export function generateCode(prefix: string): string {
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  const stamp = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `${prefix}-${stamp}-${rand}`;
}

/**
 * Optional upstream proxy when DANAMA_BACKEND_URL is explicitly set in .env.
 * Returns null if not configured so routes seamlessly serve the extracted standalone dataset.
 */
export async function proxyUpstream(
  pathWithQuery: string,
  init?: RequestInit
): Promise<Response | null> {
  const base = process.env.DANAMA_BACKEND_URL?.trim().replace(/\/+$/, "");
  if (!base) return null;
  try {
    const target = `${base}${pathWithQuery.startsWith("/") ? "" : "/"}${pathWithQuery}`;
    const res = await fetch(target, {
      ...init,
      headers: {
        "Content-Type": "application/json",
        ...(init?.headers ?? {}),
      },
      cache: "no-store",
    });
    return res;
  } catch {
    return null;
  }
}
