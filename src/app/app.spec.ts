import { describe, expect, it } from 'vitest';
import { WEDDING } from './core/wedding-data';

describe('Datos de la boda', () => {
  it('define a la pareja', () => {
    expect(WEDDING.couple.first).toBe('Kevin');
    expect(WEDDING.couple.second).toBe('Sandra');
  });

  it('tiene una fecha válida', () => {
    expect(Number.isNaN(new Date(WEDDING.date).getTime())).toBe(false);
  });

  it('define un lugar y un RSVP', () => {
    expect(WEDDING.venue.name).toContain('Kawsay');
    expect(WEDDING.rsvp.phones.length).toBeGreaterThan(0);
  });
});
