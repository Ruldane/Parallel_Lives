import type { Chapter, Side, StoryCard } from "../../domain/types";
import { BagPage } from "./compositions/BagPage";
import { ClockPage } from "./compositions/ClockPage";
import { LetterPage } from "./compositions/LetterPage";
import { StringPage } from "./compositions/string/StringPage";

export type PageProps = { chapter: Chapter; side: Side; number: number };

const COMPOSITIONS = { letter: LetterPage, clocks: ClockPage, bag: BagPage, string: StringPage };

/** A story chooses the object the reader holds, not only its colors. */
export function ChapterPage({ story, ...page }: PageProps & { story: StoryCard }) {
  const Composition = COMPOSITIONS[story.presentation];
  return <Composition {...page} />;
}
