/* eslint-disable sort-imports */
import fs from 'node:fs';
import path from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';

const ROOT = path.resolve(__dirname, '../..');
const MODAL_BASE = path.join(ROOT, 'src/components/ui/modal-base.tsx');

describe('T-K05 modal-base a11y + behavior guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(MODAL_BASE, 'utf8');
  });

  it('modal-base.tsx exists', () => {
    expect(fs.existsSync(MODAL_BASE)).toBe(true);
  });

  it('exposes role="dialog" and aria-modal="true"', () => {
    expect(src).toContain('role="dialog"');
    expect(src).toContain('aria-modal="true"');
  });

  it('uses aria-labelledby and aria-describedby from id', () => {
    expect(src).toContain('aria-labelledby=');
    expect(src).toContain('aria-describedby=');
    expect(src).toContain('-title');
    expect(src).toContain('-description');
  });

  it('renders title and optional description with matching ids', () => {
    expect(src).toContain('id=');
    expect(src).toContain('-title');
    expect(src).toContain('-description');
  });

  it('close button has aria-label="Volver"', () => {
    expect(src).toContain('aria-label="Volver"');
  });

  it('handles Escape key to close', () => {
    expect(src).toContain('event.key === "Escape"');
    expect(src).toContain('onClose()');
  });

  it('clicks on backdrop close but content clicks do not', () => {
    expect(src).toContain('event.target === event.currentTarget');
  });

  it('saves and restores focus (focus trap + return focus)', () => {
    expect(src).toContain('document.activeElement');
    expect(src).toContain('.focus(');
    expect(src).toContain('document.body.style.overflow');
  });

  it('renders nothing when open is false', () => {
    expect(src).toContain('if (!open) return null');
  });

  it('applies reduced-motion friendly transitions', () => {
    expect(src).toContain('prefers-reduced-motion');
    expect(src).toContain('duration-150');
    expect(src).toContain('duration-200');
  });
});
