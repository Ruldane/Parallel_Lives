# The fold

## One idea

A book has a place where its two halves meet. Here the two halves are two people. The whole interface is divided by one vertical seam, and **its position always says whose side you are on**.

| Moment | Seam | Meaning |
|---|---|---|
| Studio | in the middle, made of pleated paper, then of brass | the same minute, readable from either side |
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
| `--brass` | `#A87B23` | the seam, and the place of the reader in front of it |

Type: **Cormorant Garamond** for titles and covers, **Ysabeau** for the interface (a sans drawn on the same Garamond skeleton by the same designer), **Lora** for long reading.

## One paper, two pictures

The home page and the library are made of pleated paper. Each pleat has a face turned to the left and a face turned to the right, and a different picture is printed on each. From the left there is a clock. From the right, with the same outline, there is a train wheel. **Nobody changed the picture: the reader moved.** This is the promise of the product, understood without a sentence.

- **The outline is shared.** Every story of the library has its own pair: a ribbon and a butterfly, a lighthouse and a chess tower, a croissant and a smile. The drawings live in `apps/web/src/art/doubles`, and a test checks that no pair is used twice.
- **In front of the middle**, the sheet curves around the reader: the left half shows volume I, the right half volume II, and the two halves form one object. The headline is printed the same way. The sentence that says what each person sees can only be read from one side.
- **The library is a wall.** Each picture turns by its own angle when the reader walks past, so a wave crosses the wall. The three complete novellas hang larger.
- **The reader is the brass mark** on the ground line, seen from above.

A mouse moves the reader. A finger or the keyboard uses the slider, and on a phone a picture also turns as it climbs the screen. With reduced motion nothing follows the mouse, and the slider changes the picture at once. The home page walks past the sheet once, then stops. A picture out of sight gives its memory back.

**The covers carry the same pair.** On paper nothing can turn, so each book keeps its own picture, whole, cut in gold leaf. The cloth shows through the holes. On many covers one small part is not gold. It has the color of the other book, the only sign that another one exists. A private story has no picture of its own, so it keeps the medallion of its collection.

| | One whole picture per book (built) | One picture cut by the fold (rejected) |
|---|---|---|
| A single book | a clock | half a clock against the edge |
| Both books | the same outline, two objects | one object, already seen on the home page |
| Pairs that share an outline by contrast, such as a glass and two faces | readable | broken |
| Frames and titles | free | crossed |

For the home page, two openings were compared:

| | Pleated paper (built) | Two covers side by side (first version, moved below) |
|---|---|---|
| First thing seen | one object that is two things | two books with the same picture |
| The idea is | done by the reader | written in the headline |
| 51 stories | 51 different pairs | 10 color pairs, repeated |
| In grayscale | two objects, still different | two covers, nearly the same |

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

**Le La du quatrième, a note you can see.** The page is an instrument. A tuning key holds 52 threads, drawn from the harmonics of a piano string. A true note is one clean wave. A flat one is several waves that disagree, which is also what a tuner listens for. The threads run off the paper, cross the tinted margin and stop at the fold.

- **Hear it.** A touch plays the la, true or flat, made of sine waves in the browser. Nothing is loaded and nothing plays by itself.
- **Turn it.** The key can be dragged or moved with the arrows. The threads tangle, and the title sags, because each word hangs like a string.
- **The secret.** A moment after the last turn, the note goes back to where it was. In a single volume nobody knows why. Side by side, the other key is seen turning. This is the plot, and the reader finds it with their hands.
- **The covers** hold one gold drawing, half on each book, above the keyboard and the staircase of the double picture.

Only odd harmonics are used. They are level in the middle of the string, so the two halves are always one curve. Paper keeps the drawing at rest. Reduced motion keeps the sound and the new position, without the movement.

| | The note (built) | One plain string (first version, replaced) | Keyboard (rejected) |
|---|---|---|---|
| Object | half a drawn note and its key | half a line and its key | a column of piano keys |
| Reveal | the other key turns, the drawing closes | there is a key at each end | none |
| In grayscale, next to the others | a large woven shape that leaves the page | a letter with a line on top | a second vertical split, which the fold forbids |

## Every story has its own writing

A new subject is not a new story. `voice.form` says how each narrator tells it, the plan is refused without it, and `content/prompts/guide.md` lists the manners already used.

## Rules

- The reading column never moves between two pages.
- Every drag has a keyboard equivalent. Reduced motion removes the slide and keeps the position.
- Below 860 px the parallel view stacks the two voices, minute by minute.
