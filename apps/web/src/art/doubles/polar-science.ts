import { both, c, e, r, spin, times, type Double } from "./shapes";

const ALMOND = "M3 50C22 14 78 14 97 50C78 86 22 86 3 50Z";
const PLATE = "M18 2H82V98H18Z";
const BULB = "M50 4C74 4 87 22 87 41C87 59 68 65 64 78H36C32 65 13 59 13 41C13 22 26 4 50 4Z";

export const POLAR_SCIENCE: Record<number, Double> = {
  11: {
    names: ["une valise", "un appareil photo"],
    A: [
      "ink/6 M35 26V13H65V26",
      `ink ${r(6, 25, 88, 62)}`,
      `foil ${r(19, 25, 5, 62)}${r(76, 25, 5, 62)}${r(43, 50, 14, 9)}`,
    ],
    B: [
      "ink M33 26L40 11H60L67 26Z",
      `ink ${r(6, 25, 88, 62)}`,
      `foil ${c(50, 56, 24)}`,
      `ink ${c(50, 56, 18)}`,
      `foil/2 ${c(50, 56, 10)}`,
      `foil ${r(76, 33, 11, 7)}`,
    ],
  },
  12: {
    names: ["une serrure", "un inconnu"],
    A: [
      `ink ${PLATE}`,
      `paper ${c(50, 38, 15)}`,
      "paper M44 46L35 80H65L56 46Z",
      `foil ${c(50, 11, 3)}${c(50, 90, 3)}`,
    ],
    B: [
      `ink ${PLATE}`,
      "paper M34 82H66L78 98H22Z",
      `foil ${c(50, 38, 13)}`,
      "foil M44 48L34 82H66L56 48Z",
      `foil ${r(32, 29, 36, 4)}${r(40, 15, 20, 15)}`,
      "ink/2 M50 58V82",
    ],
  },
  13: {
    names: ["un verre", "deux visages"],
    A: [
      "ink M28 5H72C74 36 67 53 55 55V86H71V95H29V86H45V55C33 53 26 36 28 5Z",
      "foil M33 25H67C66 40 60 47 50 47C40 47 34 40 33 25Z",
    ],
    B: both(
      "ink",
      "M0 3H25C31 12 33 21 31 28L43 43C44 46 41 47 38 48L41 53L37 56L40 61C39 68 34 69 28 69C26 78 30 89 37 98H0Z",
    ),
  },
  14: {
    names: ["un journal", "un immeuble"],
    A: [
      `ink ${r(13, 5, 74, 90)}`,
      `foil ${r(21, 13, 58, 13)}${r(52, 35, 27, 23)}`,
      `foil/2.4 ${times(8, (i) => `M21 ${36 + i * 7}H46`).join("")}${times(3, (i) => `M52 ${68 + i * 8}H79`).join("")}`,
    ],
    B: [
      `ink ${r(13, 5, 74, 90)}`,
      `foil ${times(16, (i) => (i === 6 ? "" : r(21 + (i % 4) * 16, 14 + Math.floor(i / 4) * 16, 10, 10))).join("")}`,
      `other ${r(53, 30, 10, 10)}`,
      `foil ${r(42, 79, 16, 16)}`,
    ],
  },
  15: {
    names: ["une barque", "un œil"],
    A: [
      `ink ${ALMOND}`,
      `foil/2.4*0.82 ${ALMOND}`,
      `foil ${r(30, 30, 6, 40)}${r(47, 27, 6, 46)}${r(66, 31, 6, 38)}`,
      "ink/2.8 M58 30L70 6M58 70L70 94",
      "other/7 M68 10L72 2M68 90L72 98",
    ],
    B: [`ink ${ALMOND}`, `paper*0.87 ${ALMOND}`, `ink ${c(50, 50, 22)}`, `foil ${c(50, 50, 9)}`],
  },
  16: {
    names: ["une ampoule", "une montgolfière"],
    A: [
      `ink ${BULB}`,
      "foil/2.8 M42 76L36 44L45 54L50 42L55 54L64 44L58 76",
      `ink ${r(37, 81, 26, 5)}${r(39, 88, 22, 5)}${r(44, 95, 12, 4)}`,
    ],
    B: [
      `ink ${BULB}`,
      "foil/2.6 M50 5C32 20 32 58 44 78M50 5C68 20 68 58 56 78M50 5V78",
      "ink/1.8 M37 78L42 88M63 78L58 88",
      `other ${r(40, 87, 20, 12)}`,
    ],
  },
  17: {
    names: ["des orbites", "des pétales"],
    A: [
      ...times(3, (i) => `ink/3.4@${i * 60} ${e(50, 50, 46, 17)}`),
      `ink ${c(50, 50, 11)}`,
      `other ${c(96, 50, 4.5)}${c(27, 10, 4.5)}`,
    ],
    B: [
      ...times(3, (i) => `ink@${i * 60} ${e(50, 50, 46, 17)}`),
      ...spin(6, "foil/1.8", "M66 50H88"),
      `foil ${c(50, 50, 14)}`,
      `other ${c(50, 50, 8)}`,
    ],
  },
  18: {
    names: ["un distributeur", "une boule à neige"],
    A: [
      `ink ${c(50, 40, 37)}`,
      `paper ${c(50, 40, 31)}`,
      `ink ${c(36, 58, 7)}${c(64, 58, 7)}${c(43, 45, 7)}${c(66, 42, 6)}`,
      `other ${c(50, 61, 7)}${c(57, 47, 7)}${c(31, 44, 6)}`,
      "ink M26 73H74L84 98H16Z",
      `foil ${c(50, 85, 6)}`,
    ],
    B: [
      `ink ${c(50, 40, 37)}`,
      `paper ${c(50, 40, 31)}`,
      "other M35 62V44L50 30L65 44V62Z",
      "ink M22 54Q50 62 78 54A31 31 0 0 1 22 54Z",
      `ink ${c(31, 32, 2.2)}${c(42, 21, 2.2)}${c(60, 19, 2.2)}${c(71, 34, 2.2)}${c(28, 45, 2.2)}`,
      "ink M26 73H74L84 98H16Z",
      "foil/2.4 M27 84H73",
    ],
  },
  19: {
    names: ["Saturne", "une toupie"],
    A: [
      `ink/8@-18 ${e(50, 50, 45, 13)}`,
      `ink ${c(50, 50, 29)}`,
      `foil/2.4@-18 ${e(50, 50, 45, 13)}`,
      "ink@-18 M21 50A29 29 0 0 1 79 50Z",
    ],
    B: [
      `ink@-18 ${r(46, 8, 8, 30)}`,
      `ink@-18 ${e(50, 46, 47, 14)}`,
      "ink@-18 M12 52C30 66 44 72 50 98C56 72 70 66 88 52Z",
      `foil/2.4@-18 ${e(50, 45, 36, 9)}`,
      `other@-18 ${e(50, 8, 8, 5)}`,
    ],
  },
  20: {
    names: ["un hublot", "un objectif"],
    A: [
      `ink ${c(50, 50, 45)}`,
      ...spin(12, "foil", c(50, 11, 2.4)),
      `paper ${c(50, 50, 30)}`,
      `ink ${c(60, 60, 11)}`,
      `other ${c(39, 41, 3)}${c(56, 33, 2)}${c(33, 58, 2)}`,
    ],
    B: [
      `ink ${c(50, 50, 45)}`,
      "paper M50 28L69 39V61L50 72L31 61V39Z",
      ...spin(6, "foil/2.4", "M50 28L88 50"),
    ],
  },
};
