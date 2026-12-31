import { createContext, useContext, useMemo } from "react";
import { Room } from "./room";

/** The pages of one scene share one string, so both volumes move together when they are side by side. */
export const SharedRoom = createContext<Room | undefined>(undefined);

/** Printed pages keep the drawing and lose everything that moves. */
export const OnPaper = createContext(false);

export function useRoom(base: number): Room {
  const shared = useContext(SharedRoom);
  const own = useMemo(() => new Room(base), [base]);
  return shared ?? own;
}
