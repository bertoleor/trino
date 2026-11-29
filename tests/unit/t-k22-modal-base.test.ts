/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const COMP = path.join(ROOT, 'src/components/ui/modal-base.tsx');

describe('T-K22 modal-base guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(COMP, 'utf8');
  });

  it('modal-base.tsx exists', () => {
    expect(fs.existsSync(COMP)).toBe(true);
  });

  it('has aria-modal="true"', () => {
    expect(src).toContain('aria-modal="true"');
  });

  it('has aria-labelledby and aria-describedby', () => {
    expect(src).toContain('aria-labelledby');
    expect(src).toContain('aria-describedby');
  });

  it('has Escape key handler', () => {
    expect(src).toContain('event.key === "Escape"');
    expect(src).toContain('onClose()');
  });

  it('has return focus to opener', () => {
    expect(src).toContain('previousFocus');
    expect(src).toContain('previousFocus.current.focus()');
  });

  it('has close button with aria-label="Volver"', () => {
    expect(src).toContain('aria-label="Volver"');
  });

  it('button has type="button"', () => {
    expect(src).toContain('type="button"');
  });

  it('uses tokens (--ink, --cream, --focus-ring)', () => {
    expect(src).toContain('var(--ink)');
    expect(src).toContain('var(--cream)');
    expect(src).toContain('var(--focus-ring)');
  });
});
