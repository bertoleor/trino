/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/form-actions.tsx');

describe('T-K21 form-actions guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('form-actions.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders CANCELAR and CONFIRMAR AJUSTE buttons', () => {
    expect(src).toContain('CANCELAR');
    expect(src).toContain('CONFIRMAR AJUSTE');
  });

  it('has disabled={adjustment === 0} on confirm', () => {
    expect(src).toContain('disabled={adjustment === 0}');
  });

  it('uses tokens (--ink, --cream, --surface-brand)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--cream)');
    expect(src).toContain('var(--surface-brand)');
  });

  it('has east icon on confirm button', () => {
    expect(src).toContain('east');
  });
});
