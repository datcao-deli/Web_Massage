import type {
  BookingPayload,
  ConsultationPayload,
  LangCode,
  PostCategory,
  PostItem,
  ServiceItem,
  ServiceMenuEntry,
} from "@/types/spa";

const API_BASE = "/api/backend-proxy";

async function requestJson<T>(
  path: string,
  options?: RequestInit & { query?: Record<string, string | number | undefined> }
): Promise<T> {
  const url = new URL(`${API_BASE}${path}`, typeof window !== "undefined" ? window.location.origin : "http://localhost:3000");
  if (options?.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
  }
  const { query: _query, ...init } = options ?? {};
  const res = await fetch(url.pathname + url.search, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const data = (await res.json()) as T & { error?: string };
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data;
}

export const publicApi = {
  getConfig: (scope?: string) =>
    requestJson<{ success: boolean; data: Record<string, string> }>("/public/config", {
      query: { scope },
    }),

  getServicesMenu: (lang: LangCode) =>
    requestJson<{ success: boolean; data: ServiceMenuEntry[] }>("/public/pages/services/menu", {
      query: { lang },
    }),

  getServices: (lang: LangCode, q?: string, signal?: AbortSignal) =>
    requestJson<{ success: boolean; data: ServiceItem[] }>("/public/services", {
      query: { lang, q },
      signal,
    }),

  getPosts: (
    lang: LangCode,
    params?: { page?: number; limit?: number; q?: string; category?: string }
  ) =>
    requestJson<{
      success: boolean;
      data: {
        items: PostItem[];
        pagination: { page: number; limit: number; total: number; totalPages: number };
        filters: { categories: PostCategory[] };
      };
    }>("/public/posts", {
      query: {
        lang,
        page: params?.page ?? 1,
        limit: params?.limit ?? 12,
        q: params?.q,
        category: params?.category,
      },
    }),

  getSearchSuggest: (lang: LangCode, q: string, limit = 8, signal?: AbortSignal) =>
    requestJson<{
      success: boolean;
      data: {
        keywords: Array<{ term: string }>;
        services: Array<{ serviceId: number; score: number }>;
      };
    }>("/public/search/suggest", {
      query: { lang, q, limit },
      signal,
    }),

  createBooking: (payload: BookingPayload, idempotencyKey?: string) =>
    requestJson<{ success: boolean; data: { bookingCode: string; receivedAt: string } }>(
      "/public/bookings",
      {
        method: "POST",
        body: JSON.stringify(payload),
        headers: idempotencyKey ? { "Idempotency-Key": idempotencyKey } : undefined,
      }
    ),

  createConsultation: (payload: ConsultationPayload) =>
    requestJson<{ success: boolean; data: { leadId: string } }>("/public/leads/consultation", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getPostEngagement: (slug: string) =>
    requestJson<{ success: boolean; data: { likes: number; liked: boolean } }>(
      `/public/posts/${encodeURIComponent(slug)}/engagement`
    ),

  togglePostLike: (slug: string, liked: boolean) =>
    requestJson<{ success: boolean; data: { likes: number; liked: boolean } }>(
      `/public/posts/${encodeURIComponent(slug)}/engagement/like`,
      {
        method: "PUT",
        body: JSON.stringify({ liked }),
      }
    ),
};
