import { c, e, r, spin, spiral, times, type Double } from "./shapes";

const HALF = "M6 60A44 44 0 0 1 94 60Z";
const SMILE = "M5 34C13 88 87 88 95 34C80 58 20 58 5 34Z";
const DOME = "M14 70A36 40 0 0 1 86 70Z";
const CAT = "M17 8L38 25H62L83 8C91 40 87 76 50 79C13 76 9 40 17 8Z";
const TIERS = `${r(35, 18, 30, 22)}${r(22, 40, 56, 26)}${r(8, 66, 84, 29)}`;
const STEPS = "M4 96V82H18V70H32V58H46V46H60V34H74V22H96V96Z";

const windows = (count: number, y: number) =>
  times(count, (i) => r(50 - count * 7 + i * 14 + 3, y, 8, 11)).join("");

export const SEA_COMEDY: Record<number, Double> = {
  21: {
    names: ["un phare", "une tour d’échecs"],
    A: [
      "ink M38 34H62L69 92H31Z",
      `ink ${r(33, 28, 34, 6)}${r(39, 14, 22, 15)}${r(18, 91, 64, 7)}`,
      "ink M35 15L50 3L65 15Z",
      `foil ${r(44, 17, 12, 9)}`,
      "foil M36.5 48H63.5L65 60H35ZM33.6 72H66.4L68 84H32Z",
      "other/2.6 M31 19L4 9M31 24L4 31M69 19L96 9M69 24L96 31",
    ],
    B: [
      "ink M38 34H62L69 84H31Z",
      "ink M25 6H38V15H45V6H55V15H62V6H75V28H25Z",
      `ink ${r(30, 28, 40, 7)}${r(24, 82, 52, 7)}${r(17, 90, 66, 8)}`,
      "foil/2.4 M31 28H69M34 74H66",
    ],
  },
  22: {
    names: ["un coucher de soleil", "une orange"],
    A: [`ink ${HALF}`, "paper/2.6 M4 52H96M4 43H96M4 35H96", "ink/3.4 M3 69H97M14 78H86M27 87H73M41 96H59"],
    B: [
      `ink ${HALF}`,
      "foil M12 60A38 38 0 0 1 88 60Z",
      "ink M46 57H16A34 34 0 0 1 20 42ZM45 53L23 37A34 34 0 0 1 36 28ZM50 52L40 27A34 34 0 0 1 60 27ZM55 53L77 37A34 34 0 0 0 64 28ZM54 57H84A34 34 0 0 0 80 42Z",
      "other M50 68C54 76 58 79 58 84A8 8 0 0 1 42 84C42 79 46 76 50 68Z",
    ],
  },
  23: {
    names: ["une boussole", "un gouvernail"],
    A: [
      `ink ${c(50, 50, 45)}`,
      `paper ${c(50, 50, 37)}`,
      ...spin(8, "ink/2.6", "M50 15V21"),
      "ink@25 M50 18L59 50H41Z",
      "other@25 M50 82L59 50H41Z",
      `foil ${c(50, 50, 4)}`,
    ],
    B: [
      ...spin(8, "ink/4.6", "M50 50V4"),
      ...spin(8, "ink/7.5", "M50 4V12"),
      `ink/8 ${c(50, 50, 29)}`,
      `foil/1.8 ${c(50, 50, 29)}`,
      `ink ${c(50, 50, 11)}`,
      `other ${c(50, 50, 5)}`,
    ],
  },
  24: {
    names: ["un bateau en papier", "un chapeau en papier"],
    A: [
      "ink M50 10L74 54H26Z",
      "ink M2 48L30 54H70L98 48L78 86H22Z",
      "foil/2.2 M50 10V54M30 54L50 86L70 54",
      "other/3 M6 94Q16 88 26 94T46 94T66 94T86 94",
    ],
    B: ["ink M50 8L92 72H8Z", "ink M2 66H98L90 86H10Z", "foil/2.2 M50 8V66M2 66H98M28 66L50 40L72 66"],
  },
  25: {
    names: ["un coquillage", "un escalier"],
    A: [`ink ${c(50, 50, 45)}`, `foil/3 ${spiral(3, 3, 42)}`, ...spin(14, "foil/1.2", "M50 12Q54 19 50 25")],
    B: [
      `ink ${c(50, 50, 45)}`,
      ...spin(18, "foil/1.8", "M50 42V8"),
      `paper ${c(50, 50, 9)}`,
      `other/3 ${c(50, 50, 12)}`,
    ],
  },
  26: {
    names: ["une pièce montée", "un immeuble"],
    A: [
      `ink ${TIERS}`,
      "foil/3 M35 26Q40 33 45 26T55 26T65 26M22 48Q29 57 36 48T50 48T64 48T78 48M8 75Q18 86 29 75T50 75T71 75T92 75",
      `other ${c(44, 11, 6)}${c(56, 11, 6)}`,
    ],
    B: [
      `ink ${TIERS}`,
      `foil ${windows(2, 24)}${windows(3, 47)}${windows(5, 73)}`,
      "ink/2.4 M50 18V3M42 7H58",
    ],
  },
  27: {
    names: ["un croissant", "un sourire"],
    A: [
      `ink ${SMILE}`,
      "foil/2.8 M22 46L14 61M36 51L32 73M50 52V76M64 51L68 73M78 46L86 61",
      `ink ${c(30, 92, 2)}${c(47, 95, 1.6)}${c(66, 90, 2.4)}`,
    ],
    B: [
      `ink ${SMILE}`,
      "foil M13 43C30 61 70 61 87 43C85 51 81 57 76 60C60 67 40 67 24 60C19 57 15 51 13 43Z",
      `ink ${c(31, 18, 7)}${c(69, 18, 7)}`,
    ],
  },
  28: {
    names: ["une sonnette d’hôtel", "un chapeau melon"],
    A: [
      `ink ${DOME}`,
      `ink ${r(46, 18, 8, 16)}${e(50, 17, 10, 6)}${r(5, 75, 90, 10)}`,
      "foil/3.4 M26 62A26 28 0 0 1 43 41",
    ],
    B: [`ink ${DOME}`, "ink M1 68Q50 82 99 68Q92 88 50 88Q8 88 1 68Z", "foil M15.5 57H84.5L86 67H14Z"],
  },
  29: {
    names: ["un chat", "une tulipe"],
    A: [
      `ink ${CAT}`,
      `foil ${e(34, 45, 8, 6)}${e(66, 45, 8, 6)}`,
      `ink ${e(34, 45, 2, 5.4)}${e(66, 45, 2, 5.4)}`,
      "foil M45 57H55L50 63Z",
      "foil/1.4 M38 62L16 58M38 66L18 69M62 62L84 58M62 66L82 69",
      `other ${c(43, 89, 7)}${c(59, 89, 7)}`,
    ],
    B: [
      `ink ${CAT}`,
      "foil/2.4 M38 25C28 46 36 68 50 78C64 68 72 46 62 25",
      "ink/4.5 M50 78V100",
      "other M50 99C66 98 76 90 80 80C66 80 54 86 50 99Z",
    ],
  },
  30: {
    names: ["une raquette", "une poêle"],
    A: [
      `ink ${e(50, 34, 32, 32)}${r(44, 62, 12, 37)}`,
      `paper ${e(50, 34, 26, 26)}`,
      `ink/1.5 ${times(5, (i) => `M${34 + i * 8} 12V56M27 ${18 + i * 8}H73`).join("")}`,
      "foil/2 M44 80H56M44 87H56",
    ],
    B: [
      `ink ${e(50, 34, 32, 32)}${r(44, 62, 12, 37)}`,
      "paper M34 26C40 14 56 18 64 22C74 28 70 44 60 48C48 54 36 50 32 42C30 36 31 31 34 26Z",
      `other ${c(50, 33, 9)}`,
      `paper ${c(50, 92, 2.4)}`,
    ],
  },
  51: {
    names: ["un clavier de piano", "un escalier"],
    A: [
      `ink ${STEPS}`,
      `foil ${times(6, (i) => r(6 + i * 14, 84 - i * 12, 11, 10 + i * 12)).join("")}${r(90, 24, 4, 70)}`,
      `ink ${[0, 1, 3, 4].map((i) => r(14 + i * 14, 80 - i * 12, 7, 8 + i * 8)).join("")}`,
    ],
    B: [
      `ink ${STEPS}`,
      "foil/2.4 M4 82H18V70H32V58H46V46H60V34H74V22H96",
      "other/3.4 M8 56L78 -2",
      `other/1.8 ${times(5, (i) => `M${11 + i * 14} ${54 - i * 11.6}V${82 - i * 12}`).join("")}`,
    ],
  },
};
