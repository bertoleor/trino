import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const PAGE = path.join(ROOT, 'src/app/admin/modal-ajuste-r-pido-de-stock-desktop/page.tsx');
const BALANCE_CARD = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/balance-card.tsx');
const REASONS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/reason-selector.tsx');
const NUMPAD = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/points-input.tsx');
const ACTIONS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/form-actions.tsx');
const TABS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/operation-tabs.tsx');

describe('T-K13 modal-ajuste-stock-desktop guardrail', () => {
  let pageSrc: string;
  let dossierSrc: string;
  let reasonsSrc: string;
  let numpadSrc: string;
  let actionsSrc: string;
  let tabsSrc: string;

  beforeEach(() => {
    pageSrc = fs.readFileSync(PAGE, 'utf8');
    dossierSrc = fs.readFileSync(BALANCE_CARD, 'utf8');
    reasonsSrc = fs.readFileSync(REASONS, 'utf8');
    numpadSrc = fs.readFileSync(NUMPAD, 'utf8');
    actionsSrc = fs.readFileSync(ACTIONS, 'utf8');
    tabsSrc = fs.readFileSync(TABS, 'utf8');
  });

  it('page.tsx exists', () => {
    expect(fs.existsSync(PAGE)).toBe(true);
  });

  it('uses ModalBase with a11y attributes', () => {
    expect(pageSrc).toContain('ModalBase');
    expect(pageSrc).toContain('id="modal-ajuste-stock-desktop"');
    expect(pageSrc).toContain('title="Ajustar Stock en Piso"');
    expect(pageSrc).toContain('open={open}');
    expect(pageSrc).toContain('onClose=');
  });

  it('composes all sub-components', () => {
    expect(pageSrc).toContain('<BalanceCard');
    expect(pageSrc).toContain('<ReasonSelector');
    expect(pageSrc).toContain('<PointsInput');
    expect(pageSrc).toContain('<FormActions');
  });

  it('balance-card renders product context', () => {
    expect(dossierSrc).toContain('RARE BEAUTY');
    expect(dossierSrc).toContain('RB-BLUSH-HOPE');
    expect(dossierSrc).toContain('Soft Pinch Liquid Blush');
    expect(dossierSrc).toContain('Tono:');
    expect(dossierSrc).toContain('PRECIO VENTA');
  });

  it('balance-card renders stock footprint', () => {
    expect(dossierSrc).toContain('TOTAL EN PISO');
    expect(dossierSrc).toContain('DISP. INMEDIATO');
    expect(dossierSrc).toContain('RESERVADOS PEDIDOS');
  });

  it('operation-tabs has mode add/subtract', () => {
    expect(tabsSrc).toContain('+ SUMAR STOCK');
    expect(tabsSrc).toContain('- RESTAR STOCK');
    expect(dossierSrc).toContain('CÁLCULO DINÁMICO EN TIEMPO REAL');
  });

  it('page has audit note input', () => {
    expect(pageSrc).toContain('Nota de auditoría');
    expect(pageSrc).toContain('audit-reference');
    expect(pageSrc).toContain('input');
  });

  it('reason-selector has 5 reasons', () => {
    expect(reasonsSrc).toContain('Ingreso Mayorista');
    expect(reasonsSrc).toContain('Rotura / Daño en Manipulación');
    expect(reasonsSrc).toContain('Conteo Físico / Diferencia de Inventario');
    expect(reasonsSrc).toContain('Muestra Tester');
    expect(reasonsSrc).toContain('Devolución Bulto Cerrado Antes de Entrega');
  });

  it('points-input has digits 0-9, CLEAR, BACKSPACE', () => {
    expect(numpadSrc).toContain('data-key={d}');
    expect(numpadSrc).toContain('data-key="CLEAR"');
    expect(numpadSrc).toContain('data-key="BACKSPACE"');
    expect(numpadSrc).toContain('backspace');
    expect(numpadSrc).toContain('ESC: CANCELAR');
    expect(numpadSrc).toContain('ENTER: CONFIRMAR');
  });

  it('form-actions has cancel and confirm', () => {
    expect(actionsSrc).toContain('CANCELAR');
    expect(actionsSrc).toContain('CONFIRMAR AJUSTE');
    expect(actionsSrc).toContain('disabled={adjustment === 0}');
    expect(actionsSrc).toContain('east');
  });
});
