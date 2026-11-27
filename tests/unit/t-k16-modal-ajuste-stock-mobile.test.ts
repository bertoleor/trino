import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../../');
const PAGE = path.join(ROOT, 'src/app/admin/modal-ajuste-r-pido-de-stock-mobile/page.tsx');
const OPERATION_TABS = path.join(
  ROOT,
  'src/components/admin/modal-ajuste-stock/operation-tabs.tsx'
);
const BALANCE_CARD = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/balance-card.tsx');
const FORM_ACTIONS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/form-actions.tsx');

describe('T-K16 modal-ajuste-r-pido-de-stock-mobile guardrail', () => {
  let src: string;
  let tabsSrc: string;
  let cardSrc: string;
  let actionsSrc: string;

  beforeEach(() => {
    src = fs.readFileSync(PAGE, 'utf8');
    tabsSrc = fs.readFileSync(OPERATION_TABS, 'utf8');
    cardSrc = fs.readFileSync(BALANCE_CARD, 'utf8');
    actionsSrc = fs.readFileSync(FORM_ACTIONS, 'utf8');
  });

  it('modal page exists', () => {
    expect(fs.existsSync(PAGE)).toBe(true);
  });

  it('uses ModalBase with a11y attributes', () => {
    expect(src).toContain('ModalBase');
    expect(src).toContain('id="modal-ajuste-stock-mobile"');
    expect(src).toContain('title="Ajustar Stock en Piso"');
    expect(src).toContain('open={open}');
    expect(src).toContain('onClose=');
  });

  it('renders PALERMO HUB context', () => {
    expect(src).toContain('PALERMO HUB - GAVETA #12');
  });

  it('renders adjustment display', () => {
    expect(src).toContain('+{adjustment} U.');
  });

  it('has mode tabs', () => {
    const all = src + tabsSrc + cardSrc;
    expect(all).toContain('+ SUMAR STOCK');
    expect(all).toContain('- RESTAR STOCK');
    expect(all).toContain('CÁLCULO DINÁMICO EN TIEMPO REAL');
  });

  it('has audit note input', () => {
    expect(src).toContain('Nota de auditoría');
    expect(src).toContain('audit-reference');
    expect(src).toContain('input');
  });

  it('has cancel and confirm actions', () => {
    const all = src + actionsSrc;
    expect(all).toContain('CANCELAR');
    expect(all).toContain('CONFIRMAR AJUSTE');
    expect(all).toContain('disabled={adjustment === 0}');
    expect(all).toContain('east');
  });
});
