## Description

Describe el cambio realizado. Vincula el issue correspondiente.

Closes #

## Tipo de cambio

- [ ] Bug fix (no breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change (fix or feature que causa un cambio importante)
- [ ] Documentation (solo cambios en docs)
- [ ] CI/CD (solo cambios en pipelines)
- [ ] Chore (mantenimiento, dependencias)

## Checklist de calidad

- [ ] `pnpm biome check --write .` pasa sin errores
- [ ] `pnpm tsc --noEmit` pasa sin errores
- [ ] `pnpm knip` no reporta código muerto
- [ ] `pnpm test` pasa con coverage ≥ 90%
- [ ] `pnpm lint` pasa sin warnings
- [ ] `pnpm build` compila correctamente
- [ ] `pnpm test:e2e` pasa (Playwright)
- [ ] `pnpm security-scan` pasa sin hallazgos críticos

## Checklist de accesibilidad

- [ ] Elementos interactivos tienen `aria-label` o `aria-labelledby`
- [ ] Imágenes tienen `alt` descriptivo
- [ ] Colores cumplen contraste WCAG 2.1 AA (≥ 4.5:1)
- [ ] Navegación por teclado funciona
- [ ] Formularios tienen labels asociados

## Checklist de seguridad

- [ ] No hay secretos hardcodeados (TruffleHog limpio)
- [ ] No hay `console.log` en código de producción
- [ ] No hay `debugger` statements
- [ ] Inputs de usuario sanitizados (Zod validation)
- [ ] RLS policies aplicadas en Supabase

## Referencia

- Issue: #
- PR relacionado: #
- Docs actualizadas: [sí/no]

## Revisión por pares

- [ ] Al menos un reviewer aprobado
- [ ] Cambios revisados en diff completo