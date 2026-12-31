import type { Rendered, Side, Volume } from "../../domain/types";
import { ClockFace } from "./compositions/ClockFace";
import { HalfString } from "./compositions/HalfString";
import { tornEdge } from "./compositions/tear";
import { TornHalf } from "./compositions/TornHalf";

function lastClock(volume: Volume) {
  return volume.chapters.at(-1)?.clock;
}

function TwoClocks({ A, B }: { A: Volume; B: Volume }) {
  const [left, right] = [lastClock(A), lastClock(B)];
  if (!left || !right) return null;
  return (
    <div className="joined clocks-pair">
      <ClockFace face={left} />
      <ClockFace face={right} />
    </div>
  );
}

function tornLines(volume: Volume): string[] {
  return volume.chapters.flatMap((c) => c.blocks).find((b) => b.kind === "torn")?.lines ?? [];
}

/** The two halves slide together. Every line becomes readable at the tear. */
function JoinedBag({ A, B }: { A: Volume; B: Volume }) {
  const halves: [Side, Volume][] = [
    ["A", A],
    ["B", B],
  ];
  return (
    <div className="joined bag-pair" aria-hidden="true">
      {halves.map(([side, volume]) => (
        <div key={side} className={`bag half-${side}`} style={{ clipPath: tornEdge(side, 0.5) }}>
          <TornHalf lines={tornLines(volume)} side={side} />
        </div>
      ))}
    </div>
  );
}

/** The whole string, seen for the first time: two keys were turning it. */
function WholeString() {
  return (
    <div className="joined string-pair">
      <HalfString side="A" pitch="un peu bas" />
      <HalfString side="B" pitch="un peu bas" />
    </div>
  );
}

/** The joined bag already shows the phrase, so its plain copy is kept for screen readers only. */
function classOf(block: Rendered, bag: boolean): string | undefined {
  if (block.kind !== "quote") return undefined;
  return bag ? "sr-only" : "own-words";
}

export function Coda({ A, B, coda }: { A: Volume; B: Volume; coda: Rendered[] }) {
  const look = A.story.presentation;
  return (
    <section className="coda" aria-label="Fin commune" data-testid="coda">
      {look === "clocks" && <TwoClocks A={A} B={B} />}
      {look === "bag" && <JoinedBag A={A} B={B} />}
      {look === "string" && <WholeString />}
      {coda.map((block, index) => (
        <p key={index} className={classOf(block, look === "bag")}>
          {block.text}
        </p>
      ))}
    </section>
  );
}
