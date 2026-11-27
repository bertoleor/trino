import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const PAGE = path.join(ROOT, 'src/app/admin/modal-ajuste-r-pido-de-stock-desktop/page.tsx');

describe('T-K15 modal-ajuste-r-pido-de-stock-desktop guardrail', () => {
  let src: string;

  beforeEach(() => {
    src = fs.readFileSync(PAGE, 'utf8');
  });

  it('page.tsx exists', () => {
    expect(fs.existsSync(PAGE)).toBe(true);
  });

  it('uses ModalBase with a11y attributes', () => {
    expect(src).toContain('ModalBase');
    expect(src).toContain('id="modal-ajuste-stock-desktop"');
    expect(src).toContain('title="Ajustar Stock en Piso"');
    expect(src).toContain('open={open}');
    expect(src).toContain('onClose=');
  });

  it('renders HQ ADMIN header context', () => {
    expect(src).toContain('HQ ADMIN');
    expect(src).toContain('PALERMO HUB - GAVETA #12');
  });

  it('renders cancel and confirm actions', () => {
    expect(src).toContain('CANCELAR');
    expect(src).toContain('CONFIRMAR AJUSTE');
    expect(src).toContain('disabled={adjustment === 0}');
    expect(src).toContain('east');
  });
});
