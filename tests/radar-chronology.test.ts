import { describe, it, expect } from 'vitest';
import philosophersData from '../src/generated/philosophers.json';
import type { Philosopher } from '../src/schemas/philosopher';
import { computeRadarLayout } from '../src/lib/layout';
import { RADAR_GEOMETRY } from '../src/features/radar/radarGeometry';

const philosophers = philosophersData as Philosopher[];

// Radaren lover at lenger ut betyr senere. Kollisjonshåndteringen får flytte en stjerne
// radialt, men bare innenfor ±25 år fra fødselsåret. Da kan ingen i samme sektor som er født
// minst 50 år senere, havne innenfor (B-023). Før endringen var 25 par i feil rekkefølge i
// komprimert skala og 41 i lineær, verst 254 år (målt 2026-12-05).
const MIN_YEARS_APART = 50;

// Stjernen har radius 4,5. Står to stjerner nærmere enn det, dekker den ene midten av den
// andre. I klassisk Hellas er det for trangt til full avstand når rekkefølgen skal holde.
const MIN_PIXELS_APART = 5;

describe('Radarens tidsrekkefølge (B-023)', () => {
  for (const scaleMode of ['compressed', 'linear'] as const) {
    const points = computeRadarLayout(philosophers, { ...RADAR_GEOMETRY, scaleMode });

    it(`setter ingen i samme sektor innenfor en som er født minst 50 år tidligere (${scaleMode})`, () => {
      const inverted: string[] = [];
      for (const earlier of points) {
        for (const later of points) {
          if (
            earlier.tradition === later.tradition &&
            later.birthYear - earlier.birthYear >= MIN_YEARS_APART &&
            later.radius < earlier.radius
          ) {
            inverted.push(`${later.id} (${later.birthYear}) innenfor ${earlier.id} (${earlier.birthYear})`);
          }
        }
      }
      expect(inverted).toEqual([]);
    });

    it(`lar ingen stjerne dekke midten av en annen (${scaleMode})`, () => {
      const tooClose: string[] = [];
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const d = Math.hypot(points[i].x - points[j].x, points[i].y - points[j].y);
          if (d < MIN_PIXELS_APART) tooClose.push(`${points[i].id}–${points[j].id}: ${d.toFixed(1)} px`);
        }
      }
      expect(tooClose).toEqual([]);
    });
  }
});
