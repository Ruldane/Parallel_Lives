import type { ReactNode } from "react";
function many(n: number, fn: (i: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => <g key={i}>{fn(i)}</g>);
}
function turn(angle: number, child: ReactNode) {
  return <g transform={"rotate(" + angle + " 120 111)"}>{child}</g>;
}
function medallion() {
  return (
    <>
      <circle cx="120" cy="111" r="95" />
      <circle cx="120" cy="111" r="89" />
      {many(96, (i) => turn(i * 3.75, <path d={i % 8 ? "M120 18v4" : "M120 18v9"} />))}
    </>
  );
}
function city(n: number) {
  return (
    <>
      {medallion()}
      {many(27, (i) => turn(206 + i * 4.9, <path d="M120 54V35" opacity=".8" />))}
      <circle cx="120" cy="111" r="42" strokeWidth="1.5" />
      <circle cx="120" cy="111" r="38" />
      <path d="M120 74V111L146 96" strokeWidth="3" />
      {many(11, (i) => {
        const h = 32 + ((i * 83 + n * 37) % 24);
        return (
          <g transform={"translate(" + (31 + 16 * i) + " 0)"}>
            <path d={"M0 164v-" + h + "l8 -13l8 13V164Z"} fill="var(--cover)" />
            {many(3, (k) => (
              <path d={"M6 " + (170 - h + k * 11) + "v4m5 -4v4"} strokeWidth="2" />
            ))}
          </g>
        );
      })}
      <path d="M34 166H207M48 171H192M63 176H177" />
      <path d="M64 164V98L76 54L88 98V164ZM152 164V109L164 79L176 109V164Z" fill="var(--cover)" />
      {many(5, (i) => (
        <path d={"M70 " + (111 + i * 10) + "h11m77 2h11"} />
      ))}
    </>
  );
}
const designs = [
  (n: number) => city(n),
  () => (
    <>
      <path d="M22 170L91 56L151 161M102 154L149 86L216 170ZM72 170L119 97L176 170Z" />
      {many(8, (i) => (
        <path d={"M" + (22 + i * 5) + " " + (176 + i * 4) + "h" + (194 - i * 10)} />
      ))}
      <circle cx="64" cy="51" r="19" />
      <circle cx="163" cy="42" r="30" />
      <circle cx="153" cy="36" r="21" />
    </>
  ),
  () => (
    <>
      {many(9, (i) => (
        <ellipse
          transform="rotate(-25 120 111)"
          cx="120"
          cy={112 + i * 2}
          rx={83 - i * 7}
          ry={95 - i * 8}
          strokeDasharray="84 5 100 8"
        />
      ))}
      <path d="M22 111H220M120 4V215" />
      <circle cx="120" cy="111" r="5" fill="currentColor" />
    </>
  ),
  () => (
    <>
      <circle cx="120" cy="111" r="61" />
      {many(6, (i) => turn(-28, <ellipse cx="120" cy="111" rx={124 - i * 4} ry={29 - i * 3} />))}
      <circle cx="52" cy="42" r="15" fill="currentColor" />
      <circle cx="198" cy="192" r="7" />
    </>
  ),
  () => (
    <>
      {many(9, (i) => (
        <path d={"M14 " + (141 + i * 7) + "q17 -12 35 0t35 0t35 0t35 0t35 0t35 0"} />
      ))}
      <path d="M88 141L108 54H133L151 141M99 54H141L119 27ZM111 72H130M105 99H137M95 121H144M106 52L10 15M132 52L228 18" />
      <circle cx="179" cy="72" r="26" />
    </>
  ),
  () => (
    <>
      {many(2, (i) => (
        <g transform={"translate(" + (19 + 98 * i) + " " + (84 - i * 15) + ")"}>
          <path
            d="M0 14H72Q72 74 36 74Q0 74 0 14ZM72 22Q117 26 65 52M-7 78H85M26 0q20 -19 0 -29t0 -28M39 0q20 -19 0 -29t0 -28"
            strokeWidth="2.4"
          />
        </g>
      ))}
      <path d="M18 178H219M48 185H190" />
    </>
  ),
  () => (
    <>
      {many(8, (i) => (
        <ellipse cx="120" cy="111" rx={99 - i * 8} ry={90 - i * 9} strokeDasharray="221 5" />
      ))}
      <path d="M120 212V74M120 140L63 83M120 109L164 65M120 167L172 119" strokeWidth="4" />
    </>
  ),
  () => (
    <>
      {many(5, (i) => (
        <path
          d={
            "M" +
            (42 + i * 9) +
            " 188V99Q" +
            (42 + i * 9) +
            " 45 120 " +
            (13 + i * 11) +
            "Q" +
            (198 - i * 9) +
            " 45 " +
            (198 - i * 9) +
            " 99V188Z"
          }
        />
      ))}
      <circle cx="120" cy="104" r="31" />
      <path d="M120 61V188M79 131H161M25 199H215" />
    </>
  ),
  () => (
    <>
      {medallion()}
      {many(10, (i) =>
        turn(i * 27, <rect x={50 + i * 5} y={41 + i * 5} width={140 - i * 10} height={140 - i * 10} />),
      )}
      <path d="M120 42V111H162" strokeWidth="4" />
    </>
  ),
  () => (
    <>
      <path d="M15 44L79 20L158 44L226 20V177L158 204L79 177L15 204ZM79 20V177M158 44V204" />
      <path d="M41 168C25 43 202 223 125 99S190 95 192 62" strokeDasharray="6 4" strokeWidth="3" />
      <path d="M172 43L207 78M172 78L207 43" strokeWidth="5" />
    </>
  ),
];
export function Emblem({ genre, side, id }: { genre: number; side: number; id: number }) {
  return (
    <svg viewBox="0 0 240 222" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15">
      <g transform={side ? "translate(240 0) scale(-1 1)" : ""}>
        {designs[genre]?.(id)}
        {many(27, (i) => (
          <circle
            cx={12 + ((i * 109 + 11 * id) % 215)}
            cy={8 + ((i * 43 + 7 * id) % 194)}
            r={i % 4 ? 0.7 : 1.55}
            stroke="none"
            fill="currentColor"
          />
        ))}
      </g>
    </svg>
  );
}
