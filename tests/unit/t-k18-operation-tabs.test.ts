/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/operation-tabs.tsx');

describe('T-K18 operation-tabs guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('operation-tabs.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('renders mode tabs (+ SUMAR STOCK / - RESTAR STOCK)', () => {
    expect(src).toContain('+ SUMAR STOCK');
    expect(src).toContain('- RESTAR STOCK');
  });

  it('has mode add and mode subtract buttons', () => {
    expect(src).toContain('id="mode-add"');
    expect(src).toContain('id="mode-subtract"');
    expect(src).toContain("setMode('acreditar')");
    expect(src).toContain("setMode('descontar')");
  });

  it('uses tokens (--ink, --text-primary)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--text-primary)');
  });

  it('renders 1. Sentido del Ajuste de Stock label', () => {
    expect(src).toContain('1. Sentido del Ajuste de Stock');
  });
});
