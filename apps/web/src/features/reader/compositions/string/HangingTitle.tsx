import { Fragment } from "react";

/** Each word hangs between its first and last letter, exactly as low as the note. */
export function HangingTitle({ text }: { text: string }) {
  return (
    <h2 aria-label={text}>
      {text.split(" ").map((word, w) => (
        <Fragment key={w}>
          {w > 0 && " "}
          <span className="word" aria-hidden="true">
            {[...word].map((letter, i, all) => {
              const bend = Math.sin((Math.PI * (i + 0.5)) / all.length);
              return (
                <span key={i} style={{ "--bend": bend.toFixed(3) } as React.CSSProperties}>
                  {letter}
                </span>
              );
            })}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
