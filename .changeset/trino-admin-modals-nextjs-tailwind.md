---
'santisima-trinidad': patch
---

feat(admin): convertir 12 modales de Stitch HTML a Next.js + Tailwind con ModalBase accesible (aria-modal, escape key, focus trap, return focus, tokens de diseño, guardrails Vitest t-k13 a t-k22)

Se convierten: modal-ajuste-r-pido-de-stock-mobile, modal-ajuste-r-pido-de-stock-desktop, modal-crear-nuevo-drop, modal-detalle-pedido-etiqueta-envio, modal-editar-ficha-socia-camila-navarro, modal-escaneo-etiqueta-remito-mobile, modal-ingreso-manual-de-remito-y-orden-desktop, modal-ingreso-manual-remito-orden-mobile, modal-ingreso-mercader-y-remito-proveedor, modal-iniciar-batch-picking, modal-invitario-nuevo-miembro-equipo, modal-registrar-socia-manual.

Se refactorizan páginas admin existentes (configuracion, drops, etiquetas, inventario, pedidos, perfil, usuarios) y layout/admin a tokens de diseño (--ink, --cream, --lemon, --aqua, --orange).
