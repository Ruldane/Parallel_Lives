import type { components } from "./schema";

type Schemas = components["schemas"];
export type OpenVolume = Schemas["OpenVolume"];
export type Together = Schemas["Together"];
export type GiftStatus = Schemas["GiftStatus"];
export type CreatedGift = Schemas["CreatedGift"];
export type GiftRequest = Schemas["GiftRequest"];
export type Commission = Schemas["Commission"];
export type EngineState = Schemas["EngineState"];
export type StoryPageData = Schemas["StoryPage"];

/** The interface knows the server by codes. The French wording is in messages.ts. */
export class ApiError extends Error {
  constructor(
    readonly code: string,
    readonly status: number,
  ) {
    super(code);
  }
}

type Options = { method?: "GET" | "POST" | "PUT" | "DELETE"; token?: string; body?: unknown };

async function call<T>(path: string, { method = "GET", token, body }: Options = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const request = { method, headers, body: body === undefined ? undefined : JSON.stringify(body) };
  const response = await fetch(`/api/v1${path}`, request).catch(() => {
    throw new ApiError("offline", 0);
  });
  if (response.status === 204) return undefined as T;
  const data: unknown = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError((data as { code?: string }).code ?? "unknown", response.status);
  return data as T;
}

export const api = {
  discover: (text: string) => call<{ id: number }[]>(`/discover?q=${encodeURIComponent(text)}`),
  createGift: (body: GiftRequest) => call<CreatedGift>("/gifts", { method: "POST", body }),
  gift: (token: string) => call<GiftStatus>("/gift", { token }),
  openEnding: (token: string) => call<GiftStatus>("/gift/ending", { method: "POST", token }),
  replaceLink: (token: string, side: "A" | "B") =>
    call<{ token: string }>(`/gift/links/${side}`, { method: "POST", token }),
  deleteGift: (token: string) => call<undefined>("/gift", { method: "DELETE", token }),
  volume: (token: string) => call<OpenVolume>("/volume", { token }),
  progress: (token: string, chapters_read: number) =>
    call<OpenVolume>("/volume/progress", { method: "PUT", token, body: { chapters_read } }),
  together: (token: string) => call<Together>("/together", { token }),
  engines: () => call<EngineState[]>("/engines"),
  commission: (body: Commission) => call<{ key: string }>("/commissions", { method: "POST", body }),
  story: (token: string) => call<StoryPageData>("/story", { token }),
  relaunch: (token: string) => call<StoryPageData>("/story/relaunch", { method: "POST", token }),
  deleteStory: (token: string) => call<undefined>("/story", { method: "DELETE", token }),
};
