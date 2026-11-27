/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-sumar-puntos/operation-tabs.tsx');

describe('T-K07 operation-tabs guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('operation-tabs.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('defines 3 tabs: acreditar / descontar / correccion', () => {
    expect(src).toContain('acreditar');
    expect(src).toContain('descontar');
    expect(src).toContain('correccion');
    expect(src).toContain('readonly ["acreditar", "descontar", "correccion"]');
  });

  it('renders labels +Acreditar / Descontar / Corrección', () => {
    expect(src).toContain('+Acreditar');
    expect(src).toContain('Descontar');
    expect(src).toContain('Corrección');
  });

  it('uses ghost variant small buttons in a flex row', () => {
    expect(src).toContain('variant="ghost"');
    expect(src).toContain('size="sm"');
    expect(src).toContain('flex gap-1');
    expect(src).toContain('border-2 border-[var(--ink)] rounded-none');
  });

  it('calls onChange with the selected operation', () => {
    expect(src).toContain('onChange(op)');
    expect(src).toContain('onClick={() => onChange(op)}');
  });

  it('applies distinct background color per tab', () => {
    expect(src).toContain('bg-[var(--lemon)]');
    expect(src).toContain('bg-[var(--pink)]');
    expect(src).toContain('bg-[var(--lilac)]');
  });
});
