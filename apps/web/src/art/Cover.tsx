import type { CSSProperties } from "react";
import type { Side, StoryCard } from "../domain/types";
import { numeral, pigments } from "./collections";
import { Emblem } from "./Emblem";
import { namesOf } from "./doubles";
import { FoilString } from "./FoilString";
import { Stamp } from "./Stamp";
import "./cover.css";

export function inksOf(story: StoryCard): { A: string; B: string; foil: string } {
  if (story.cover) return { A: story.cover.ink_a, B: story.cover.ink_b, foil: story.cover.foil };
  const [A, B, foil] = pigments[story.collection] ?? ["#152e2d", "#742f3c", "#efd398"];
  return { A, B, foil };
}

/** A public story shows its own double picture. A private one has none and keeps the medallion of its collection. */
function Picture({ story, side }: { story: StoryCard; side: Side }) {
  if (story.id && namesOf(story.id)) return <Stamp id={story.id} side={side} />;
  return <Emblem genre={story.collection} side={side === "A" ? 0 : 1} id={7} />;
}

export function Cover({ story, name, side }: { story: StoryCard; name: string; side: Side }) {
  const inks = inksOf(story);
  const strung = story.presentation === "string";
  const style = {
    "--cover": inks[side],
    "--foil": inks.foil,
    "--twin": inks[side === "A" ? "B" : "A"],
  } as CSSProperties;
  return (
    <div
      className={`cover theme${story.collection} side-${side}${strung ? " strung" : ""}`}
      style={style}
      data-testid={`cover-${side}`}
    >
      {strung && <FoilString side={side} />}
      <div className="gilding">
        <div className="folio">PARALLEL LIVES · {numeral[story.collection]}</div>
        <div className="stamp">
          <Picture story={story} side={side} />
        </div>
        <div className={story.title.length > 20 ? "title long" : "title"}>{story.title}</div>
        <div className="line" aria-hidden="true">
          <i />✦<i />
        </div>
        <div className="narrator">{name}</div>
        <div className="volume">VOLUME {side === "A" ? "I" : "II"}</div>
      </div>
    </div>
  );
}
