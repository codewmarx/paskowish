// Theme keys are stored in the database. Never store raw user colors.
export const THEMES = [
  {
    key: "classic",
    label: "Classic",
    bg: "#FFF6E5",
    accent: "#E63946",
    swatches: ["#FFF6E5", "#E63946", "#141414"],
  },
  {
    key: "candy",
    label: "Candy",
    bg: "#FFD6DE",
    accent: "#E63946",
    swatches: ["#FFD6DE", "#E63946", "#141414"],
  },
  {
    key: "pine",
    label: "Pine",
    bg: "#CDE7D8",
    accent: "#1D7874",
    swatches: ["#CDE7D8", "#1D7874", "#141414"],
  },
  {
    key: "gold",
    label: "Gold",
    bg: "#FFE9A8",
    accent: "#141414",
    swatches: ["#FFE9A8", "#FFC300", "#141414"],
  },
];

export function getTheme(key) {
  return THEMES.find((theme) => theme.key === key) ?? THEMES[0];
}
