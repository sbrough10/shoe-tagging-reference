/** Transcribed from spec.md size tables. */

export type AgeCategory = "Adult" | "Boys" | "Girls";

export interface SizedRow {
  /** European sizes for this row. */
  eu: number[];
  /** US size on the male side (absent only if never listed). */
  maleUs?: number;
  maleCategory?: AgeCategory;
  /** US size(s) on the female side. */
  femaleUs: number[];
  femaleCategory?: AgeCategory;
}

export const SIZED_ROWS: SizedRow[] = [
  { eu: [51, 51.5], maleUs: 17, maleCategory: "Adult", femaleUs: [] },
  { eu: [50, 50.5], maleUs: 16, maleCategory: "Adult", femaleUs: [] },
  { eu: [49, 49.5], maleUs: 15, maleCategory: "Adult", femaleUs: [] },
  {
    eu: [48, 48.5],
    maleUs: 14,
    maleCategory: "Adult",
    femaleUs: [15],
    femaleCategory: "Adult",
  },
  {
    eu: [47, 47.5],
    maleUs: 13,
    maleCategory: "Adult",
    femaleUs: [14],
    femaleCategory: "Adult",
  },
  {
    eu: [46.5],
    maleUs: 12.5,
    maleCategory: "Adult",
    femaleUs: [14],
    femaleCategory: "Adult",
  },
  {
    eu: [46],
    maleUs: 12,
    maleCategory: "Adult",
    femaleUs: [13],
    femaleCategory: "Adult",
  },
  {
    eu: [45, 45.5],
    maleUs: 11.5,
    maleCategory: "Adult",
    femaleUs: [13],
    femaleCategory: "Adult",
  },
  {
    eu: [44.5],
    maleUs: 11,
    maleCategory: "Adult",
    femaleUs: [12.5],
    femaleCategory: "Adult",
  },
  {
    eu: [44],
    maleUs: 10.5,
    maleCategory: "Adult",
    femaleUs: [12],
    femaleCategory: "Adult",
  },
  {
    eu: [43.5],
    maleUs: 10,
    maleCategory: "Adult",
    femaleUs: [11.5],
    femaleCategory: "Adult",
  },
  {
    eu: [43],
    maleUs: 9.5,
    maleCategory: "Adult",
    femaleUs: [11],
    femaleCategory: "Adult",
  },
  {
    eu: [42.5],
    maleUs: 9,
    maleCategory: "Adult",
    femaleUs: [10.5],
    femaleCategory: "Adult",
  },
  {
    eu: [42],
    maleUs: 8.5,
    maleCategory: "Adult",
    femaleUs: [10],
    femaleCategory: "Adult",
  },
  {
    eu: [41, 41.5],
    maleUs: 8,
    maleCategory: "Adult",
    femaleUs: [9.5],
    femaleCategory: "Adult",
  },
  {
    eu: [40, 40.5],
    maleUs: 7.5,
    maleCategory: "Adult",
    femaleUs: [9],
    femaleCategory: "Adult",
  },
  {
    eu: [39, 39.5],
    maleUs: 7,
    maleCategory: "Adult",
    femaleUs: [8.5],
    femaleCategory: "Adult",
  },
  {
    eu: [38.5],
    maleUs: 6.5,
    maleCategory: "Boys",
    femaleUs: [8],
    femaleCategory: "Adult",
  },
  {
    eu: [38],
    maleUs: 6,
    maleCategory: "Boys",
    femaleUs: [7.5],
    femaleCategory: "Adult",
  },
  {
    eu: [37.5],
    maleUs: 5.5,
    maleCategory: "Boys",
    femaleUs: [7],
    femaleCategory: "Adult",
  },
  {
    eu: [37],
    maleUs: 5,
    maleCategory: "Boys",
    femaleUs: [7],
    femaleCategory: "Adult",
  },
  {
    eu: [36.5],
    maleUs: 4.5,
    maleCategory: "Boys",
    femaleUs: [6.5],
    femaleCategory: "Girls",
  },
  {
    eu: [36],
    maleUs: 4,
    maleCategory: "Boys",
    femaleUs: [6],
    femaleCategory: "Girls",
  },
  {
    eu: [35.5],
    maleUs: 3.5,
    maleCategory: "Boys",
    femaleUs: [5.5],
    femaleCategory: "Girls",
  },
  {
    eu: [35],
    maleUs: 3,
    maleCategory: "Boys",
    femaleUs: [5],
    femaleCategory: "Girls",
  },
  {
    eu: [34.5],
    maleUs: 2.5,
    maleCategory: "Boys",
    femaleUs: [4.5],
    femaleCategory: "Girls",
  },
  {
    eu: [34],
    maleUs: 2,
    maleCategory: "Boys",
    femaleUs: [3.5],
    femaleCategory: "Girls",
  },
  {
    eu: [33.5],
    maleUs: 1.5,
    maleCategory: "Boys",
    femaleUs: [3, 2.5, 2],
    femaleCategory: "Girls",
  },
  {
    eu: [33],
    maleUs: 1,
    maleCategory: "Boys",
    femaleUs: [1.5, 1, 0.5],
    femaleCategory: "Girls",
  },
];

export interface PreschoolRow {
  eu: number[];
  us: number;
}

export const PRESCHOOL_ROWS: PreschoolRow[] = [
  { eu: [32], us: 13 },
  { eu: [31, 31.5], us: 13 },
  { eu: [30, 30.5], us: 12 },
  { eu: [29, 29.5], us: 12 },
  { eu: [28, 28.5], us: 11 },
  { eu: [27, 27.5], us: 10 },
];
