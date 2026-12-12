# Contribuyendo a TRINO

Gracias por contribuir al proyecto TRINO. Esta guía describe cómo trabajar con el código, los estándares de calidad y el flujo de trabajo.

## Requisitos previos

- Node.js 22.x
- pnpm 11.x
- Git

## Instalación

```bash
git clone https://github.com/bertoleor/trino.git
cd trino
pnpm install --frozen-lockfile
```

## Estándares de calidad

Este proyecto sigue una política de **tolerancia cero** en calidad de código. Antes de commitear:

```bash
# Ejecutar todo el pipeline de calidad
pnpm quality

# O ejecutar individualmente:
pnpm biome check --write .      # Lint + format
pnpm tsc --noEmit               # TypeScript estricto
pnpm knip                       # Código muerto
pnpm test:run --coverage        # Tests + coverage ≥ 90%
pnpm jscpd --threshold 0        # Sin duplicados
```

## Convenciones de commits

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

```
<tipo>(<ámbito>): <descripción>

Tipos:
- feat: Nueva funcionalidad
- fix: Corrección de bug
- docs: Documentación
- style: Formato, puntos y coma, etc.
- refactor: Refactorización sin cambios de funcionalidad
- perf: Mejora de rendimiento
- test: Pruebas
- chore: Mantenimiento, dependencias
- build: Sistema de compilación
- ci: Configuración de CI
- revert: Revertir un cambio

Ejemplo:
feat(checkout): agregar pagos con MercadoPago
```

## Flujo de trabajo

1. Crear una rama desde `main` o `develop`
2. Implementar los cambios
3. Ejecutar `pnpm quality` antes de commitear
4. Commit con mensaje convencional
5. Push a tu rama
6. Crear un Pull Request
7. Esperar a que todos los checks de CI pasen
8. Solicitar revisión de código

## Seguridad

- Nunca commitear secretos en el código (usar variables de entorno)
- Los secretos se gestionan mediante variables de entorno en `.env` (no commitear)
- Usar variables de entorno en Vercel para producción
- Reportar vulnerabilidades de seguridad por email privado

## Estructura del proyecto

```
src/
├── app/           # Next.js App Router (rutas por locale)
├── components/    # Componentes compartidos
│   ├── storefront/   # Componentes de tienda
│   └── ui/           # Componentes base (Button, Input, Card, etc.)
├── lib/              # Lógica de negocio (supabase, auth, validaciones, etc.)
├── hooks/            # Hooks personalizados de React
└── i18n/             # Configuración de internacionalización (es-AR/en/fr/pt-BR)
```

## Idiomas soportados

- es-AR (Español Argentina) - por defecto
- en (Inglés)
- fr (Francés)
- pt-BR (Portugués Brasil)

## Stack tecnológico

- Next.js 16 (App Router)
- React 19
- Tailwind 4
- Supabase (Auth, DB, Storage, Edge Functions)
- Upstash Redis
- Vitest (unit tests)
- Playwright (E2E tests)
- Biome (lint + format)
- TypeScript strict
- Zod (validación)
- decimal.js (cálculos monetarios)
- TanStack Query (data fetching)

## Licencia

MIT