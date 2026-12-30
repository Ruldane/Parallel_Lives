// Hash routes: the same links work on a server and in the single-file edition.
// A private token stays after the #, which browsers never send.
import { useSyncExternalStore } from "react";

export type Route =
  | { page: "studio" | "library" | "preview" | "write" }
  | { page: "story" | "gift" | "read" | "together"; token: string };

const OPEN = { "": "studio", bibliotheque: "library", apercu: "preview", ecrire: "write" } as const;
const PRIVATE = { histoire: "story", cadeau: "gift", lire: "read", ensemble: "together" } as const;

export function parse(hash: string): Route {
  const [name = "", token = ""] = hash.replace(/^#\/?/, "").split("/");
  if (name in PRIVATE && /^[\w-]{20,100}$/.test(token))
    return { page: PRIVATE[name as keyof typeof PRIVATE], token };
  return { page: OPEN[name as keyof typeof OPEN] ?? "studio" };
}

function listen(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

export function useRoute(): Route {
  return parse(useSyncExternalStore(listen, () => window.location.hash));
}

export function go(path: string) {
  window.location.hash = `/${path}`;
  window.scrollTo({ top: 0, behavior: "instant" });
}

export function privateLink(page: "lire" | "cadeau" | "histoire", token: string): string {
  return `${window.location.origin}${window.location.pathname}#/${page}/${token}`;
}
