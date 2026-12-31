import type { CSSProperties } from "react";
import type { Side, StoryCard } from "../domain/types";
import { numeral, pigments } from "./collections";
import { Emblem } from "./Emblem";
import { FoilString } from "./FoilString";
import "./cover.css";

export function inksOf(story: StoryCard): { A: string; B: string; foil: string } {
  if (story.cover) return { A: story.cover.ink_a, B: story.cover.ink_b, foil: story.cover.foil };
  const [A, B, foil] = pigments[story.collection] ?? ["#152e2d", "#742f3c", "#efd398"];
  return { A, B, foil };
}

export function Cover({ story, name, side }: { story: StoryCard; name: string; side: Side }) {
  const inks = inksOf(story);
  const strung = story.presentation === "string";
  const style = { "--cover": inks[side], "--foil": inks.foil } as CSSProperties;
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
          {!strung && <Emblem genre={story.collection} side={side === "A" ? 0 : 1} id={story.id ?? 7} />}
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
