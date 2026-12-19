// Theme keys are stored in the database. Never store raw user colors.
export const THEMES = [
  {
    key: "blue",
    label: "Blue Lily",
    bg: "#B8C8F0",
    accent: "#4F6BC8",
    swatches: ["#B8C8F0", "#4F6BC8", "#141414"],
  },
  {
    key: "cornflower",
    label: "Cornflower",
    bg: "#D8E4F5",
    accent: "#4A6AC9",
    swatches: ["#D8E4F5", "#4A6AC9", "#141414"],
  },
  {
    key: "candy",
    label: "Candy",
    bg: "#FFD6DE",
    accent: "#FF8FA3",
    swatches: ["#FFD6DE", "#FF8FA3", "#141414"],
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
    accent: "#FFC300",
    swatches: ["#FFE9A8", "#FFC300", "#141414"],
  },
  {
    key: "frost",
    label: "Frost",
    bg: "#E3EFF6",
    accent: "#3E7C93",
    swatches: ["#E3EFF6", "#3E7C93", "#141414"],
  },
  {
    key: "slate",
    label: "Slate",
    bg: "#E6E9EE",
    accent: "#46536B",
    swatches: ["#E6E9EE", "#46536B", "#141414"],
  },
  {
    key: "ube",
    label: "Ube",
    bg: "#EADDF0",
    accent: "#6C3F7B",
    swatches: ["#EADDF0", "#6C3F7B", "#141414"],
  },
  {
    key: "cocoa",
    label: "Cocoa",
    bg: "#F2E2D0",
    accent: "#7A4A2B",
    swatches: ["#F2E2D0", "#7A4A2B", "#141414"],
  },
  {
    key: "parol",
    label: "Parol",
    bg: "#FFE3C2",
    accent: "#D96F17",
    swatches: ["#FFE3C2", "#D96F17", "#141414"],
  },
  {
    key: "cranberry",
    label: "Cranberry",
    bg: "#F4D5D2",
    accent: "#932F35",
    swatches: ["#F4D5D2", "#932F35", "#141414"],
  },
  {
    key: "classic",
    label: "Classic",
    bg: "#FFF6E5",
    accent: "#C73E3A",
    swatches: ["#FFF6E5", "#C73E3A ", "#141414"],
  },
];

export function getTheme(key) {
  return THEMES.find((theme) => theme.key === key) ?? THEMES[0];
}
