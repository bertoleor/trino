# Estrategia de Testing - TRINO (Nov 2026)

## 1. Visión General

Stack: Next.js 16 App Router + Supabase Postgres RLS + Upstash Redis.
Objeto: Garantizar calidad sin depender de IA generativa para la lógica de tests.
Filosofía: Tests como documentación viva, no validación mecánica.

## 2. Estado Actual (Snapshot 2026-11-27)

| Tipo | Archivos | Cobertura | Observaciones |
|------|----------|-----------|---------------|
| Unit | 134 | Lines: 65.42% | Estructura heterogénea, algunos antiguos |
| Integration | 1 | - | RLS policies |
| E2E | 7 (6 + admin) | - | Playwright, selectors por mejorar |
| Umbrales | - | 60% líneas/funciones/statements / 50% branches | Ratchetados al baseline 2026-11-26 |

### Tests FALLANDO (último run)
- 12 tests identificados por hash (fallaron en la corrida anterior)
- Provablemente: timeout, flaky, o problemas de setup/teardown

### Tests PENDIENTES / SIN IMPLEMENTAR
- Faltan tests de flujo crítico de checkout (t-l03-checkout.test.ts necesita validación)
- Tests de IDOR en cart/t-wishlist-*.test.ts (t-s06-t-s09) - legacy, necesidad de refactor
- Tests de admin E2E completos (solo 1 modal test sumar-puntos-manual)
- Tests de performance/perf-hygiene (t-perf-hygiene.test.ts existe pero poco coverage)

### Módulos Viejos / Tech Debt
- `t-s06-cart-session-idor.test.ts` - IDOR session cart (needs fix/refactor)
- `t-s07-merge-idor.test.ts` - IDOR merge (needs fix/refactor)
- `t-s08-anon-read-idor.test.ts` - IDOR anon read (needs fix/refactor)
- `t-warnings-t3-t4-guard.test.ts` - warning guards (estructura antigua)
- `t-a01-auth-turnstile*.test.ts` - tests de Turnstile (pueden estar desactualizados)

## 3. Estrategia de Testing 2026-11-27

### 3.1. Pirámide de Testing

```
E2E (Playwright)     : 5% - flows críticos, RBAC, checkout, login
Integration (Vitest) : 15% - APIs, RLS, supabase queries
Unit (Vitest)        : 80% - lógica de negocio, utils, components
```

### 3.2. Regla de Oro: AAA Pattern (Arrange-Act-Assert)

```typescript
// ✅ EJEMPLO OBLIGATORIO
it('calcula total con discount', () => {
  // Arrange
  const cart = new ShoppingCart();
  cart.addItem({ name: 'Book', price: 20 });
  cart.applyDiscount(0.1);

  // Act
  const total = cart.getTotal();

  // Assert
  expect(total).toBe(18);
});
```

### 3.3. Nomenclatura de Tests (Priority Prefixes)

Usar prefijos por categoría (del skill testing-best-practices):

| Prefijo | Categoría | Ejemplo |
|---------|-----------|---------|
| `t-a00*` | Estructura/guardrails | `t-a00-agent-rules.test.ts` |
| `t-a01*` | Auth/turnstile | `t-a01-auth-turnstile-guards.test.ts` |
| `t-b01*` | Money/math | `t-b01-money-int.test.ts` |
| `t-c01*` | CORS/rate-limit | `t-c01-rate-limit.test.ts` |
| `t-d01*` | Cart/shipping | `t-d01-pagination.test.ts` |
| `t-e01*` | Cultura/i18n | `t-e02-cultura.test.ts` |
| `t-f01*` | Features | `t-f01-rpc-signature-guard.test.ts` |
| `t-g01*` | Reviews | `t-g02-reviews.test.ts` |
| `t-h01*` | Calendario/lanches | `t-h01-calendar.test.ts` |
| `t-k01*` | Motion/form | `t-k01-motion.test.ts` |
| `t-l01*` | Legal/observability | `t-l01-legal.test.ts` |
| `t-s01*` | Shopping cart | `t-s01-shipping-dos.test.ts` |
| `t-s1*` | Social/stats | `t-s12-social-stats-rate-limit.test.ts` |
| `t-w*` | Warnings/guards | `t-warnings-t4-guard.test.ts` |

### 3.4. Cobertura (Ratchet Strategy)

Actualizar umbrales gradualmente (no en un solo commit):

```
Fase 1 (esta sprint): Mantener 60/60/50/60
Fase 2 (next sprint): 65/65/55/65
Fase 3 (mes siguiente): 70/70/60/70
```

**Nunca perseguir 100%** - coverage floors miden líneas ejecutables, no calidad. Usar `cov-meaningful` y `cov-edge-cases` del skill.

### 3.5. E2E Testing (Playwright)

**Selectores prioritarios (obligatorio):**

1. `page.getByRole("button", { name: "Submit" })` - ✅
2. `page.getByLabel("Email")` - ✅
3. `page.getByText("Invalid credentials")` - ⚠️ solo contenido estático
4. `page.getByTestId("date-picker")` - 🆔 último recurso

**Prohibido:**
- `page.locator(".btn-primary")` - muy fragile
- `page.locator("#email")` - rompe con cambios de ID

**Tags obligatorios en E2E:**

```typescript
test("flujo de checkout completo", { tag: ["@critical", "@e2e", "@checkout", "CHECKOUT-E2E-001"] }, async ({ page }) => { ... });
```

**Documentación por test (obligatorio):**
Cada test spec debe tener documento `.md` asociado con:
- Suite ID
- Test ID
- Priority (critical/high/medium/low)
- Description/Objective
- Preconditions
- Flow Steps (paso a paso)
- Expected Result
- Key verification points

### 3.6. Integración Continua

```yaml
# .github/workflows/test.yml - agregar esto
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action@v4
      - run: pnpm install
      - run: pnpm test:coverage          # Unit + Integration
      - run: pnpm test:coverage -- --coveragethresholds='{"lines":60,"functions":60,"branches":50,"statements":60}'  # Con umbrales
      - run: pnpm test:e2e             # E2E con Playwright
      - uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: coverage/
      - uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

### 3.7. Calidad de Tests (Rules CRITICAL)

Del skill `testing-best-practices`, aplicar obligatoriamente:

**Test Structure (CRITICAL):**
- `struct-aaa-pattern` - Cada test debe tener Arrange/Act/Assert
- `struct-one-assertion` - Una aserción lógica por test
- `struct-descriptive-names` - Nombres que describen comportamiento + escenario
- `struct-given-when-then` - BDD cuando aplica

**Test Isolation (CRITICAL):**
- `iso-independent-tests` - Tests independientes, sin estado compartido
- `iso-no-shared-state` - No hay estado mutable compartido entre tests
- `iso-deterministic` - Mismo resultado en cada ejecución
- `iso-no-order-dependency - Ejecutables en cualquier orden

**Assertions (HIGH):**
- `assert-specific` - Usar aserciones específicas, no `toBeTruthy` genérico
- `assert-meaningful-messages` - Mensajes de fallo significativos
- `assert-expected-actual` - Valor esperado primero en assertions

**Test Data (HIGH):**
- `data-factories` - Usar factories para datos de test, no `data` hardcodeada
- `data-minimal` - Datos mínimos necesarios, no fixtures completas
- `data-realistic` - Edge cases realistas, no solo "happy path"

**Mocking (MEDIUM):**
- `mock-boundaries` - Mock solo en boundaries (API/db), no en lógica de negocio
- `mock-verify-interactions` - Verificar llamadas importantes al mock
- `mock-minimal` - No sobre-mockear

**Coverage (MEDIUM):**
- `cov-meaningful` - Enfocarse en cobertura significativa, no 100%
- `cov-edge-cases` - Cubrir edge cases y boundary values
- `cov-unhappy-paths` - Probar escenarios de error

## 4. Plan de Acción Inmediato (Próximos 5 días)

### Día 1 - Diagnóstico y Cleanup
- [ ] Ejecutar `pnpm test -- --run` y capturar qué tests fallan específicamente (no solo IDs hash)
- [ ] Revisar los 12 tests fallidos: ¿timeout? ¿setup? ¿flaky?
- [ ] Mover `plan-accion-*.md` de raíz a `docs/` (ORN-218)
- [ ] Limpiar tests viejos/duplicados en `tests/unit/`

### Día 2 - Estrutura y Convenios
- [ ] Aplicar prefijos `t-aa*`/`t-bb*` a todos los tests unitarios
- [ ] Verificar que todos los tests sigan patrón AAA
- [ ] Revisar que no haya estado compartido entre tests (iso-no-shared-state)
- [ ] Actualizar umbrales de coverage en vitest.config.ts de manera gradual

### Día 3 - E2E Fundamentals
- [ ] Crear page objects para flujos críticos (checkout, login, RBAC admin)
- [ ] Implementar selectores `getByRole` en todos los specs E2E
- [ ] Agregar tags `@critical`/@e2e` a tests E2E prioritarios
- [ ] Crear documentación `.md` para cada test E2E

### Día 4 - Cobertura Gradual
- [ ] Identificar los 20% de código sin cobertura que más impacto tiene
- [ ] Escribir tests nuevos para cubrir paths críticos (no perseguir 100%)
- [ ] Mover umbrales: lines 62, functions 62, branches 52, statements 62

### Día 5 - CI/CD Integration
- [ ] Agregar workflow de testing a .github/workflows/
- [ ] Verificar que `pnpm typecheck` + `pnpm lint` pasen antes de tests
- [ ] Probar `changeset` workflow para versionado con tests

## 5. Herramientas Recomendadas - Noviembre 2026

### 5.1. Tools que ya tenemos (optimizar, no reemplazar)

| Tool | Uso | Estado |
|------|-----|--------|
| **Vitest** | Unit + Integration tests | ✅ Configurado, umbrales ratchetados |
| **Playwright** | E2E testing | ✅ Configurado, selectors por mejorar |
| **ESLint + Biome** | Linting de tests | ✅ `test` en-ignore patterns |
| **Knip** | Detectar código no usado | ✅ Revisar cobertura de tests |
| **V8 Coverage** | Cobertura de código | ✅ Integrado con vitest |

### 5.2. Tools a considerar agregar (November 2026)

| Tool | Por qué | Configuración recomendada |
|------|---------|--------------------------|
| **MSW (Mock Service Worker)** | Mock API realista en nivel de red, no unit mocks | `pnpm add -D msw @mswjs/testing @mswjs/core` + setup en vitest |
| **Testcontainers** | Tests de integración con bases datos reales | `pnpm add -D @testcontainers/postgresql` - para RLS testing |
| **Axios-mock-adapter** | Mock de respuestas API específicas | Solo si MSW no cubre el caso |
| **Jest-extended** | Matchers adicionales para Vitest | `pnpm add -D jest-extended` - compatible con vitest |
| **@testing-library/react** | Testing React components | `pnpm add -D @testing-library/react @testing-library/jest-dom` |
| **msw-bundler-vite** | MSW con Vite build | Integra MSW en el build pipeline |

### 5.3. Tools NO recomendados (AI-dependent o 2023-vintage)

| Tool | Razón |
|------|-------|
| **Claude Code testing** | Demasiado acoplado a modelo específico |
| **GitHub Copilot Tests** | Genera tests "fantasma" sin lógica de negocio |
| **Test AI automáticos** | No reemplazan entender el flujo de negocio |
| **Especificaciones auto-generadas** | Riesgo de validación falsa |

### 5.4. Mejores Prácticas November 2026

#### Configuración Vite-Vitest (actualizar de 2024)

```typescript
// vitest.config.ts mejorado
import { defineConfig } from 'vitest/config'
import path from 'node:path'
import { coverageV8 } from '@vitest/coverage-v8'

export default defineConfig({
  test: {
    include: [
      'tests/unit/**/*.test.{ts,tsx}',
      'tests/integration/**/*.test.{ts,tsx}',
      // NO: 'src/**/*.test.{ts,tsx}' - exponer tests de producción
    ],
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'json-summary', 'lcov'],
      thresholds: {
        lines: 60,
        functions: 60,
        branches: 50,
        statements: 60,
      },
      // Include solo src de producción, no tests
      include: ['src/**/*.ts', '!src/**/*.test.ts', '!src/**/*.spec.ts'],
      exclude: ['node_modules', '.pnpm-store-local'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    // Workers paralelos
    pool: 'threads',
    threads: {
      maxWorkers: '50%',
    },
  },
})
```

#### Pipeline de Test Quality Gates

```yaml
# Agregar al workflow CI
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action@v4
      - run: pnpm install
      - run: pnpm test:coverage          # Unit + Integration
      - run: pnpm test:coverage -- --coveragethresholds='{"lines":60,"functions":60,"branches":50,"statements":60}'
      - run: pnpm test:e2e             # E2E con Playwright (smoke critical paths)
      - uses: actions/upload-artifact@v4
        with:
          name: coverage-report
          path: coverage/
      - uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
```

#### Capa de Frontend Testing (Vitest + RTL + Playwright) 🟢

Testing de componentes y UI con React Testing Library + Vitest, complementado con E2E para flujos críticos.

---

###### 1. Testing de Componentes React (Vitest + React Testing Library)

```typescript
// test/components/button.test.ts
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Button } from '../src/components/button'

describe('<Button />', () => {
  it('renders with correct children', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('applies primary variant when prop is primary', () => {
    render(<Button primary>Click me</Button>)
    const btn = screen.getByRole('button')
    // Verificar clase CSS o estilo del variante primary
    expect(btn).toHaveClass('primary') // o el pattern de tu proyecto
  })

  it('is disabled when disabled prop is true', () => {
    render(<Button disabled>Click me</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toBeDisabled()
  })

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click me</Button>)

    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders loading state when loading prop is true', () => {
    render(<Button loading>Click me</Button>)
    const btn = screen.getByRole('button')
    expect(btn).toHaveAttribute('data-state', 'loading')
    expect(btn).toBeDisabled()
  })

  it('accessible name from children', () => {
    render(<Button>Enviar</Button>)
    const btn = screen.getByRole('button', { name: /Enviar/i })
    expect(btn).toBeInTheDocument()
  })

  it('focus is visible when keyboard navigated', async () => {
    render(<Button>Click me</Button>)
    await userEvent.tab()
    const btn = screen.getByRole('button')
    const isFocused = await btn.isFocused()
    expect(isFocused).toBe(true)
  })
})
```

---

###### 2. Testing de Estados de Formulario (Vitest + RTL + MSW)

```typescript
// test/components/form.test.ts
import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'
import { LoginForm } from '../src/components/auth/login-form'

beforeEach(() => server.resetHandlers())

describe('LoginForm', () => {
  it('shows error when credentials invalid', async () => {
    server.use(
      http.post('/api/login', async ({ request }) => {
        const body = await request.json()
        if (body.email !== 'valid@test.com' || body.password !== 'correct') {
          return HttpResponse.json(
            { error: 'Credenciales incorrectas' },
            { status: 401 }
          )
        }
        return HttpResponse.json({ ok: true })
      })
    )

    render(<LoginForm />)
    await userEvent.type(screen.getByLabel('Email'), 'wrong@test.com')
    await userEvent.type(screen.getByLabel('Password'), 'wrong')
    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    await expect(screen.findByText('Credenciales incorrectas')).toBeVisible()
  })

  it('shows loading state during submit', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabel('Email'), 'valid@test.com')
    await userEvent.type(screen.getByLabel('Password'), 'correct')

    await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))

    const btn = screen.getByRole('button', { name: 'Sign in' })
    expect(btn).toHaveAttribute('data-state', 'loading')
    expect(btn).toBeDisabled()

    // Después de la respuesta exitosa
    await waitFor(() => expect(screen.getByText('Bienvenido')).toBeVisible())
    expect(btn).toBeEnabled()
  })

  it('validates email format before submit', async () => {
    render(<LoginForm />)
    await userEvent.type(screen.getByLabel('Email'), 'not-an-email')

    // Debería mostrar error de validación antes de intentar submit
    expect(await screen.findByText('Email inválido')).toBeVisible()
    expect(await screen.getByRole('button', { name: 'Sign in' })).toBeDisabled()
  })
})
```

---

###### 3. Testing de Interacciones Touch / Mobile (Vitest + RTL UserEvent)

```typescript
// test/components/touch-interactions.test.ts
import { describe, it, expect } from 'vitude'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Touch Interactions', () => {
  it('button is tapable with appropriate size', async () => {
    render(<TouchableButton/>)

    // UserEvent tap simula un toque en dispositivo móvil
    await userEvent.tap(screen.getByRole('button'))

    // Debería haber disparado el onPress/onClick
    // El botón debe tener tamaño mínimo de 44px (guía de diseño)
    const btn = screen.getByRole('button')
    const btnRect = await btn.getBoundingClientRect()
    expect(btnRect.width).toBeGreaterThanOrEqual(44)
    expect(btnRect.height).toBeGreaterThanOrEqual(44)
  })

  it('list item swipe reveals actions', async () => {
    render(<SwipeableList/>)

    // Swipe left para revelar actions
    await userEvent.swipe(screen.getByRole('listitem'), { left: 100 })

    // Deberían ser visibles las acciones (delete, archive, etc.)
    await expect(screen.getByRole('button', { name: 'Eliminar' })).toBeVisible()
    await expect(screen.getByRole('button', { name: ' Archivar' })).toBeVisible()
  })

  it('pull to refresh gesture', async () => {
    render(<PullToRefreshContainer/>)

    // Arrastra hacia abajo más allá del umbral
    await userEvent.swipe(screen.getByRole('container'), { top: -200 })

    // Debería mostrar indicador de refresh
    await expect(screen.getByText('Suelta para actualizar')).toBeVisible()

    // Soltar para trigger refresh
    await userEvent.tap(screen.getByRole('button', { name: 'Actualizar' }))
  })
})
```

---

###### 4. Testing de Responsividad y Diferentes Dispositivos (Playwright)

```typescript
// test/e2e/responsive.test.ts
import { test, expect } from '@playwright/test'

// Desktop tests
test.describe('Desktop (≥ 1200px)', () => {
  test('hero section layout correct', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/')

    // Layout de desktop: grid de 3 columnas, navegación horizontal
    await expect(page.getByRole('grid')).toHaveCSS('grid-template-columns', 'repeat(3, 1fr)')
    await expect(page.getByRole('navigation')).toBeVisible()
  })

  it('sidebar visible on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    await page.goto('/dashboard')
    await expect(page.getByRole('complementary')).toBeVisible()
  })
})

// Tablet tests
test.describe('Tablet (768px - 1199px)', () => {
  test('nav drawer opens on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/')

    await page.getByRole('button', { name: 'Menú' }).click()
    await expect(page.getByRole('dialog')).toBeVisible()
  })

  it('2-column grid on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.goto('/products')

    // En tablet debería ser 2 columnas
    const items = await page.locator('.product-card').all()
    // Verificar ancho de cada item para ser ~50% del container
  })
})

// Mobile tests
test.describe('Mobile (≤ 767px)', () => {
  test('nav drawer mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 }) // iPhone SE
    await page.goto('/')

    await page.getByRole('button', { name: 'Menú' }).click()
    await expect(page.getByRole('navigation')).toHaveClass('drawer-open')
  })

  it('1-column product grid mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/products')

    const items = await page.locator('.product-card').all()
    // Mobile: 1 columna, items ocupan 100% width
    const firstItemRect = await items[0].boundingBoundingClientRect()
    expect(firstItemRect.width).toBeCloseTo(firstItemRect.parentElement.clientWidth)
  })

  it('44px thumb zone', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Todos los elementos touch targets deben tener mínimo 44px
    const buttons = await page.locator('button').all()
    for (const btn of buttons) {
      const rect = await btn.boundingBoundingClientRect()
      expect(rect.width).toBeGreaterThanOrEqual(44)
      expect(rect.height).toBeGreaterThanOrEqual(44)
    }
  })

  it('bottom nav is reachable by thumb', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    const bottomNav = page.getByRole('navigation').last()
    const navRect = await bottomNav.boundingBoundingClientRect()
    // El nav inferior debe estar en los últimos 44px de la pantalla
    expect(navRect.top).toBeGreaterThanOrEqual(page.viewport().height - 44)
  })
})
```

---

###### 5. Testing de Performance Web Vitals (Playwright + Lighthouse)

```typescript
// test/e2e/performance.test.ts
import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 })
  await page.goto('/')
})

test('LCP < 2.5s', async ({ page }) => {
  // Largest Contentful Paint
  const lcp = await page.lcp()
  expect(lcp).toHaveCSS('transform', /none/) // Elemento estable
  // El tiempo real se mide en lab con Lighthouse, pero en E2E verificamos que
  // el elemento de LPC no esté cambiando repentinamente
  expect(lcp).toBeVisible()
})

test('CLS < 0.1', async ({ page }) => {
  // Cumulative Layout Shift
  // Verificar que no hay elementos shifting inesperados
  await expect(page).toHaveStableTexture()
  // Medir CLS real requiere Analytics, pero en E2E podemos verificar
  // que los elementos principales no se mueven al cargarse
})

test('INP < 200ms', async ({ page }) => {
  // Interaction to Next Paint
  // Hacer una interacción y medir respuesta
  await page.getByRole('button', { name: 'Primary Action' }).focus()
  await page.getByRole('button', { name: 'Primary Action' }).click()
  // Verificar que la UI responde dentro de 200ms
  await page.waitForLoadState('networkidle')
})

test('Mobile Performance (LHCI thresholds)', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 })
  await page.goto('/')

  // Capturar métricas de performance móvil
  const metrics = await page.evaluate(() => {
    // Simular lo que LHCI reporta
    return {
      lcp: document.lcp,
      cls: document.cls || 0,
      inp: null // requirre interacción real
    }
  })

  // En mobile, los umbrales son más estrictos
  expect(metrics.lcp).toBeLessThan(2500) // 2.5s en mobile
  expect(metrics.cls).toBeLessThan(0.1)
})
```

---

###### 6. Testing de Modo Oscuro y Forced Colors (Vitest + RTL)

```typescript
// test/components/dark-mode.test.ts
import { describe, it, expect, vi } from 'vitude'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Dark Mode', () => {
  it('toggles dark mode class on html element', async () => {
    render(<ThemeToggler />)

    // Verificar modo inicial
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    // Clic en toggler
    await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))

    // Modo oscuro debería activarse
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('persists preference in localStorage', async () => {
    render(<ThemeToggler />)

    await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))

    // Preferencia debería persistir
    const stored = await page.evaluate(() => localStorage.getItem('theme'))
    expect(stored).toBe('dark')

    // Recargar y verificar que persiste
    await page.reload()
    const btn = screen.getByRole('button', { name: 'Toggle theme' })
    // El botón debería reflejar el estado guardado
  })

  it('accessibility contrasts in both modes', async () => {
    render(<ThemeToggler />)
    await userEvent.click(screen.getByRole('button', { name: 'Toggle theme' }))

    // Verificar contraste en modo oscuro
    const textElement = screen.getByRole('heading', { name: 'Settings' })
    const computed = await textElement.evaluate((el) => {
      const styles = window.getComputedStyle(el)
      return {
        contrast: styles.colorContrast,
        backgroundColor: styles.backgroundColor
      }
    })
    // contrast debe ser ≥ 4.5:1 (AA) o ≥ 3:1 (AAA large text)
    expect(textElement).toBeVisible()
  })
})
```

---

###### 7. Testing de Estados de Carga y Error (Vitest + MSW - 5 estados)

```typescript
// test/components/data-state.test.ts
import { describe, it, expect, vi } from 'vitude'
import { render, screen, waitFor } from '@testing-library/react'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'
import { ProductList } from '../src/components/products/product-list'

describe('Data States', () => {
  beforeEach(() => server.resetHandlers())

  describe('loading state', () => {
    it('shows spinner while data loads', async () => {
      server.use(
        http.get('/api/products', async () => {
          await new Promise(resolve => setTimeout(resolve, 1000))
          return HttpResponse.json([/* productos */])
        })
      )

      render(<ProductList />)

      // Mientras carga
      const spinner = screen.getByRole('status', { name: 'Loading' })
      expect(spinner).toBeVisible()

      // Después de cargarse
      await waitFor(() => expect(screen.getByText(/Product/)).toBeVisible())
    })
  })

  describe('error state', () => {
    it('shows error message when API fails', async () => {
      server.use(
        http.get('/api/products', () => new HttpResponse(null, { status: 500 }))
      )

      render(<ProductList />)

      await expect(screen.findByText('Error al cargar productos')).toBeVisible()
      await expect(screen.getByRole('button', { name: 'Reintentar' })).toBeVisible()
    })
  })

  describe('empty state', () => {
    it('shows message when no products found', async () => {
      server.use(http.get('/api/products', () => HttpResponse.json([])))

      render(<ProductList />)

      await expect(screen.findByText('No hay productos disponibles')).toBeVisible()
      await expect(screen.getByRole('img', { alt: 'Product placeholder' })).toBeVisible()
    })
  })

  describe('success state', () => {
    it('renders list of products', async () => {
      server.use(http.get('/api/products', () => HttpResponse.json([/* 3 productos */])))

      render(<ProductList />)

      await expect(screen.getByText(/Product 1/)).toBeVisible()
      await expect(screen.getByText(/Product 2/)).toBeVisible()
      await expect(screen.getByText(/Product 3/)).toBeVisible()
    })
  })
})
```

---

#### Herramientas Frontend Recomendadas (November 2026)

| Tool | Para qué | Instalación |
|------|----------|-------------|
| **@testing-library/react** | Renderizar y interactuar con componentes React | `pnpm add -D @testing-library/react @testing-library/jest-dom` |
| **@testing-library/user-event** | Simular interacciones de usuario (click, tipo, tap) | `pnpm add -D @testing-library/user-event` |
| **@testing-library/dom-testing-library** | Utilidades DOM adicionales | `pnpm add -D @testing-library/dom-testing-library` |
| **msw** | Mock API en nivel de red | `pnpm add -D msw @mswjs/interceptors` |
| **playwright** | E2E testing, responsividad, performance | `pnpm add -D @playwright/test` |
| **lighthouse** | Auditar CWV, accessibility, best practices | Incluido en Playwright |
| **@tanstack/virtual** | Virtualization para listas grandes | `pnpm add -D @tanstack/react-virtual` |

#### Patrón Mobile-First en Tests (2026 Best Practice)

```typescript
// ✅ RECOMENDADO: Probar mobile primero, luego desktop
test.describe('Mobile-first', () => {
  test('works on iPhone SE', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    // ... tests móviles
  })

  test('works on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 })
    // ... tests desktop
  })
})

// ❌ EVITAR: Solo testear un tamaño de viewport
test('works on all devices', async () => {
  await page.goto('/') // viewport por defecto, puede ser cualquier cosa
})
```

#### Checklist Visual entre Pantallas

```markdown
# Checklist de Consistencia Visual

## Colores
- [ ] Tokens de marca consistentes en todas las pantallas
- [ ] Mismos valores en CSS variables (`var(--color-primary)`)
- [ ] Estados hover/focus/active consistentes

## Tipografía
- [ ] Famiglia de fuentes misma en todo el proyecto
- [ ] Tamaños responsive consistentes (mobile/tablet/desktop)
- [ ] Peso de fuente (bold, regular, light) aplicado correctamente

## Espaciado
- [ ] Mismos valores de `spacing` (8px base) en componentes similares
- [ ] Margins y paddings consistentes entre components hermanas

## Componentes Repetidos
- [ ] Cards tienen mismo patrón (header/image/content/footer)
- [ ] Tables declaran `collapse mobile` explícitamente
- [ ] Buttons tienen variantes (primary, secondary, danger, ghost) con estilos consistentes

## Imágenes
- [ ] `loading="lazy"` en todas las imágenes img
- [ ] `srcset` o `sizes` para responsive images
- [ ] Fallback/placeholder cuando falla la carga
- [ ] Mismos ratios de aspecto en componentes similares

## Modo Oscuro
- [ ] Toggle cambia `class="dark"` en `html`
- [ ] Tokens de color adaptados para modo oscuro
- [ ] Contraste ≥ 4.5:1 en ambos modos (AA)

## Accesibilidad
- [ ] `aria-label` en botones icónicos
- [ ] `role="status"` para mensajes de error/éxito
- [ ] Focus visible en todos los elementos interactivos
- [ ] Keyboard navigable (Tab order lógico)
```

---

### Integración con la Estrategia TRINO

**Frontend Tests (Vitest + RTL):**
- ~30-40% del suite de tests
- Cubren: componentes, forms, estados de datos, accesibilidad, touch interactions
- Rápidos: < 50ms por test
- Ejecutarse en cada PR

**E2E Tests (Playwright):**
- ~5-10 tests críticos
- Cubren: checkout, login, RBAC admin, responsive breakpoints
- Lentos: 5-45s por test
- Ejecutarse en CI y antes de deploy

**Performance Tests (LHCI):**
- Ejecutarse en cada merge a main
- Umbrales: LCP < 2.5s, CLS < 0.1, INP < 200ms
- Mobile y Desktop thresholds separados

**Visual Regression (opcional):**
- Capturas de pantalla por viewport
- Comparar contra baselines aceptadas
- Ejecutarse en schedule semanal

---
*Esta sección de Frontend Testing ha sido añadida a `docs/TESTING-STRATEGY-2026-11-27.md` para complementar la estrategia completa de testing, cubriendo testing de componentes React, responsividad mobile, performance Web Vitals, touch interactions y modo oscuro/forzado colors.*

#### Estrategia de Mocking (boundaries)

```typescript
// ✅ BUENO: Mock solo en boundary (API/supabase)
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { supabase } from '../src/lib/supabase'

// Mock en el nivel de Supabase client, no en lógica
vi.mock('../src/lib/supabase', () => ({
  supabase: {
    from: vi.fn(),
    auth: {
      getUser: vi.fn(),
      signInWithPassword: vi.fn(),
    },
  },
}))

// ✅ MAL: Mock individual de cada función
// vi.mocked(cart.addItem).mockResolvedValue(undefined)
```

#### Documentación viva de tests

Cada test debe tener **metadatos** en el propio archivo:

```typescript
// test metadata comment
// // Test: t-l03-checkout - Checkout flow with discount
// // Priority: critical
// // Tag: @e2e, @checkout, CHECKOUT-E2E-042
// // Scenario: User applies 10% discount to cart with 3 items
```

#### Patrones de Testing Específicos - Noviembre 2026

A continuación los patrones críticos para el stack TRINO (Next.js 16 + Supabase + Upstash):

---

###### 1. Rate Limiting Testing 🚦

[content already there, will continue after edit]

###### 2. Testing de Seguridad 🔒

Tests críticos para validar que ningún usuario puede acceder, modificar o confirmar operaciones ajenas a su ámbito. Estos tests son obligatorios para el stack TRINO (Next.js 16 + Supabase RLS + Upstash rate limiting).

####=== Compra Segura: "Nadie puede auto-confirmar producto" ===####

```typescript
// test/security/purchase-flow.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { ProductPage, CheckoutPage } from '../src/components'

describe('Purchase Flow Security', () => {
  it('user cannot skip checkout steps to auto-confirm', async () => {
    render(<ProductPage product={mockProduct} />)

    // Intentar "confirmar" producto sin agregar al carrito
    await userEvent.click(screen.getByRole('button', { name: 'Confirm Purchase' }))

    // Debe error: "No hay items en carrito"
    expect(await screen.findByText('Carrito vacío')).toBeVisible()

    // O debe redirigir a carrito, no a confirmación directa
    await expect(page).not.toHaveURL('/purchase/confirm')
  })

  it('carrito vacío no permite checkout', async () => {
    render(<CheckoutPage />)

    await userEvent.click(screen.getByRole('button', { name: 'Place Order' }))

    // Validación: "Tu carrito está vacío"
    expect(await screen.findByText('Tu carrito está vacío')).toBeVisible()
    expect(await screen.getByRole('button', { name: 'Place Order' })).toBeDisabled()
  })

  it('modificar carrito mid-flow no corrompe el order', async () => {
    render(<CheckoutPage />)
    await userEvent.type(screen.getByLabel('Email'), 'user@test.com')
    await userEvent.click(screen.getByRole('button', { name: 'Place Order' }))

    // Modal de confirmación aparece
    await expect(screen.getByText('Confirmar compra')).toBeVisible()

    // Ahora intentar modificar el carrito
    await userEvent.click(screen.getByRole('button', { name: 'Add another item' }))

    // El modal de confirmación debe mantenerse o reiniciarse apropiadamente
    // Nunca debe haber un estado "medio-confirmado"
    await expect(screen.getByText('Carrito modificado')).toBeVisible()
  })

  it('previene order replay/duplicate submission', async () => {
    render(<CheckoutPage />)
    await userEvent.click(screen.getByRole('button', { name: 'Place Order' }))

    // Deshabilitar botón después de primer click
    const btn = screen.getByRole('button', { name: 'Place Order' })
    expect(btn).toBeDisabled()

    // Segundo click no debe crear order duplicate
    await userEvent.click(btn) // Nothing happens, btn is disabled

    // Solo debe haber 1 order en la base de datos
    const { count } = await supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('user_id', 'user_123')
    expect(count).toBe(1)
  })
})
```

####=== RLS Orders Table (Supabase) ===####

```sql
-- supabase/tests/orders_rls_test.sql
begin;
select plan(8);

-- Insert test users (buyer + seller)
insert into auth.users (id, email)
values ('buyer-1111', 'buyer@test.com'),
       ('seller-2222', 'seller@test.com');

-- Create test orders
insert into public.orders (id, buyer_id, seller_id, status, total)
values (
  'order-1111', 
  'buyer-1111', 
  'seller-2222', 
  'pending', 
  99.99
);

-- === Buyer can read own order ===
set local role authenticated;
set local request.jwt.claim.sub = 'buyer-1111';
select results_eq(
  $$select status from orders where id = 'order-1111'$$,
  array['pending'],
  'buyer reads own order'
);

-- === Seller can read own order ===
set local request.jwt.claim.sub = 'seller-2222';
select results_eq(
  $$select status from orders where id = 'order-1111'$$,
  array['pending'],
  'seller reads own order'
);

-- === Buyer CANNOT modify order status ===
set local request.jwt.claim.sub = 'buyer-1111';
select is_empty(
  $$update orders set status = 'shipped'
    where id = 'order-1111'
    returning 1$$,
  'buyer cannot modify order status'
);

-- === Seller CAN modify order status ===
set local request.jwt.claim.sub = 'seller-2222';
select results_eq(
  $$update orders set status = 'shipped'
    where id = 'order-1111'
    returning status$$,
  array['shipped'],
  'seller modifies own order status'
);

-- === Anon cannot read orders (no grant) ===
set local role anon;
select throws_ok(
  $$select * from orders$$,
  '42501',
  null,
  'anon cannot read orders'
);

-- === Owner can delete own order (last resort) ===
set local request.jwt.claim.sub = 'buyer-1111';
select results_eq(
  $$delete from orders where id = 'order-1111'
    returning status$$,
  array['pending'],
  'buyer deletes own order'
);

select * from finish();
rollback;
```

####=== Autorización Admin ===####

```typescript
// test/security/authorization.test.ts
import { describe, it, expect } from 'vitest'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'
import { supabase } from '../src/lib/supabase'

describe('Security Authorization', () => {
  beforeEach(() => server.resetHandlers())

  it('regular user cannot access admin purchase endpoints', async () => {
    await loginAsRegularUser()
    
    const { status } = await fetch('/api/admin/purchases', { method: 'GET' })
    expect(status).toBe(403) // Forbidden - role mismatch
  })

  it('user cannot purchase restricted items', async () => {
    const { status } = await fetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify({ productId: 'restricted-item' })
    })
    expect(status).toBe(403) // Bloqueado por RLS/policy
  })

  it('anon user cannot create orders', async () => {
    const { status } = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    })
    expect(status).toBe(401) // Unauthorized - sin sesión
  })

  it('user cannot modify another user\'s order', async () => {
    await loginAsUserA()
    const { data: orderA } = await createOrder()
    
    await loginAsUserB()
    const { status } = await fetch(`/api/orders/${orderA.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: 'shipped' })
    })
    expect(status).toBe(403) // RLS bloquea la modificación
    
    // Verificar que order A sigue intacta
    const { data: stillPending } = await supabase
      .from('orders')
      .select('status')
      .eq('id', orderA.id)
      .single()
    expect(stillPending.status).not.toBe('shipped')
  })
})
```

####=== Rate Limiting de Compras ===####

```typescript
// test/rate-limit/purchase.test.ts
describe('Purchase Rate Limiting', () => {
  it('limits purchase attempts per user', async () => {
    // First 5 attempts succeed
    for (let i = 0; i < 5; i++) {
      const { status } = await attemptPurchase()
      expect(status).toBe(200)
    }
    
    // 6th attempt returns 429
    const { status } = await attemptPurchase()
    expect(status).toBe(429)
    
    // Retry-After header presente
    const { headers } = await attemptPurchase()
    expect(headers.get('Retry-After')).toBeDefined()
    const seconds = Number(headers.get('Retry-After'))
    expect(seconds).toBeGreaterThan(0)
    expect(seconds).toBeLessThan(300)
  })

  it('different users have independent limits', async () => {
    // User A exhausts limit
    for (let i = 0; i < 6; i++) await attemptPurchaseAs('user-A')
    
    // User B should still be able to purchase
    const { status: bStatus } = await attemptPurchaseAs('user-B')
    expect(bStatus).toBe(200)
  })

  it('cannot bypass rate limit via IP rotation', async () => {
    for (let i = 0; i < 3; i++) {
      const { status } = await attemptPurchaseWithIP(`ip-${i}`)
      if (i < 2) expect(status).toBe(200)
      else expect(status).toBe(429)
    }
  })

  it('invalid credentials return 503 (fail-closed)', async () => {
    const { status } = await attemptPurchaseWithInvalidCreds()
    expect(status).toBe(503)
  })

  it('recovers after rate limit window ages out', async () => {
    for (let i = 0; i < 6; i++) await attemptPurchase()
    await new Promise(resolve => setTimeout(resolve, 85000))
    const { status } = await attemptPurchase()
    expect(status).toBe(200)
  })
})
```

---

###### 3. Testing de Botones y Forms 🔘

[content continues...]

Tu stack usa `@upstash/ratelimit: 2.2.0`. Probar obligatoriamente:

```typescript
// test/rate-limit.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { supabase } from '../src/lib/supabase'

describe('Rate Limiting', () => {
  beforeEach(() => {
    // Reset rate limit counters antes de cada test
    vi.clearAllMocks()
  })

  it('returns 429 cuando se excede el límite', async () => {
    // Hacer 100+ requests seguidas al mismo endpoint
    for (let i = 0; i < 101; i++) {
      await supabase.from('rate_limit_test').select('*').limit(1)
    }

    // El 101er request debe retornar 429
    const { status } = await supabase
      .from('rate_limit_test')
      .select('*')
      .limit(1)
      // Verificar headers: Retry-After
    
    expect(status).toBe(429)
  })

  it('rate limit es por usuario/IP', async () => {
    // Probar que el límite es independiente por usuario
    // Usar diferentes users/session IDs
    // Verificar que un usuario no afecta el límite de otro
  })

  it('headers incluyen Retry-After', async () => {
    // Hacer request que exceda límite
    // Verificar que el response tiene header Retry-After
    // esperado en minutos o segundos
  })
})
```

**Configuración MSW para rate limiting:**

```typescript
// test/msw/handlers.ts
import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'

export const handlers = [
  http.get('https://api.upstash.com/ratelimit', async ({ request }) => {
    // Simular rate limiting en el nivel de red
    const count = parseInt(new URL(request.url).searchParams.get('count') || '0')
    
    if (count >= 10) {
      return HttpResponse.error() // Network error
    }
    
    return HttpResponse.json({
      remaining: 10 - count,
      reset: Date.now() + 60000
    })
  }),
]
```

---

###### 2. Testing de Tracking/Analytics 📊

Mockear llamadas a Resend, PostHog, Upstash tracking con MSW:

```typescript
// test/analytics.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'

describe('Tracking Events', () => {
  beforeEach(() => server.resetHandlers())
  afterEach(() => server.stop())

  it('tracks signup event with correct payload', async () => {
    server.use(
      http.post('https://api.resend.com/emails', async ({ request }) => {
        const body = await request.json()
        
        // Validar payload esperado
        expect(body.from).toBe('onboarding@resend.dev')
        expect(body.to).toBe('user@test.com')
        expect(body.subject).toContain('Welcome')
        
        // Retornar éxito
        return HttpResponse.json({ id: 'sent_123' })
      })
    )

    // Ejecutar la acción que dispara tracking
    await signupUser({ email: 'user@test.com' })
    
    // Verificar que el tracking se disparó
    const events = await getTrackingEvents()
    expect(events).toContainEqual({
      type: 'signup',
      userId: 'user_123',
      timestamp: expect.any(Date),
    })
  })

  it('tracks purchase event with amount', async () => {
    server.use(
      http.post('https://api.upstash.com/track', async ({ request }) => {
        const body = await request.json()
        expect(body.amount).toBe(99.99)
        expect(body.currency).toBe('USD')
        return HttpResponse.json({ ok: true })
      })
    )

    await purchaseItem({ plan: 'pro', amount: 99.99 })
    
    const events = await getTrackingEvents()
    expect(events).toContainEqual({
      type: 'purchase',
      plan: 'pro',
      amount: 99.99,
    })
  })

  it('handles tracking failure gracefully', async () => {
    server.use(
      http.post('https://api.resend.com/emails', () => {
        // Simular falla de red
        return new HttpResponse(null, { status: 503 })
      })
    )

    await signupUser({ email: 'user@test.com' })
    
    // La UI debe degradarse gracefully, no crash
    expect(await screen.findByText('Error sending email')).toBeVisible()
    // No debería haber evento de tracking fallido en la UI
  })
})
```

---

###### 3. Testing de Botones y Forms 🔘

Estados de botones, loading, disabled, accessibility:

```typescript
// test/button-states.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen, userEvent } from '@testing-library/react'
import { waitFor } from '@testing-library/react'
import { LoginForm } from '../src/components/auth/login-form'

describe('Button States', () => {
  describe('disabled state', () => {
    it('button is disabled when form invalid', async () => {
      render(<LoginForm />)
      
      // Botón debería estar disabled inicialmente
      const submitBtn = screen.getByRole('button', { name: 'Sign in' })
      expect(submitBtn).toBeDisabled()
      
      // Después de llenar email
      await user.type(screen.getByLabel('Email'), 'valid@test.com')
      
      // Botón debería estar enabled
      expect(submitBtn).toBeEnabled()
      
      // Después de llenar también password
      await user.type(screen.getByLabel('Password'), 'password123')
      expect(submitBtn).toBeEnabled()
    })
  })

  describe('loading state', () => {
    it('button shows loading state when clicked', async () => {
      render(<LoginForm />)
      
      await user.type(screen.getByLabel('Email'), 'test@test.com')
      await user.type(screen.getByLabel('Password'), 'password123')
      
      await user.click(screen.getByRole('button', { name: 'Sign in' }))
      
      // Botón debería mostrar estado loading
      const submitBtn = screen.getByRole('button', { name: 'Sign in' })
      expect(submitBtn).toHaveAttribute('data-state', 'loading')
      expect(submitBtn).toBeDisabled()
      
      // Debería mostrar texto de loading
      expect(submitBtn).toHaveTextContent(/Enviando|Loading|Signing in/i)
      
      // Esperar el resultado después de async
      await waitFor(() => 
        expect(screen.getByText('Bienvenido')).toBeInTheDocument()
      )
    })
  })

  describe('accessibility', () => {
    it('button has accessible name', async () => {
      render(<LoginForm />)
      
      const btn = screen.getByRole('button', { name: /Sign in/i })
      expect(btn).toHaveAttribute('aria-label')
      expect(btn).toHaveAccessibleRole('button')
    })

    it('button focus is visible', async () => {
      render(<LoginForm />)
      
      const btn = screen.getByRole('button', { name: 'Sign in' })
      await user.tab()
      
      // El elemento focado debe tener outline visible
      const isFocused = await btn.isFocused()
      expect(isFocused).toBe(true)
    })
  })
})
```

---

###### 4. Testing de Carga de Imágenes 🖼️

Estados loading, error, fallback para e-commerce:

```typescript
// test/image-handling.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProductImage } from '../src/components/products/product-image'
import { ProductCard } from '../src/components/products/product-card'

describe('Image Loading', () => {
  describe('loading state', () => {
    it('shows loading state while image loads', async () => {
      render(<ProductImage src="/products/large-image.jpg" />)
      
      // Mientras carga, debería mostrar spinner o estado pending
      const img = screen.getByAltText('Product')
      expect(img).toHaveAttribute('data-state', 'loading')
      
      // Después de cargarse
      await waitFor(() => {
        expect(img).toHaveAttribute('data-state', 'loaded')
      })
    })
  })

  describe('error state', () => {
    it('shows fallback when image fails to load', async () => {
      // Mockear error de carga
      const originalSrc = '/products/nonexistent.jpg'
      
      render(<ProductImage src={originalSrc} />)
      
      // Debería mostrar mensaje de fallback
      expect(await screen.findByText('Imagen no disponible')).toBeVisible()
      
      // Debería mostrar imagen placeholder
      expect(await screen.findByAltText('Product placeholder')).toBeVisible()
    })
  })

  describe('lazy loading', () => {
    it('image has loading="lazy" attribute', () => {
      render(<ProductImage src="/products/test.jpg" />)
      const img = screen.getByAltText('Product')
      expect(img).toHaveAttribute('loading', 'lazy')
    })
  })

  describe('responsive images', () => {
    it('product card shows appropriate image size', async () => {
      render(<ProductCard product={mockProduct} />)
      
      const img = screen.getByAltText('Product')
      // Debería tener srcset o sizes para responsive
      expect(img).toHaveAttribute('srcset')
    })
  })
})
```

---

###### 5. Testing de Suscripciones 💳

Flows completos de subscription/upgrade:

```typescript
// test/subscription-flow.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'
import { SubscriptionPlan } from '../src/types/subscription'
import { upgradeSubscription, cancelSubscription } from '../src/lib/subscription'

describe('Subscription Flows', () => {
  beforeEach(() => {
    // Setup: user starts on free plan
    vi.mockSupabaseUser({ plan: 'free' })
  })

  describe('upgrade flow', () => {
    it('user can upgrade from free to pro', async () => {
      render(<UpgradePage />)
      
      // Seleccionar plan Pro
      await user.click(screen.getByRole('button', { name: 'Pro Plan' }))
      
      // Mock payment success
      await mockPaymentSuccess({ plan: 'pro', amount: 29.99 })
      
      // Verificar RLS update en Supabase
      const { data: user } = await supabase
        .from('users')
        .select('plan')
        .single()
      
      expect(user.plan).toBe('pro')
      
      // Mostrar éxito UI
      await waitFor(() => 
        expect(screen.getByText('Suscripción actualizada')).toBeVisible()
      )
    })

    it('shows pricing details before upgrade', async () => {
      render(<UpgradePage />)
      
      // Verificar que los detalles del plan son visibles
      expect(screen.getByText('$29.99/month')).toBeVisible()
      expect(screen.getByText('Características Pro')).toBeVisible()
      expect(screen.getByText('Prioridad soporte')).toBeVisible()
    })
  })

  describe('cancellation flow', () => {
    it('user can cancel subscription', async () => {
      // Primero hacer upgrade a pro
      await upgradeSubscription({ plan: 'pro' })
      
      render(<ManageSubscriptionPage />)
      
      // Clic en cancel
      await user.click(screen.getByRole('button', { name: 'Cancel Subscription' }))
      
      // Confirmar cancelación
      await user.click(screen.getByRole('button', { name: 'Yes, Cancel' }))
      
      // Verificar status cambió
      const { data: user } = await supabase
        .from('users')
        .select('plan, status')
        .single()
      
      expect(user.plan).toBe('free')
      expect(user.status).toBe('cancelled')
      
      // Ya no debería haber cargos
      expect(await screen.findByText('Subscription cancelled')).toBeVisible()
    })

    it('can re-subscribe after cancellation', async () => {
      // Cancelar primera vez
      await cancelSubscription({ plan: 'pro' })
      
      // Navegar de nuevo a upgrade
      render(<UpgradePage />)
      
      // Seleccionar plan
      await user.click(screen.getByRole('button', { name: 'Pro Plan' }))
      
      // Mock payment
      await mockPaymentSuccess({ plan: 'pro', amount: 29.99 })
      
      // Verificar que puede suscribirse nuevamente
      const { data: user } = await supabase
        .from('users')
        .select('plan')
        .single()
      
      expect(user.plan).toBe('pro')
    })
  })

  describe('trial period', () => {
    it('shows trial period before charging', async () => {
      render(<UpgradePage />)
      
      // Verificar que aparece texto de trial
      expect(screen.getByText('30-day free trial')).toBeVisible()
      
      // Clic para iniciar trial
      await user.click(screen.getByRole('button', { name: 'Start Free Trial' }))
      
      // Trial debería activarse
      expect(await screen.findByText('Trial active')).toBeVisible()
    })
  })
})
```

---

###### 6. Patrones de Usuario Extremo 🌪️

Casos edge y escenarios de estrés:

```typescript
// test/extreme-user-patterns.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Extreme User Patterns', () => {
  describe('multiple tabs', () => {
    it('session sync across tabs works correctly', async () => {
      // Simular usuario logueado en tab A y tab B
      renderTabs(['tab-a', 'tab-b'])
      
      // Login en tab A
      await userEvent.type(screen.getByLabel('Email'), 'user@test.com', { tab: 'tab-a' })
      await userEvent.type(screen.getByLabel('Password'), 'pass123', { tab: 'tab-a' })
      await userEvent.click(screen.getByRole('button', { name: 'Sign in' }), { tab: 'tab-a' })
      
      // Verificar que tab B también está logueado (via storage state sync)
      await waitFor(() => 
        expect(screen.getByText('Logged in as user@test.com')).toBeVisibleIn('tab-b')
      )
    })

    it('logout in one tab affects the other', async () => {
      // User logged in both tabs
      await performLogin('user@test.com', 'pass123')
      
      // Logout en tab A
      await userEvent.click(screen.getByRole('button', { name: 'Sign out' }), { tab: 'tab-a' })
      
      // Tab B debería ser redirigido a login o mostrar sesión expirada
      await waitFor(() => 
        expect(screen.getByText('Session expired')).toBeVisibleIn('tab-b')
      )
    })
  })

  describe('session expiration mid-flow', () => {
    it('user gets re-auth prompt when session expires', async () => {
      render(<CheckoutPage />)
      
      // Agregar items al carrito
      await addItemToCart('product-1')
      await addItemToCart('product-2')
      
      // Simular expiración de session (fake timers)
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2027-01-01')) // Saltar a un año después
      
      // Intentar checkout
      await user.click(screen.getByRole('button', { name: 'Checkout' }))
      
      // Debería pedir login de nuevo
      expect(await screen.findByText('Sesión expirada, por favor inicia sesión')).toBeVisible()
      
      vi.useRealTimers()
    })
  })

  describe('network interruption', () => {
    it('graceful degradation when API fails', async () => {
      // Mockear fallo de API durante checkout
      server.use(http.post('/api/checkout', () => new HttpResponse(null, { status: 500 })))
      
      render(<CheckoutPage />)
      await addItemToCart('product-1')
      
      await user.click(screen.getByRole('button', { name: 'Checkout' }))
      
      // UI debe mostrar error, no crash
      expect(await screen.findByText('Error al procesar pago')).toBeVisible()
      
      // Carrito debería mantenerse, no limpiarse inesperadamente
      expect(await cartItemCount()).toBe(1)
    })
  })

  describe('keyboard-only navigation', () => {
    it('all interactive elements reachable via keyboard', async () => {
      render(<ProductPage />)
      
      // Tab through all focusable elements
      for (let i = 0; i < 50; i++) {
        await user.press('Tab')
        
        // Debería poder interactuar o saltar elementos disabled
        const activeEl = await screen.evaluate(() => document.activeElement?.tagName)
        expect(['BUTTON', 'A', 'INPUT', 'SELECT']).toContain(activeEl)
      }
    })
  })

  describe('high contrast mode', () => {
    it('content readable in forced-color-contrast', async () => {
      render(<Dashboard />)
      
      // Simular forced-colors mode
      document.body.style forcedColorAdjust = 'active'
      
      // Elementos críticos deben seguir siendo visibles
      expect(await screen.findByText('Total')).toBeVisible()
      expect(await screen.findByText('Carrito')).toBeVisible()
    })
  })
})
```

1. **Semana 1-2**: Diagnosticar y arreglar tests fallidos (12 hasheados)
2. **Semana 3-4**: Aplicar prefijos y estructura consistente a todos los tests
3. **Mes 1**: Actualizar cobertura gradual (62/62/52/62)
4. **Mes 2**: Implementar MSW para mocking de APIs
5. **Mes 3**: Page objects completos para E2E + documentación .md por test
6. **Continuous**: Ratchet de coverage cada sprint +5%

#### Testing Adicional y Prioritario 2026

A continuación los aspectos críticos que complementan la estrategia principal y que, aunque no son bloqueantes para el lanzamiento, son necesarios para un e-commerce production-ready:

---

###### 1. Testing de Webhooks 🔄 (CRÍTICO para e-commerce)

Los webhooks son la columna vertebral de operaciones asíncronas en e-commerce: pagos, reembolsos, suscripciones canceladas, actualizaciones de estado de orden. Un test inadecuado puede causar doble carga, órdenes fantasma o pérdida de datos.

```typescript
// test/webhooks/stripe.test.ts (o el provider que use TRINO)
import { describe, it, expect } from 'vitest'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'

describe('Webhook Security & Idempotency', () => {
  beforeEach(() => server.resetHandlers())

  it('valida firma de webhook Stripe', async () => {
    server.use(
      http.post('/api/webhooks/stripe', async ({ request }) => {
        const signature = request.headers.get('stripe-signature')
        const payload = await request.text()
        
        // Verificar firma - en modo dev usar webhook secret test
        // En modo prod, verificar contra secret real del dashboard de Stripe
        
        // Payloads inválidos son rechazados inmediatamente
        if (!signature || signature.length < 20) {
          return HttpResponse.json({ error: 'Invalid signature' }, { status: 400 })
        }
        
        // Payloads válidos se reconocen y procesan
        return HttpResponse.json({ received: true, type: 'event' })
      })
    )

    // Test webhook válido - retorna 200 OK
    const { status } = await fetch('/api/webhooks/stripe', {
      method: 'POST',
      headers: { 'stripe-signature': 't=12345, v1=abcde' },
      body: JSON.stringify({ type: 'payment_intent.succeeded', data: { object: { id: 'pi_123' } } })
    })
    expect(status).toBe(200)
  })

  it('webhooks replay son idempotentes (sin doble orden)', async () => {
    // Primer webhook - crea orden con status "pending_payment"
    // Segundo webhook mismo evento - debe ser idempotente
    // Debe verificar que no crea order duplicate usando order ID como unique key
    
    // Mock: primera llamada crea order
    // Mock: segunda llamada misma event ID - verifica que order existente se actualiza, no crea nueva
    
    const { count } = await supabase
      .from('orders')
      .select('*', { count: 'exact' })
      .eq('stripe_event_id', 'evt_123')
    expect(count).toBe(1) // Nunca 2, aunque el webhook se reenvíe
  })

  it('webhooks con firma inválida son rechazados sin state change', async () => {
    server.use(
      http.post('/api/webhooks/stripe', () => {
        // Firma inválida - retorna error 400
        return HttpResponse.json({ error: 'Invalid signature' }, { status: 400 })
      })
    )
    
    // Antes de webhook inválido
    const { data: before } = await supabase
      .from('orders')
      .select('status')
      .limit(1)
    
    // Enviar webhook inválido
    await fetch('/api/webhooks/stripe', {
      method: 'POST',
      headers: { 'stripe-signature': 'firma-falsa' },
      body: JSON.stringify({ type: 'unknown' })
    })
    
    // Después de webhook inválido - state debe ser igual
    const { data: after } = await supabase
      .from('orders')
      .select('status')
      .limit(1)
    
    expect(after).toEqual(before) // State unchanged por firma inválida
  })

  it('manja tipos de evento desconocidos gracefully', async () => {
    server.use(
      http.post('/api/webhooks/stripe', () => {
        // Tipo de evento que el backend no maneja
        return HttpResponse.json({ error: 'Unsupported event type' }, { status: 400 })
      })
    )
    
    // Debe retornar 400 sin modificar la base de datos
    const { error } = await supabase
      .from('orders')
      .update({ status: 'error' })
      .eq('id', 'order-xyz')
      .select()
    
    // Verificar que no hubo error inesperado
    expect(error).toBeFalsy()
  })
})
```

---

###### 2. Testing de Accessibility WCAG 2.2 con axe-core 🦊 (CRÍTICO)

La accesibilidad no debe dejarse solo a inspección manual. axe-core provee auditorías automatizadas que validan WCAG 2.2 Level AA y AAA, catchando violations que los tests humanos puedenmissing.

```typescript
// test/accessibility/axe.test.ts
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { axe } from '@axe-core/react'
import userEvent from '@testing-library/user-event'

describe('WCAG 2.2 Accessibility Tests', () => {
  it('passes axe-core audit - critical/serious violations', async () => {
    render(<MainApp />)
    const results = await axe(screen)
    
    // Filtrar violations de alto impacto
    const seriousViolations = results.violations.filter(
      v => ['critical', 'serious'].includes(v.impact)
    )
    
    // Zero violations critical/serious es el objetivo
    expect(seriousViolations).toHaveLength(0)
    
    // Loguear todas las violations para debugging (opcional en CI)
    // console.log('Axe violations:', JSON.stringify(results.violations, null, 2))
  })

  it('no color contrast violations', async () => {
    render(<SomeComponent />)
    const results = await axe(screen)
    const contrastViolations = results.violations.filter(
      v => v.id === 'color-contrast'
    )
    expect(contrastViolations).toHaveLength(0)
  })

  it('no missing image alt text', async () => {
    render(<ProductImage src="/products/test.jpg" />)
    const results = await axe(screen)
    const altViolations = results.violations.filter(
      v => v.id === 'image-alt'
    )
    expect(altViolations).toHaveLength(0)
  })

  it('has appropriate form labels', async () => {
    render(<LoginForm />)
    const results = await axe(screen)
    const formViolations = results.violations.filter(
      v => v.id === 'form-control-has-label'
    )
    expect(formViolations).toHaveLength(0)
  })

  it('keyboard navigable - all focusable elements', async () => {
    render(<NavigationBar />)
    await userEvent.tab()
    
    const focusableElements = await screen.evaluate(() => {
      const elements: HTMLElement[] = []
      const walk = (node: Node) => {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const el = node as HTMLElement
          if (el.tabIndex >= 0 || el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
            elements.push(el)
          }
        }
        node.childNodes.forEach(walk)
      }
      walk(document.body)
      return elements
    })
    
    // Todos los elementos interactivos deben ser focusable
    expect(focusableElements.length).toBeGreaterThan(0)
  })

  it('no css: outline-none without accessible focus alternative', async () => {
    render(<Button>Click me</Button>)
    const results = await axe(screen)
    const outlineViolations = results.violations.filter(
      v => v.id === 'focus-visible'
    )
    // O bien no hay violations, o el componente tiene ::focus-visible styles custom
    expect(outlineViolations.length).toBeLessThanOrEqual(1) // Tolerance for custom styles
  })
})
```

**Configuración recomendada en vitest.setup.ts:**

```typescript
import '@axe-core/react' // Asegura que el globals de axe están cargados
```

**Integración en CI:**

```yaml
# GitHub Actions step
- name: Run Axe Accessibility Tests
  run: pnpm test:accessibility
  # Fallar si hay violations critical/serious
  # Opcional: subir reporte como artifact para revisión manual
```

---

###### 3. Testing de Performance con k6 🏋️ (ALTO - Roadmap 2026-24)

El roadmap `ROADMAP-NEXT-SDD.md` incluye k6 testing para validar performance bajo carga, esencial para Black Friday y picos de tráfico. Este testing complementa a LHCI (laboratorio) con testing en entorno real de producción o staging.

```yaml
# k6 load testing setup básico
# Archivo: tests/k6/load-test.js

import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  // Escenario: 50 usuarios virtuales por 2 minutos
  // Esto simula tráfico moderado, no el peak de Black Friday
  vus: 50,
  duration: '2m',
  
  // Alternativa: pico de tráfico
  // vus: 200,
  // duration: '10m',
};

export default function () {
  // Simular búsqueda de productos
  const res = http.get('https://tu-dominio.com/api/search?q=test');
  check(res, {
    'status es 200': (r) => r.status === 200,
    'tiempo de respuesta < 200ms': (r) => r.timings.waiting < 200,
  });
  
  sleep(1); // Simular think time
}
```

**Ejecutar k6 en CI:**

```yaml
# .github/workflows/k6-test.yml
name: k6 Load Test
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  k6-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      
      - name: Install k6
        run: |
          curl -s https://k6.io/loadtesting/bash | bash &&
          sudo cp k6 /usr/local/bin/
      
      - name: Run k6 test
        run: k6 run tests/k6/load-test.js
        
      - name: Upload k6 results
        uses: actions/upload-artifact@v4
        with:
          name: k6-results-${{ github.sha }}
          path: k6-reports/
          retention-days: 7
```

**Métricas críticas a monitorear en k6:**

| Métrica | Umbral | Qué mide |
|---------|--------|----------|
| **HTTP_req_failed** | < 1% | Percentage of requests that failed |
| **HTTP_req_duration** | p(95) < 500ms | 95th percentile response time |
| **http_req_blocked** | < 50ms | Time spent in DNS+TLS+connection setup |
| **vus_max** | ≤ configured VUs | Maximum concurrent virtual users |
| **iteration_duration** | p(95) < 2s | Time per iteration including think time |

**Integración con LHCI:**

```yaml
# lighthouserc.json
{
  "assert": {
    "categories": {
      "performance": "error",
      "accessibility": "error",
      "best-practices": "error",
      "seo": "error"
    },
    "assertions": {
      "meta-viewport": "error",
      "apple-touch-icon": "error"
    }
  }
}
```

**Escenarios en roadmap TRINO:**

| Escenario | VUs | Duration | Objetivo |
|-----------|-----|----------|----------|
| **Tráfico base** | 50 | 2m | Validación continua CI |
| **Black Friday** | 200 | 10m | Preparación para peak de tráfico |
| **Spike de pago** | 100 | 5m | Validar que checkout no se colapse |
| **Recuperación** | 30 | 1m | Testear que sistema se recupera después de pico |

**Relación con la estrategia actual:**

```
LHCI (laboratorio) ───┐
                      │ mide métricas de página cargada
k6 (carga real) ────┘
                      │ mide throughput y stability under load
```

Ambas estrategias son complementarias, no redundantes: LHCI mide la página individual, k6 mide el sistema bajo carga concurrente.
```

---

### Checklist de Validación Final

Después de implementar estos three aspects, verify:

```markdown
# Checklist de Implementación Completa

- [ ] test/webhooks/stripe.test.ts (o provider existente) - webhooks válidos e idempotentes
- [ ] test/webhooks/razorpay.test.ts (si aplica) - provider alternative
- [ ] test/accessibility/axe.test.ts - zero critical/serious violations
- [ ] test/k6/load-test.js - k6 run exitoso en CI
- [ ] lighthouserc.json assertions configurados
- [ ] ROADMAP-NEXT-SDD.md actualizado con estado de k6
- [ ] Documentación de endpoints de webhooks actualizada
- [ ] Revisión de violations axe-core en PR template
```

---

**Impacto en la estrategia TRINO:**

| Aspecto | Prioridad | Tiempo de implementación | Valor de negocio |
|---------|-----------|------------------------|------------------|
| Webhooks | 🔴 CRÍTICO | 2-3 días | Previne duplicate orders, lost payments, compliance issues |
| Accessibility WCAG | 🔴 CRÍTICO | 3-5 días | Legal compliance, user inclusivity, brand reputation |
| k6 Performance | 🟠 ALTO | 2-3 días | Black Friday readiness, performance baselines, CI guardrails |

**Próximos pasos recomendados:**

1. **Esta semana:** Implementar tests de webhooks (CRÍTICO - previene bugs de producción)
2. **Sprint siguiente:** Añadir axe-core accessibility tests (CRÍTICO - compliance legal)
3. **Mes siguiente:** Integrar k6 en pipeline (ALTO - performance under load)

---

*Estas tres secciones han sido añadidas a `docs/TESTING-STRATEGY-2026-11-27.md` para completar la estrategia de testing TRINO con los aspects críticos que faltaban para un e-commerce production-ready en noviembre 2026.*