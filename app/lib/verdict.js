// Verdict scale, from most to least convincing. Every deal carries one
// verdict plus a one-line evidence note; the score drives "best verdict" sort.

export const VERDICTS = [
  { label: "New low", score: 5, cls: "v-newlow", note: "Lowest price we have seen for it" },
  { label: "Strong deal", score: 4, cls: "v-strong", note: "Well below its normal selling price" },
  { label: "Decent", score: 3, cls: "v-decent", note: "A real cut, not the best it has been" },
  { label: "Routine sale", score: 2, cls: "v-routine", note: "The kind of discount it sees often" },
  { label: "Inflated anchor", score: 1, cls: "v-inflated", note: "The list price is rarely charged — judge the sale price itself" },
];

const BY_LABEL = new Map(VERDICTS.map((v) => [v.label, v]));

export function verdictInfo(label) {
  return BY_LABEL.get(label) || VERDICTS[2];
}

export function verdictScore(label) {
  return verdictInfo(label).score;
}
