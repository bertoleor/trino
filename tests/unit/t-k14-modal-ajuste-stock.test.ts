import { beforeEach, describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const PAGE = path.join(ROOT, 'src/app/admin/modal-ajuste-r-pido-de-stock-desktop/page.tsx');
const BALANCE_CARD = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/balance-card.tsx');
const REASONS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/reason-selector.tsx');
const NUMPAD = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/points-input.tsx');
const ACTIONS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/form-actions.tsx');

describe('T-K14 modal-ajuste-r-pido-de-stock-desktop guardrail', () => {
  let src: string;
  let dossierSrc: string;
  let reasonsSrc: string;
  let numpadSrc: string;
  let actionsSrc: string;
  let tabsSrc: string;

  const TABS = path.join(ROOT, 'src/components/admin/modal-ajuste-stock/operation-tabs.tsx');

  beforeEach(() => {
    src = fs.readFileSync(PAGE, 'utf8');
    dossierSrc = fs.readFileSync(BALANCE_CARD, 'utf8');
    reasonsSrc = fs.readFileSync(REASONS, 'utf8');
    numpadSrc = fs.readFileSync(NUMPAD, 'utf8');
    actionsSrc = fs.readFileSync(ACTIONS, 'utf8');
    tabsSrc = fs.readFileSync(TABS, 'utf8');
  });

  it('modal page exists', () => {
    expect(fs.existsSync(PAGE)).toBe(true);
  });

  it('uses ModalBase with a11y attributes', () => {
    expect(src).toContain('ModalBase');
    expect(src).toContain('id="modal-ajuste-stock-desktop"');
    expect(src).toContain('title="Ajustar Stock en Piso"');
    expect(src).toContain('open={open}');
    expect(src).toContain('onClose=');
  });

  it('renders product context', () => {
    expect(dossierSrc).toContain('RARE BEAUTY');
    expect(dossierSrc).toContain('RB-BLUSH-HOPE');
    expect(dossierSrc).toContain('Soft Pinch Liquid Blush');
    expect(dossierSrc).toContain('Tono:');
    expect(dossierSrc).toContain('PRECIO VENTA');
  });

  it('renders stock footprint', () => {
    expect(dossierSrc).toContain('TOTAL EN PISO');
    expect(dossierSrc).toContain('DISP. INMEDIATO');
    expect(dossierSrc).toContain('RESERVADOS PEDIDOS');
  });

  it('has mode add/subtract tabs', () => {
    const all = src + dossierSrc + tabsSrc;
    expect(all).toContain('+ SUMAR STOCK');
    expect(all).toContain('- RESTAR STOCK');
    expect(all).toContain('CÁLCULO DINÁMICO EN TIEMPO REAL');
  });

  it('has audit note input', () => {
    expect(src).toContain('Nota de auditoría');
    expect(src).toContain('audit-reference');
    expect(src).toContain('input');
  });

  it('has 5 reason chips', () => {
    expect(reasonsSrc).toContain('Ingreso Mayorista');
    expect(reasonsSrc).toContain('Rotura / Daño en Manipulación');
    expect(reasonsSrc).toContain('Conteo Físico / Diferencia de Inventario');
    expect(reasonsSrc).toContain('Muestra Tester');
    expect(reasonsSrc).toContain('Devolución Bulto Cerrado Antes de Entrega');
  });

  it('has numpad digits 0-9, CLEAR, BACKSPACE', () => {
    expect(numpadSrc).toContain('data-key={d}');
    expect(numpadSrc).toContain('data-key="CLEAR"');
    expect(numpadSrc).toContain('data-key="BACKSPACE"');
    expect(numpadSrc).toContain('backspace');
    expect(numpadSrc).toContain('ESC: CANCELAR');
    expect(numpadSrc).toContain('ENTER: CONFIRMAR');
  });

  it('has cancel and confirm actions', () => {
    const all = src + actionsSrc;
    expect(all).toContain('CANCELAR');
    expect(all).toContain('CONFIRMAR AJUSTE');
    expect(all).toContain('disabled={adjustment === 0}');
    expect(all).toContain('east');
  });
});
