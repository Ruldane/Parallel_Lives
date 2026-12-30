import { useState, type CSSProperties } from "react";
import { useStudio } from "../../app/studio-state";
import { renderVolume } from "../../domain/render";
import { sayTime } from "../../domain/time";
import type { Side, Story, Volume } from "../../domain/types";
import "./same-minute.css";

/** The scene where both books cross. It is the canon that knows which one. */
function sharedScene(story: Story): number {
  return (story.canon?.shared.scene ?? 1) - 1;
}

function Leaf({ volume, scene }: { volume: Volume; scene: number }) {
  const chapter = volume.chapters[scene];
  const lines = chapter?.blocks.filter((block) => block.kind === "text").slice(0, 2) ?? [];
  return (
    <div className={`leaf side-${volume.side}`}>
      <p className="leaf-name">
        {volume.narrator}
        {chapter?.time && <span>{sayTime(chapter.time)}</span>}
      </p>
      {lines.map((line, index) => (
        <p key={index}>{line.text}</p>
      ))}
    </div>
  );
}

function verdict(at: number, names: Record<Side, string>): string {
  if (at > 72) return `Avec le livre I seul, ${names.A} garde sa version.`;
  if (at < 28) return `Avec le livre II seul, ${names.B} garde sa version.`;
  return "Avec les deux livres, le même geste change de sens.";
}

/** Move the seam to cover one voice with the other. The text itself never moves. */
export function SameMinute() {
  const { story, personal } = useStudio();
  const [at, setAt] = useState(50);
  const scene = sharedScene(story);
  const said = verdict(at, { A: personal.a, B: personal.b });
  return (
    <section className="same-minute" style={{ "--at": `${at}%` } as CSSProperties}>
      <h2>La même minute</h2>
      <p className="lead">{story.event}</p>
      <div className="stage">
        <Leaf volume={renderVolume(story, personal, "A")} scene={scene} />
        <Leaf volume={renderVolume(story, personal, "B")} scene={scene} />
        <div className="stage-seam" aria-hidden="true">
          <i />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={at}
          aria-label="Déplacer la pliure entre les deux livres"
          aria-valuetext={said}
          onChange={(event) => setAt(Number(event.target.value))}
        />
      </div>
      <p className="verdict">{said}</p>
    </section>
  );
}
