/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/points-input.tsx');

describe('T-K19 points-input guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('points-input.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders numeric keyboard with data-key binding', () => {
    expect(src).toContain('data-key=');
    expect(src).toContain('["1", "2", "3", "4", "5", "6", "7", "8", "9"].map');
  });

  it('has CLEAR and BACKSPACE buttons', () => {
    expect(src).toContain('data-key="CLEAR"');
    expect(src).toContain('data-key="BACKSPACE"');
  });

  it('renders quick buttons (+500 / +1.000 / +2.500 / +5.000)', () => {
    expect(src).toContain('+500');
    expect(src).toContain('+1.000');
    expect(src).toContain('+2.500');
    expect(src).toContain('+5.000');
  });

  it('shows keyboard hints (ESC / ENTER / TAB)', () => {
    expect(src).toContain('ESC: CANCELAR');
    expect(src).toContain('ENTER: CONFIRMAR');
    expect(src).toContain('TAB: MOTIVOS');
  });

  it('uses tokens (--ink, --cream, --surface-error)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--cream)');
    expect(src).toContain('var(--surface-error)');
    expect(src).toContain('var(--lemon)');
  });
});
