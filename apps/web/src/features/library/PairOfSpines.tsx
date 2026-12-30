import type { CSSProperties } from "react";
import { inksOf } from "../../art/Cover";
import { COLLECTIONS } from "../../domain/catalog";
import { card } from "../../domain/render";
import type { Story } from "../../domain/types";

type Props = { story: Story; complete: boolean; current: boolean; onOpen: () => void };

export function PairOfSpines({ story, complete, current, onOpen }: Props) {
  const inks = inksOf(card(story));
  const style = { "--one": inks.A, "--two": inks.B, "--foil": inks.foil } as CSSProperties;
  return (
    <li style={style}>
      <button className="pair" onClick={onOpen} aria-current={current || undefined}>
        <span className="spines" aria-hidden="true">
          <i>I</i>
          <i>II</i>
        </span>
        <span className="pair-text">
          <strong>{story.title}</strong>
          <span className="genre">
            {COLLECTIONS[story.collection]}
            {complete && <b>Nouvelle complète</b>}
          </span>
          <span>{story.event}</span>
        </span>
      </button>
    </li>
  );
}
