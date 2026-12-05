/** Radarens geometri i SVG-enheter (viewBox 800 × 800). Testene bruker de samme tallene. */
export const RADAR_GEOMETRY = {
  cx: 400,
  cy: 400,
  minRadius: 55,
  maxRadius: 345,
  /** Ønsket minsteavstand mellom stjerner. I klassisk Hellas går tidsrekkefølgen foran (B-023). */
  minDistance: 14.5,
} as const;
