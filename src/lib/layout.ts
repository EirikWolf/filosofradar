import type { Philosopher, TraditionId } from '../schemas/philosopher';
import { getSectorAngles, polarToCartesian, radiusForYear } from './polar';
import { axisStartYear, type ScaleMode } from './timeScale';

export interface RadarPoint {
  id: string;
  philosopher: Philosopher;
  x: number;
  y: number;
  radius: number;
  angleDeg: number;
  tradition: TraditionId;
  birthYear: number;
  deathYear?: number;
  /** Født før aksens første år, så stjernen står innerst uten å vise den reelle avstanden. */
  beforeAxis: boolean;
}

export interface RadarLayoutOptions {
  cx?: number;
  cy?: number;
  minRadius?: number;
  maxRadius?: number;
  scaleMode?: ScaleMode;
  minDistance?: number;
  minYear?: number;
  maxYear?: number;
}

/**
 * Hjelpefunksjon for å hente filosofens fødselsår (eller floruit start).
 */
export function getBirthYear(p: Philosopher): number {
  if (p.born) return p.born.year;
  if (p.floruit) return p.floruit.from;
  return -400;
}

/**
 * Hjelpefunksjon for å hente filosofens dødsår (eller floruit slutt).
 */
export function getDeathYear(p: Philosopher): number | undefined {
  if (p.died) return p.died.year;
  if (p.floruit) return p.floruit.to;
  return undefined;
}

/**
 * Hvor mange år fram eller tilbake kollisjonshåndteringen kan flytte en stjerne radialt.
 * Med ±25 år kan to filosofer i samme sektor som er født minst 50 år fra hverandre,
 * aldri bytte plass. Der det er for trangt, står stjernene tettere i stedet (B-023).
 */
export const CHRONOLOGY_WINDOW_YEARS = 25;

/**
 * Beregner euklidsk avstand mellom to punkter.
 */
function distance(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x1 - x2;
  const dy = y1 - y2;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * Beregner radarlayout for en liste med filosofer.
 * Plasseringen er 100 % deterministisk (ingen Math.random()).
 *
 * Algoritme:
 * 1. Beregn radius r basert på fødselsår og valgt tidsskala.
 * 2. Start med sektorens midtvinkel for tradisjonen.
 * 3. Hvis filosofer i samme tradisjon har nærliggende årstall,
 *    spres de vifteformet i vinkel innenfor sektorens grenser.
 * 4. Kjører en deterministisk frastøtning (relaxation) som skyver stjerner
 *    som står nærmere enn minDistance, fra hverandre. Radialt får en stjerne
 *    bare flytte seg innenfor ±CHRONOLOGY_WINDOW_YEARS fra fødselsåret, så
 *    tidsrekkefølgen holder. Der det er for trangt, kan avstanden bli mindre
 *    enn minDistance (B-023).
 */
export function computeRadarLayout(
  philosophers: Philosopher[],
  options: RadarLayoutOptions = {},
): RadarPoint[] {
  const {
    cx = 400,
    cy = 400,
    minRadius = 45,
    maxRadius = 365,
    scaleMode = 'compressed',
    minDistance = 16,
    minYear,
    maxYear,
  } = options;
  const firstAxisYear = minYear ?? axisStartYear(scaleMode);

  // Grupper per tradisjon
  const byTradition = new Map<TraditionId, Philosopher[]>();
  for (const p of philosophers) {
    const list = byTradition.get(p.tradition) || [];
    list.push(p);
    byTradition.set(p.tradition, list);
  }

  const result: RadarPoint[] = [];

  // Behandle hver tradisjonssektor separat
  for (const [tradition, group] of byTradition.entries()) {
    const sector = getSectorAngles(tradition);
    const margin = 3.5; // Sikkerhetsmargin mot nabosektorer i grader
    const minAngle = sector.startAngle + margin;
    const maxAngle = sector.endAngle - margin;

    // Sorter kronologisk etter fødselsår; deterministisk fallback på id
    const sorted = [...group].sort((a, b) => {
      const yearA = getBirthYear(a);
      const yearB = getBirthYear(b);
      if (yearA !== yearB) return yearA - yearB;
      return a.id.localeCompare(b.id);
    });

    // Innledende plassering:
    // Tildel alternerende vinkeloffset for filosofer som er tidsmessig nærme
    const pointsInSector: {
      philosopher: Philosopher;
      birthYear: number;
      deathYear?: number;
      radius: number;
      angleDeg: number;
      /** Innerste og ytterste radius tidsvinduet tillater. */
      innerLimit: number;
      outerLimit: number;
    }[] = [];

    // Vifte-mønster for alternering (0, -1, +1, -2, +2, ...)
    const offsetMultipliers = [0, -1, 1, -1.8, 1.8, -2.5, 2.5];

    for (let i = 0; i < sorted.length; i++) {
      const p = sorted[i];
      const birthYear = getBirthYear(p);
      const deathYear = getDeathYear(p);
      const radius = radiusForYear(
        birthYear,
        scaleMode,
        minRadius,
        maxRadius,
        minYear,
        maxYear,
      );

      // Finn hvor mange nylige stjerner som er innen 30px radius
      let clusterIndex = 0;
      for (let j = i - 1; j >= 0; j--) {
        if (Math.abs(pointsInSector[j].radius - radius) < 25) {
          clusterIndex++;
        } else {
          break;
        }
      }

      const spreadStep = Math.min(8, Math.max(3.5, (minDistance / radius) * (180 / Math.PI) * 0.9));
      const mult = offsetMultipliers[clusterIndex % offsetMultipliers.length];
      let initialAngle = sector.midAngle + mult * spreadStep;

      if (initialAngle < minAngle) initialAngle = minAngle;
      if (initialAngle > maxAngle) initialAngle = maxAngle;

      // Stjernen starter på sitt eget årstall. Faste radiale trinn i klynger flyttet
      // før stjerner innover uavhengig av fødselsår og ga feil rekkefølge (B-023).
      const innerLimit = radiusForYear(
        birthYear - CHRONOLOGY_WINDOW_YEARS,
        scaleMode,
        minRadius,
        maxRadius,
        minYear,
        maxYear,
      );
      const outerLimit = radiusForYear(
        birthYear + CHRONOLOGY_WINDOW_YEARS,
        scaleMode,
        minRadius,
        maxRadius,
        minYear,
        maxYear,
      );

      pointsInSector.push({
        philosopher: p,
        birthYear,
        deathYear,
        radius,
        angleDeg: initialAngle,
        innerLimit,
        outerLimit,
      });
    }

    // Deterministisk kollisjonsavlastning i 2D (32 iterasjoner)
    for (let iter = 0; iter < 32; iter++) {
      let moved = false;
      for (let i = 0; i < pointsInSector.length; i++) {
        for (let j = i + 1; j < pointsInSector.length; j++) {
          const p1 = pointsInSector[i];
          const p2 = pointsInSector[j];

          const c1 = polarToCartesian(cx, cy, p1.radius, p1.angleDeg);
          const c2 = polarToCartesian(cx, cy, p2.radius, p2.angleDeg);
          const dist = distance(c1.x, c1.y, c2.x, c2.y);

          if (dist < minDistance && dist > 0.001) {
            const neededDist = minDistance - dist;

            // 1. Juster vinkel. Står den ene stjernen mot sektorkanten, tar den andre
            //    resten av flyttingen. Ellers blir par ved kanten stående oppå hverandre.
            const neededDeg = (neededDist / Math.max(p1.radius, p2.radius)) * (180 / Math.PI) * 0.6;
            const [lower, upper] = p1.angleDeg <= p2.angleDeg ? [p1, p2] : [p2, p1];
            const roomDown = lower.angleDeg - minAngle;
            const roomUp = maxAngle - upper.angleDeg;
            let down = Math.min(roomDown, neededDeg);
            let up = Math.min(roomUp, neededDeg);
            if (down < neededDeg) up = Math.min(roomUp, 2 * neededDeg - down);
            if (up < neededDeg) down = Math.min(roomDown, 2 * neededDeg - up);
            lower.angleDeg -= down;
            upper.angleDeg += up;

            // 2. Juster radius forsiktig, men bare innenfor tidsvinduet
            const dr = neededDist * 0.45;
            const [inner, outer] = p1.radius <= p2.radius ? [p1, p2] : [p2, p1];
            inner.radius = Math.max(inner.innerLimit, inner.radius - dr);
            outer.radius = Math.min(outer.outerLimit, outer.radius + dr);

            moved = true;
          }
        }
      }
      if (!moved) break;
    }

    // Bygg ferdige RadarPoints
    for (const item of pointsInSector) {
      const pos = polarToCartesian(cx, cy, item.radius, item.angleDeg);
      result.push({
        id: item.philosopher.id,
        philosopher: item.philosopher,
        x: pos.x,
        y: pos.y,
        radius: item.radius,
        angleDeg: item.angleDeg,
        tradition: item.philosopher.tradition,
        birthYear: item.birthYear,
        deathYear: item.deathYear,
        beforeAxis: item.birthYear < firstAxisYear,
      });
    }
  }

  return result;
}
