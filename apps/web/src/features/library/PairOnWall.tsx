import { useMemo } from "react";
import { namesOf } from "../../art/doubles";
import { COLLECTIONS } from "../../domain/catalog";
import { card } from "../../domain/render";
import type { Story } from "../../domain/types";
import { DoublePicture } from "./DoublePicture";

type Props = { story: Story; complete: boolean; current: boolean; onOpen: () => void };

export function PairOnWall({ story, complete, current, onOpen }: Props) {
  const picture = useMemo(() => card(story), [story]);
  const names = namesOf(story.id ?? null);
  return (
    <li className={complete ? "complete" : undefined}>
      <button className="pair" onClick={onOpen} aria-current={current || undefined}>
        <DoublePicture story={picture} large={complete} />
        <span className="pair-text">
          <strong>{story.title}</strong>
          <span className="genre">
            {COLLECTIONS[story.collection]}
            {complete && <b>Nouvelle complète</b>}
          </span>
          <span>{story.event}</span>
          {names && (
            <span className="two-sights">
              <i>{names[0]}</i> <i>{names[1]}</i>
            </span>
          )}
        </span>
      </button>
    </li>
  );
}
