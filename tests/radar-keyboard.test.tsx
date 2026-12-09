// @vitest-environment jsdom
import { describe, it, expect, afterEach, vi } from 'vitest';
import { render, cleanup, fireEvent, screen } from '@testing-library/react';
import philosophersData from '../src/generated/philosophers.json';
import type { Philosopher } from '../src/schemas/philosopher';
import { getStartYear } from '../src/lib/years';
import { RadarView } from '../src/features/radar/RadarView';
import { nb } from '../src/i18n/nb';

// UU-04: stjernene skal komme i kronologisk rekkefølge når man tabber seg gjennom
// radaren. Testen sjekket før en sortering den gjorde selv (TST-01); nå leser den
// rekkefølgen i den tegnede radaren. Alle stjernene har tabIndex 0, så Tab følger
// rekkefølgen i dokumentet.

const philosophers = philosophersData as Philosopher[];
afterEach(() => cleanup());

function tabbableStars(): Element[] {
  return [...document.querySelectorAll('svg g[role="button"][tabindex="0"]')].filter((el) =>
    philosophers.some((p) => el.getAttribute('aria-label')?.startsWith(`${p.name} (`)),
  );
}

function philosopherFor(el: Element): Philosopher {
  const label = el.getAttribute('aria-label') ?? '';
  const p = philosophers.find((x) => label.startsWith(`${x.name} (`));
  if (!p) throw new Error(`Ukjent stjerne: ${label}`);
  return p;
}

describe('Tastaturrekkefølge på radaren (UU-04)', () => {
  it('lar Tab gå gjennom alle stjernene fra den eldste til den yngste', () => {
    render(<RadarView philosophers={philosophers} />);
    const stars = tabbableStars().map(philosopherFor);

    expect(stars).toHaveLength(philosophers.length);
    expect(stars[0].id).toBe('ptahhotep');
    const years = stars.map(getStartYear);
    expect(years).toEqual([...years].sort((a, b) => a - b));
  });
});

// DESIGN.md §7: Enter (eller Mellomrom) på en stjerne velger den og viser hurtigkortet
// under radaren. Filosofkortet åpnes derfra med «Åpne filosofkort», ikke direkte, slik
// at «Se på radaren» og «Les filosofkort» er to ulike handlinger (79ee51c). Esc lukker.
describe('Enter og Esc på en radarstjerne (DESIGN.md §7)', () => {
  const quickCardName = () =>
    document.querySelector('#radar-hurtigkort h3')?.firstChild?.textContent ?? null;

  function starFor(name: string): Element {
    const star = tabbableStars().find((el) => philosopherFor(el).name === name);
    if (!star) throw new Error(`Fant ikke stjernen til ${name}`);
    return star;
  }

  it('viser hurtigkortet ved Enter, og åpner filosofkortet først fra knappen der', () => {
    const onOpenCard = vi.fn();
    render(<RadarView philosophers={philosophers} onOpenCard={onOpenCard} />);
    const sokrates = philosophers.find((p) => p.id === 'sokrates');
    if (!sokrates) throw new Error('Sokrates mangler i dataene');

    fireEvent.keyDown(starFor(sokrates.name), { key: 'Enter' });

    expect(quickCardName()).toBe(sokrates.name);
    expect(onOpenCard).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: new RegExp(nb.openPhilosopherCard) }));
    expect(onOpenCard).toHaveBeenCalledWith('sokrates');
  });

  it('velger med Mellomrom, og Esc på stjernen lukker hurtigkortet', () => {
    render(<RadarView philosophers={philosophers} />);
    const kant = philosophers.find((p) => p.id === 'kant');
    if (!kant) throw new Error('Kant mangler i dataene');

    fireEvent.keyDown(starFor(kant.name), { key: ' ' });
    expect(quickCardName()).toBe(kant.name);

    fireEvent.keyDown(starFor(kant.name), { key: 'Escape' });
    expect(quickCardName()).toBeNull();
  });
});
