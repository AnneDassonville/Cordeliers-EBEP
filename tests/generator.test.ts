import { describe, expect, it } from 'vitest';
import { buildAdaptationText, ensureRules } from '@/lib/generator';
import { AdaptationInput } from '@/lib/types';

const input: AdaptationInput = {
  discipline: 'Français',
  taskType: 'évaluation',
  need: 'consignes',
  level: 'moyen'
};

describe('ensureRules', () => {
  it('ajoute les règles minimales', () => {
    const lines = ensureRules(['Ajustement général'], input);
    expect(lines.some((l) => /consigne/i.test(l))).toBe(true);
    expect(lines.some((l) => /(temps|quantité)/i.test(l))).toBe(true);
    expect(lines.some((l) => /(lexique|schéma|check-list|outil|trame)/i.test(l))).toBe(true);
    expect(lines.some((l) => /(barème|démarche)/i.test(l))).toBe(true);
  });

  it('limite à 12 lignes', () => {
    const long = Array.from({ length: 20 }).map((_, i) => `ligne ${i}`);
    expect(ensureRules(long, input).length).toBeLessThanOrEqual(12);
  });
});

describe('buildAdaptationText', () => {
  it('formate en mode pronote', () => {
    const txt = buildAdaptationText(null, { ...input, pronoteMode: true }, []);
    expect(txt.includes('•')).toBe(false);
  });
});
