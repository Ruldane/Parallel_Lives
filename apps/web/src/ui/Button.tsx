import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  look?: "plain" | "strong" | "danger" | "link";
  busy?: boolean;
};

/** A busy button keeps the focus and ignores a second press. */
export function Button({ look = "plain", busy = false, type = "button", onClick, ...rest }: Props) {
  const className = look === "link" ? "link" : look === "plain" ? "button" : `button ${look}`;
  return (
    <button
      {...rest}
      type={type}
      className={className}
      aria-disabled={busy || undefined}
      onClick={(event) => (busy ? event.preventDefault() : onClick?.(event))}
    />
  );
}
