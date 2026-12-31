import type { ReactNode } from "react";
import { PITCH } from "../../../../art/note";
import type { Chapter } from "../../../../domain/types";
import { SharedRoom, useRoom } from "./useRoom";

/** Gives both pages of a scene the same string. Other compositions ignore it. */
export function SharedScene({ chapter, children }: { chapter: Chapter; children: ReactNode }) {
  const room = useRoom(PITCH[chapter.mark ?? ""] ?? 0);
  return <SharedRoom value={room}>{children}</SharedRoom>;
}
