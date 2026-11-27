/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/reason-selector.tsx');

describe('T-K10 reason-selector guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('reason-selector.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders "Motivo de la operación" label', () => {
    expect(src).toContain('Motivo de la operación');
  });

  it('defines 5 reasons: ajuste_manual / regalo_cumpleanos / lealtad_club / recupro_puntos / otro', () => {
    expect(src).toContain('ajuste_manual');
    expect(src).toContain('regalo_cumpleanos');
    expect(src).toContain('lealtad_club');
    expect(src).toContain('recupero_puntos');
    expect(src).toContain('otro');
  });

  it('renders human-readable labels for each reason', () => {
    expect(src).toContain('Ajuste manual por error de carga');
    expect(src).toContain('Regalo de cumpleaños');
    expect(src).toContain('Bonificación por lealtad al club');
    expect(src).toContain('Recupero de puntos caducados');
    expect(src).toContain('Otro motivo');
  });

  it('uses outline variant small buttons in a 2-column grid', () => {
    expect(src).toContain('variant="outline"');
    expect(src).toContain('size="sm"');
    expect(src).toContain('grid grid-cols-1 sm:grid-cols-2 gap-3');
  });

  it('calls onChange with the selected reason value', () => {
    expect(src).toContain('onChange(r.value)');
    expect(src).toContain('onClick={() => onChange(r.value)}');
  });

  it('shows check mark on selected reason', () => {
    expect(src).toContain('reason === r.value');
    expect(src).toContain('✓');
    expect(src).toContain('ml-auto text-[var(--ink)]');
  });
});
