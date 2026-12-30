# The fold

## One idea

A book has a place where its two halves meet. Here the two halves are two people. The whole interface is divided by one vertical seam, and **its position always says whose side you are on**.

| Moment | Seam | Meaning |
|---|---|---|
| Studio | in the middle, can be dragged | the same minute, readable from either side |
| Reading volume I | far right | a sliver of the other color stays visible: another book exists |
| Reading volume II | far left | the same, mirrored |
| Waiting | same place, dashed | the other reader has not finished |
| Together | in the middle, brass | both truths on the same line |

Position, not decoration: nothing else on the page is allowed to use a vertical split.

## Tokens

| Role | Value | Use |
|---|---|---|
| `--a-ink` / `--a-tint` | `#123B37` / `#D3E3DB` | volume I, always |
| `--b-ink` / `--b-tint` | `#6A2135` / `#F1D6D4` | volume II, always |
| `--ink` | `#1B1A22` | text that belongs to nobody |
| `--leaf` | `#FEFDFB` | a page that can be read |
| `--brass` | `#A87B23` | the seam and nothing else |

Type: **Cormorant Garamond** for titles and covers, **Ysabeau** for the interface (a sans drawn on the same Garamond skeleton by the same designer), **Lora** for long reading.

## One composition per novella

A story changes the object you hold, not only its colors.

**La Valse des heures, two clocks.** Each page carries a clock face. In volume I it is the ballroom clock and it stops at 23:00. In volume II it is the railway clock and it keeps going. Alone, each clock looks normal. Side by side they disagree, and that is the ending.

**Le Dernier Croissant, a torn bag.** The page is half of a paper bag with one torn edge: right for volume I, left for volume II. The couple's own sentence was written on the bag, so each book holds half of every line. Nobody can read it alone.

Two compositions were considered for the second one:

| | Torn bag (built) | Complaints register (rejected) |
|---|---|---|
| Object | half a paper bag | a ruled form with two statements |
| Reveal | the edges join, the sentence appears | the clerk's conclusion |
| Role of the personal detail | it is the thing that tears | it is quoted |
| In grayscale, next to La Valse | no frame, broken edge, heavy sans titles | ruled page, close to a letter |

The register would have been a new coat of paint on the letter. The bag makes the buyer's sentence necessary to the plot.

## Rules

- The reading column never moves between two pages.
- Every drag has a keyboard equivalent. Reduced motion removes the slide and keeps the position.
- Below 860 px the parallel view stacks the two voices, minute by minute.
