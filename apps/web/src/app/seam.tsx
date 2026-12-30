// The seam is the only vertical split of the interface. Its position says whose side you are on.
import { createContext, use, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import type { Side } from "../domain/types";

export type Seam = { at: number; kind: "hidden" | "solid" | "waiting" | "joined" };

export const HIDDEN: Seam = { at: 50, kind: "hidden" };
export const OPEN: Seam = { at: 50, kind: "solid" };
export const JOINED: Seam = { at: 50, kind: "joined" };

export function sideSeam(side: Side, waiting = false): Seam {
  return { at: side === "A" ? 93 : 7, kind: waiting ? "waiting" : "solid" };
}

const Context = createContext<{ seam: Seam; setSeam: (seam: Seam) => void } | null>(null);

export function SeamProvider({ children }: { children: ReactNode }) {
  const [seam, setSeam] = useState<Seam>(OPEN);
  const value = useMemo(() => ({ seam, setSeam }), [seam]);
  return <Context value={value}>{children}</Context>;
}

export function useSeam() {
  const value = use(Context);
  if (!value) throw new Error("useSeam needs SeamProvider");
  return value;
}

/** Each screen declares where the seam stands while it is shown. */
export function usePlaceSeam({ at, kind }: Seam) {
  const { setSeam } = useSeam();
  useLayoutEffect(() => setSeam({ at, kind }), [at, kind, setSeam]);
}
