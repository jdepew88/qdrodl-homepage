// Isometric projection helpers for the SVG clay world.
// Grid space: gx (right-down on screen), gy (left-down), gz (up).

export const T = 56; // tile unit in px
export const OX = 800; // world origin x in the viewBox
export const OY = 150; // world origin y in the viewBox

export function px(gx: number, gy: number, gz = 0): [number, number] {
  return [OX + (gx - gy) * T, OY + (gx + gy) * T * 0.5 - gz * T];
}

export function pt(gx: number, gy: number, gz = 0): string {
  return px(gx, gy, gz).join(",");
}

export function poly(points: [number, number, number][]): string {
  return points.map((p) => px(p[0], p[1], p[2]).join(",")).join(" ");
}

// Clay palette
export const C = {
  tile: "#e7edf5",
  tileAlt: "#e2e9f2",
  top: "#f6f9fc",
  right: "#d8e2ee",
  left: "#c5d2e2",
  dark: "#b3c3d8",
  window: "#b8c9dd",
  windowDark: "#a9bbd2",
  shadow: "#1e3a5f",
  lime: "#84cc16",
  limeDeep: "#65a30d",
  white: "#ffffff",
} as const;
