import { both, c, e, r, spin, times, type Double } from "./shapes";

const BLOCK = r(10, 11, 80, 83);
const EDGE = [18, 31, 44, 57, 70, 83].map((at) => at - 0.5);
const edges = (radius: number) =>
  EDGE.map((at) => c(at, 12, radius) + c(at, 88, radius) + c(12, at, radius) + c(88, at, radius)).join("");
const CRADLE = "M6 28C22 92 78 92 94 28C78 58 22 58 6 28Z";
const BOW = "M7 92V52A43 43 0 0 1 93 52V92H66V52A16 16 0 0 0 34 52V92Z";
const SPADE =
  "M50 3C60 22 92 36 92 59C92 78 66 82 56 67C56 82 60 90 67 97H33C40 90 44 82 44 67C34 82 8 78 8 59C8 36 40 22 50 3Z";
/** One ring of petals, each lying over the one before. */
const petals = (count: number, ring: number, size: number, start = 0) =>
  spin(count, "", c(50, 50 - ring, size), start).flatMap((petal) => [`ink${petal}`, `foil/2${petal}`]);
const HEAD = [`ink ${c(18, 22, 15)}${c(82, 22, 15)}`, `ink ${c(50, 55, 39)}`];

export const TIME_CHILDREN: Record<number, Double> = {
  41: {
    names: ["un calendrier", "une tablette de chocolat"],
    A: [
      `ink ${BLOCK}${r(27, 3, 6, 14)}${r(67, 3, 6, 14)}`,
      `foil ${r(17, 21, 66, 9)}`,
      `foil ${times(20, (i) => r(17 + (i % 5) * 14, 37 + Math.floor(i / 5) * 13.5, 10, 9)).join("")}`,
      `other ${r(45, 50.5, 10, 9)}${r(59, 50.5, 10, 9)}`,
    ],
    B: [
      `ink ${BLOCK}`,
      `foil/2 ${times(16, (i) => r(15 + (i % 4) * 18.4, 16 + Math.floor(i / 4) * 19, 14.6, 15)).join("")}`,
      `paper ${c(90, 10, 15)}${c(76, 7, 8)}${c(92, 27, 8)}`,
      "other M10 62L20 56L30 62L40 56L50 62L60 56L70 62L80 56L90 62V96H10Z",
    ],
  },
  42: {
    names: ["un timbre", "un petit-beurre"],
    A: [
      `ink ${r(12, 12, 76, 76)}`,
      `paper ${edges(4)}${c(12, 12, 4)}${c(88, 12, 4)}${c(12, 88, 4)}${c(88, 88, 4)}`,
      `foil ${r(24, 24, 52, 52)}`,
      "ink M50 28C58 36 59 46 58 58H42C41 46 42 36 50 28ZM42 50L34 62H42ZM58 50L66 62H58Z",
      "other M45 60H55L50 72Z",
    ],
    B: [
      `ink ${r(12, 12, 76, 76)}${edges(6.4)}`,
      `foil/2 ${r(23, 23, 54, 54)}`,
      `foil ${times(16, (i) => c(32 + (i % 4) * 12, 32 + Math.floor(i / 4) * 12, 2.2)).join("")}`,
    ],
  },
  43: {
    names: ["un sablier", "une bobine de fil"],
    A: [
      `ink ${r(18, 3, 64, 9)}${r(18, 88, 64, 9)}`,
      "ink M25 12H75C75 34 57 42 55 50C57 58 75 66 75 88H25C25 66 43 58 45 50C43 42 25 34 25 12Z",
      "foil M33 26H67C63 35 54 41 50 47C46 41 37 35 33 26ZM31 86C34 76 44 72 50 70C56 72 66 76 69 86Z",
      "foil/1.8 M50 46V71",
    ],
    B: [
      `ink ${r(18, 3, 64, 13)}${r(18, 84, 64, 13)}${r(28, 16, 44, 68)}`,
      `foil/2.2 ${times(8, (i) => `M28 ${27 + i * 7.4}L72 ${22 + i * 7.4}`).join("")}`,
      "other/2.8 M72 74C92 74 82 92 100 93",
    ],
  },
  44: {
    names: ["des rails", "une fermeture éclair"],
    A: [
      `ink/4.6 ${[10, 19, 30, 43, 58, 76, 96].map((y) => `M${46 - y * 0.41} ${y}H${54 + y * 0.41}`).join("")}`,
      "ink/6 M46 2L16 99M54 2L84 99",
    ],
    B: [
      ...both("ink", "M0 2H45L15 100H0Z"),
      `foil/4 ${[22, 32, 42, 52, 62, 72, 82, 92].map((y) => `M${46 - y * 0.31 - 3} ${y}h7M${54 + y * 0.31 + 3} ${y}h-7`).join("")}`,
      `other ${r(41, 0, 18, 15)}`,
      `other/4 ${e(50, 23, 5, 8)}`,
    ],
  },
  45: {
    names: ["un labyrinthe", "une rose"],
    A: [
      `ink/5 ${[43, 33, 23, 13].map((radius) => c(50, 50, radius)).join("")}`,
      `paper ${r(45, 88, 10, 10)}${r(45, 10, 10, 13)}${r(68, 45, 9, 10)}${r(45, 58, 10, 9)}`,
      "ink/5 M50 27V17M23 62L15 67M74 34L82 28",
      `other ${c(50, 50, 5)}`,
    ],
    B: [
      `ink ${c(50, 50, 45)}`,
      ...petals(5, 26, 18),
      ...petals(4, 15, 14, 40),
      ...petals(3, 6, 9, 20),
      `foil ${c(50, 50, 3)}`,
    ],
  },
  46: {
    names: ["une lune", "un hamac"],
    A: [
      `ink ${CRADLE}`,
      "ink/2.4 M42 72V100M58 72V100M42 80H58M42 88H58M42 96H58",
      `other ${c(50, 24, 3)}${c(32, 10, 2.4)}${c(68, 8, 2.4)}`,
      `foil/2 ${c(36, 60, 4)}${c(60, 66, 3)}`,
    ],
    B: [
      `ink ${CRADLE}`,
      `ink ${r(2, 6, 7, 93)}${r(91, 6, 7, 93)}`,
      `foil/1.6 ${times(6, (i) => `M${22 + i * 11} ${i % 5 ? 53 : 47}L${26 + i * 9.6} ${70 - Math.abs(i - 2.5) * 5}`).join("")}`,
      `other ${c(29, 41, 8)}`,
    ],
  },
  47: {
    names: ["un volcan", "une tente"],
    A: [
      "ink M37 32H63L97 96H3Z",
      "foil M39 32H61L68 52L59 46L53 66L46 47L35 54Z",
      `other ${c(49, 20, 8)}${c(60, 12, 7)}${c(45, 8, 6)}`,
    ],
    B: [
      "ink M50 20L97 96H3Z",
      "ink/3.4 M52 24L40 4M48 24L60 4",
      "foil M50 48L66 96H34Z",
      "ink/2.4 M50 48V96",
      "foil/2.4 M36 44H64",
    ],
  },
  48: {
    names: ["un ourson", "un réveil"],
    A: [
      ...HEAD,
      `foil ${c(18, 22, 7)}${c(82, 22, 7)}${c(35, 46, 4.4)}${c(65, 46, 4.4)}${e(50, 67, 17, 14)}`,
      `ink ${e(50, 61, 7, 5)}`,
      "ink/2.4 M50 64V70M42 72Q50 79 58 72",
    ],
    B: [
      ...HEAD,
      `paper ${c(50, 55, 31)}`,
      ...spin(4, "ink/3", "M50 25V30").map((mark) => mark),
      "ink/4.4 M50 56V34M50 56L65 63",
      "ink/7 M25 87L17 99M75 87L83 99",
      "ink/3.6 M50 16V5M41 5H59",
      "foil/2 M10 22A9 9 0 0 1 20 13M90 22A9 9 0 0 0 80 13",
    ],
  },
  49: {
    names: ["un arc-en-ciel", "un aimant"],
    A: [
      `ink ${BOW}`,
      "foil/3.4 M16 92V52A34 34 0 0 1 84 52V92M25 92V52A25 25 0 0 1 75 52V92",
      `other ${c(12, 90, 9)}${c(24, 87, 10)}${c(35, 91, 8)}${c(65, 91, 8)}${c(77, 87, 10)}${c(88, 90, 9)}`,
    ],
    B: [
      `ink ${BOW}`,
      `other ${r(7, 74, 27, 18)}${r(66, 74, 27, 18)}`,
      "other/3 M44 62L50 70L44 78L50 86M56 62L50 70M56 78L50 86",
    ],
  },
  50: {
    names: ["un as de pique", "un arbre"],
    A: [
      `ink ${SPADE}`,
      "foil/1.4 M30 56L42 40L56 48L68 34L76 60",
      `foil ${c(30, 56, 3)}${c(42, 40, 2.4)}${c(56, 48, 3.6)}${c(68, 40, 0.1)}${c(76, 60, 3)}${c(68, 34, 2.4)}`,
    ],
    B: [
      `ink ${SPADE}`,
      `ink ${r(10, 95, 80, 4)}`,
      "foil/2.6 M50 94V28M50 62L72 50M50 52L30 40M50 44L62 34",
      `other ${c(86, 14, 8)}`,
    ],
  },
};
