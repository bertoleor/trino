/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/balance-card.tsx');

describe('T-K06 balance-card guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('balance-card.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders "Saldo de puntos" title', () => {
    expect(src).toContain('Saldo de puntos');
  });

  it('displays points with es-AR locale formatting', () => {
    expect(src).toContain('toLocaleString("es-AR")');
    expect(src).toContain('text-4xl font-bold text-[var(--ink)]');
  });

  it('shows "pts" unit label', () => {
    expect(src).toContain('pts');
  });

  it('shows Camila Navarro account context', () => {
    expect(src).toContain('Camila Navarro');
    expect(src).toContain('Última actualización: hoy');
  });

  it('applies Card wrapper with shadow-pop', () => {
    expect(src).toContain('<Card className="shadow-pop">');
    expect(src).toContain('CardHeader');
    expect(src).toContain('CardContent');
    expect(src).toContain('CardTitle');
  });
});
