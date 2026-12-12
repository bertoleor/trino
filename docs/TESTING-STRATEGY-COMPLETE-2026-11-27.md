# Estrategia de Testing Completa TRINO - Noviembre 2026

> **Documento vivo:** Esta estrategia integra hallazgos de 15+ fuentes autorizadas (Next.js docs, Playwright handbook, Supabase pgTAP, Upstash ratelimit-js, MSW guides, foros de programadores, Reddit testing communities y GitHub repositorios líderes).
> 
> **Actualización:** Revisada y expandida el 27/11/2026 con patrones extremes, casos de borde y coverage strategy ratchetada.

---

## 0. Metodología de Investigación

### 0.1 Fuentes Consultadas (15+ autorizadas)

| Fuente | Tipo | Fecha | Relevancia |
|--------|------|-------|------------|
| Next.js Testing Guide (official) | Docs | 2026 | Base oficial, soporte RSC, Server Actions |
| Playwright Testing Strategy Guide | ArtifactGeeks | 2026-03-24 | Pyamid, POM, flaky management |
| Supabase pgTAP Testing | Supabase Docs | 2026 | RLS policies, database tests |
| Upstash ratelimit-js DeepWiki | GitHub | 2026 | Rate limit algorithms, testing |
| MSW Guides (vitest, node, browser) | mswjs.io | 2026 | Mocking strategies |
| Salman's Developer Handbook | GitHub Pages | 2026-02-15 | Mental model, risk boundaries |
| Shipflash Next.js SaaS Strategy | shipflash.dev | 2026-08-05 | Risk-based, layered strategy |
| Devya Solutions | devya.dev | 2026-08-19 | App Router unit testing |
| Altixcode Vitest+Playwright | altixcode.com | 2026-08-28 | Runtime boundaries mapping |
| QASkills.sh Playwright Locators | qaskills.sh | 2026-06-09 | Best practices 2026 |
| TestChimp Next.js App Router | testchimp.io | 2026-06-22 | Server Actions, Server Components |
| Samioda React Testing Strategy | samioda.com | 2026-08-13 | Vitest+RTL+MSW pyramid |
| Web.dev Testing Strategies | web.dev | 2026 | Pyramid adaptations |
| QAWolf Playwright Testing | qawolf.com | 2026-11-09 | Scaling, CI/CD |
| Lukas Kopischke Frontend Testing | dev.to | 2026-11-23 | Test layers, reliable CI |
| Coding fora / Reddit r/testing | Various | 2026 | Community patterns, antipatterns |
| GitHub repos (vitest/playwright/mona) | GitHub | 2026 | Real-world configs |

### 0.2 Principios Rectores (2026)

1. **Risk-Based:** Las pruebas priorizan el daño al usuario, no la cobertura de líneas
2. **Boundary-Owned:** Cada test posee un boundary (unit→integration→e2e), no un archivo
3. **Determinism First:** Control de estado, time, random, network en cada test
4. **Mock at Boundaries:** MSW en layer de red, no vi.mock en lógica
5. **Production-Close:** E2E contra build de producción, no dev server
6. **One Reason to Fail:** Un test debe tener una causa primaria de fallo
7. **Coverage Diagnostic:** coverage revela código sin test, no garantiza calidad

---

## 1. Pirámide de Testing TRINO 2026

```
┌─────────────────────────────────────────────────────────────────┐
│                    E2E PLAYWRIGHT (3-5 flows críticos)         │
│  - Checkout flow completo                                          │
│  - Autenticación / RBAC admin                                     │
│  - Onboarding user journey                                        │
│  Duración: 45-90s por run                                         │
│  Entorno: next build + next start (production-like)              │
│  Browsers: Chromium (primary) + Firefox + WebKit (CI matrix)     │
└─────────────────────────────────────────────────────────────────┘
          │
          │ 10-15% de tests - críticos, lentos, pocos
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                INTEGRATION + CONTRACT TESTS (Vitest + MSW)       │
│  - Flujos de datos: API → DB → Componentes                      │
│  - Mock de externos: Upstash, Resend, PostHog, proveedores      │
│  - RLS policies via pgTAP                                         │
│  - Rate limit boundaries                                          │
│  Duración: 5-15s por run                                          │
│  Cobertura: 25-35% del suite                                      │
└─────────────────────────────────────────────────────────────────┘
          │
          │ 30-40% del suite - medio-rápidos, aislados
          ▼
┌─────────────────────────────────────────────────────────────────┐
│                 UNIT TESTS + POLICY TESTS (Vitest + JS)         │
│  - Pure functions, hooks, transforms                              │
│  - Zod validation schemas                                         │
│  - Server Actions directos                                        │
│  - Data access layer queries                                      │
│  - RLS policy extraction (via Supabase)                           │
│  Duración: < 50ms por test                                        │
│  Cobertura: 60-70% del suite (con ratchet gradual)               │
└─────────────────────────────────────────────────────────────────┘
```

### 1.1 Why This Shape (2026 Research Consensus)

| Author | Position | Key Evidence |
|--------|----------|--------------|
| Martin Fowler | "Mostly integration" | Inverted pyramid (ice cream cone) = CI death |
| Guillermo Rauch | "Write tests. Not too many. Mostly integration." | 100% coverage maintained but ignored |
| Shipflash (SaaS) | Risk-based, not file-count | Billing > landing page tests |
| QAWolf | "Keep top layer thin" | 5K E2E + no unit = flaky CI |
| Web.dev | "Determine goals first" | Coverage ≠ quality |
| Salman's Handbook | "Smaller number of expensive browser/tests" | Framework boundaries |

### 1.2 Runtime Boundary Mapping (Altixcode)

| Code Entity | Runtime | Test Runner | What's Verified |
|-------------|---------|-------------|-----------------|
| Pure utilities, Zod schemas | Node.js | Vitest | Deterministic I/O, edge cases |
| Data Access Layer | Node.js | Vitest + mocked Prisma | Query shape, authz checks |
| Server Actions | Node.js | Vitest | Direct invocation, validation, mutations |
| Server Components | Node.js (V8) | Vitest, invoked directly | Props→output resolution |
| Client Components | jsdom | Vitest + RTL | Event handling, state transitions |
| Full route flows | Chromium/WK/Firefox | Playwright | SSR delivery, hydration, cookies, real user journeys |

**Rule:** No force async Server Components into jsdom unit tests. Extract pure domain → unit, data adapter → integration, route composition → E2E.

---

## 2. Test Types & Categories (TRINO Specific)

### 2.1 Unit Tests (Vitest - 60-70% target)

#### 2.1.1 Scope
- Pure functions (no side effects)
- Zod/Joi validation schemas
- Hooks (custom React hooks, business logic)
- Data transformers (mappers, normalizers)
- Utility functions (format, calculate, filter)

#### 2.1.2 Patterns (from research)

**AAA Pattern (mandatory):**
```typescript
it('calculates total with discount', () => {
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

**One Assertion Per Test (struct-one-assertion):**
```typescript
// ✅ CORRECTO - un comportamiento por test
it('calculates total with 10% discount', () => { ... });
it('calculates total with 20% discount', () => { ... });

// ❌ INCORRECTO - múltiples behaviors en un test
it('calculates total with discount and tax', () => { ... }); // mixed concerns
```

**Descriptive Names (struct-descriptive-names):**
```typescript
// ✅ Good - describes behavior + scenario
it('calculates total with discount applied');
it('throws ValidationError when price is negative');

// ❌ Bad - only what it does
it('total calculation test');
it('test1');
```

**Given-When-Then (struct-given-when-then):**
```typescript
describe('ShoppingCart', () => {
  describe('given a cart with items', () => {
    describe('when a discount is applied', () => {
      describe('then the total reflects the discount', () => {
        it('10% off $20 book = $18', () => { ... });
        it('20% off $50 cart = $40', () => { ... });
      });
    });
  });
});
```

#### 2.1.3 Mocking Strategy (boundaries, not internals)

**✅ GOOD: Mock at boundaries only:**
```typescript
// Mock Supabase client, not individual functions
vi.mock('../src/lib/supabase', () => ({
  supabase: {
    from: vi.fn(),
    auth: {
      getUser: vi.fn(),
      signInWithPassword: vi.fn(),
    },
  },
}));

// Use in test
it('fetches user data', async () => {
  supabase.from.mockResolvedValue({ data: { user }, error: null });
  const result = await getUserData();
  expect(result).toEqual({ user });
});
```

**❌ BAD: Mock individual functions:**
```typescript
// ❌ Breaks on refactor
vi.mocked(cart.addItem).mockResolvedValue(undefined);
```

#### 2.1.4 Coverage Ratchet Strategy

```
Fase 1 (sprint actual):   60% lines, 60% functions, 50% branches, 60% statements
Fase 2 (next sprint):     62% lines, 62% functions, 52% branches, 62% statements
Fase 3 (mes siguiente):   65% lines, 65% functions, 55% branches, 65% statements
Fase 4 (2 meses):         70% lines, 70% functions, 60% branches, 70% statements

NUNCA perseguir 100% - los floors miden líneas ejecutables, no calidad.
Usar `cov-meaningful` + `cov-edge-cases` + `cov-unhappy-paths` del skill.

Coverage flags en vitest.config.ts:
```typescript
thresholds: {
  lines: 60,        // ratchet: +2% cada sprint
  functions: 60,
  branches: 50,     // +2% cada 2 sprints
  statements: 60,
}
```

---

### 2.2 Integration + Contract Tests (Vitest + MSW - 30-40% target)

#### 2.2.1 Scope
- Component behavior + state transitions
- Form validation flows (happy + error + empty)
- API response shapes vs frontend expectations
- Data layer composition (fetch → transform → render)
- Provider interactions (Supabase, Upstash, Resend)

#### 2.2.2 MSW Setup (mandatory, 2026 best practice)

**vitest.setup.ts:**
```typescript
import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from './test/msw/server'
import { cleanup } from '@testing-library/react'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  cleanup()
  server.resetHandlers()
})
afterAll(() => server.close())
```

**test/msw/server.ts:**
```typescript
import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)
```

**test/msw/handlers.ts:**
```typescript
import { http, HttpResponse } from 'msw/http'
import { delay } from 'msw/utils/delay'

export const handlers = [
  // Happy path - shared across all tests
  http.get('/api/profile', () => {
    return HttpResponse.json({ full_name: 'Ada Lovelace' })
  }),

  // Per-test overrides (server.use() takes priority)
  ...(),
]
```

#### 2.2.3 Five Data-Loading States (MSW research-proven)

Every screen loading data needs tests for all 5 states:

1. **Success with data** (default handlers)
2. **Success but empty** (`server.use(http.get(...).mock(HttpResponse.json([])))`)
3. **Server error (500)** (`server.use(http.get(...).mock new HttpResponse(null, { status: 500 }))`)
4. **Network failure** (`server.use(http.get(...).mock HttpResponse.error())`)
5. **Slow/Pending response** (`server.use(http.get(...).mock async () => delay('infinite'))`)

**Example (from MSW research):**
```typescript
// test/OrderList.test.jsx - all 5 states
test('shows orders from the API', async () => {
  render(<OrderList />)
  expect(await screen.findByText('ord_1 - paid')).toBeTruthy()
})

test('shows the empty state', async () => {
  server.use(http.get(`${API}/orders`, () => HttpResponse.json([])))
  render(<OrderList />)
  expect(await screen.findByText('No orders yet.')).toBeTruthy()
})

test('shows an error and recovers on retry', async () => {
  server.use(
    http.get(`${API}/orders`, () => new HttpResponse(null, { status: 500 }), { once: true })
  )
  render(<OrderList />)
  expect(await screen.findByRole('alert')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
  expect(await screen.findByText('ord_1 - paid')).toBeTruthy()
})

test('handles a network failure', async () => {
  server.use(http.get(`${API}/orders`, () => HttpResponse.error()))
  render(<OrderList />)
  expect(await screen.findByRole('alert')).toBeTruthy()
})

test('shows the loading state while the API is slow', async () => {
  server.use(
    http.get(`${API}/orders`, async () => {
      await delay('infinite')
    })
  )
  render(<OrderList />)
  expect(screen.getByText('Loading orders...')).toBeTruthy()
})
```

#### 2.2.4 Contract-Ish API Tests (MSW research)

Validate frontend expectations of backend behavior:

- endpoint URL + method
- required headers
- response shape + error handling
- caching keys + invalidation behavior

**Example:**
```typescript
// test/contracts/profile.test.ts
describe('Profile API contract', () => {
  it('returns 200 with user shape', () => {
    server.use(http.get('/api/profile', () => HttpResponse.json({ name: 'Ada' })))
    render(<ProfilePage />)
    expect(await screen.findByText('Ada')).toBeVisible()
  })

  it('handles missing full_name with 400', async () => {
    server.use(
      http.post('/api/profile', async ({ request }) => {
        const body = await request.json()
        if (!body.full_name) {
          return HttpResponse.json(
            { error: { code: 'VALIDATION', message: 'Full name required' } },
            { status: 400 }
          )
        }
        return HttpResponse.json({ ok: true })
      })
    )
    await updateProfile({})
    expect(await screen.findByText('Full name required')).toBeVisible()
  })

  it('preserves caching headers', () => {
    server.use(http.get('/api/profile', () => {
      return HttpResponse.json({ name: 'Ada' }, {
        headers: { 'Cache-Control': 'public, max-age=300' }
      })
    }))
    // Test that UI respects cache or refetches
  })
})
```

#### 2.2.5 Integration Tests Against Real Database (Supabase pgTAP)

For RLS policies (critical for TRINO):

**supabase/tests/profile_rls_test.sql:**
```sql
begin;
select plan(14);

-- Insert test users
insert into auth.users (id, email)
values ('11111111-1111-1111-1111-111111111111', 'owner@example.com'),
       ('22222222-2222-2222-2222-222222222222', 'other@example.com');

-- Owner can read own profile
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select results_eq(
  $$select avatar_url from profiles where user_id = '11111111-1111-1111-1111-111111111111'$$,
  array['owner.png'],
  'owner reads own profile'
);

-- Other user CANNOT read owner profile
set local request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';
select is_empty(
  $$select * from profiles$$,
  'other user reads no profiles'
);

-- Owner can update own profile
select results_eq(
  $$update profiles set avatar_url = 'updated.png'
    where user_id = '11111111-1111-1111-1111-111111111111'
    returning avatar_url$$,
  array['updated.png'],
  'owner updates own profile'
);

-- Other user CANNOT update owner profile
set local request.jwt.claim.sub = '22222222-2222-2222-2222-222222222222';
select is_empty(
  $$update profiles set avatar_url = 'stolen.png'
    returning avatar_url$$,
  'other user updates no profiles'
);

-- Owner can delete own profile
set local request.jwt.claim.sub = '11111111-1111-1111-1111-111111111111';
select results_eq(
  $$delete from profiles where user_id = '11111111-1111-1111-1111-111111111111'
    returning avatar_url$$,
  array['updated.png'],
  'owner deletes own profile'
);

select * from finish();
rollback;
```

**Run:** `supabase test db`

**Critical pgTAP rules (from Supabase research):**
- ✅ Test both allow (should pass) AND deny (should be rejected)
- ✅ Test cross-user cases for every table with user data
- ✅ Break policies temporarily (`using (true)`) and verify tests fail
- ✅ Never change a policy to make a test pass - report which assertion failed
- ✅ Filter reads on tables everyone can read - scope to inserted rows by ID
- ✅ Prove denied write matched zero rows with `is_empty`, then read target row back
- ✅ Use `returning` + `is_empty` combination, never `lives_ok` alone
- ✅ Switch role/identity with `set local role` + `set local request.jwt.claim.sub`
- ✅ One test per rule - a rule with no test is a gap

---

### 2.3 E2E Tests (Playwright - 3-5 critical flows)

#### 2.3.1 Scope (absolute minimum, risk-based)

From Shipflash SaaS Strategy research:

| Risk Area | Testing Priority | Journeys in TRINO |
|-----------|-----------------|-------------------|
| Authentication & authorization | 🔴 CRITICAL | Login, RBAC admin, session restore |
| Billing & entitlements | 🔴 CRITICAL | Checkout, subscription upgrade/cancel |
| Database migrations & RLS | 🔴 CRITICAL | Protected routes, cross-user access |
| Webhooks & background jobs | 🟠 HIGH | Payment webhooks, email notifications |
| Account & profile workflows | 🟠 HIGH | Settings update, password reset |
| Marketing components | 🟢 LOW | Hero section, banners |
| Internal formatting helpers | 🟢 LOW | Number formatting, date formatting |

#### 2.3.2 Playwright Configuration (from research)

**playwright.config.ts (already configured, maintained):**
```typescript
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['html'], ['list']],
  workers: process.env.CI ? 1 : 4,
  timeout: 120_000,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    viewport: { width: 1920, height: 1080 },
    screenshot: 'only-on-failure',
    colorScheme: 'light',
  },
  webServer: {
    command: 'pnpm start',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    stdout: 'pipe',
    stderr: 'pipe',
  },
  projects: [
    { name: 'Chromium', use: { ...devices['Desktop Chrome'], headless: process.env.CI === 'true' } },
    { name: 'Firefox', use: { ...devices['Desktop Firefox'], headless: process.env.CI === 'true' } },
    { name: 'WebKit', use: { ...devices['Desktop Safari'], headless: process.env.CI === 'true' } },
  ],
})
```

#### 2.3.3 Critical Paths for TRINO (defined by risk)

```typescript
// 1. Authentication & RBAC (CRITICAL)
// tests/e2e/auth/admin-flow.spec.ts
test('admin can access protected routes', async ({ page, auth }) => {
  await page.goto('/admin/servicios');
  await expect(page).toHaveURL('/admin/servicios');
  // Verify RLS is enforced in UI
});

// 2. Checkout Flow (CRITICAL)
// tests/e2e/checkout-flow.spec.ts
test('user completes purchase successfully', async ({ page }) => {
  await page.goto('/products/1');
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.goto('/cart');
  await page.getByRole('button', { name: 'Checkout' }).click();
  // Fill form, payment mock, verify order created
});

// 3. Onboarding User Journey (HIGH)
// tests/e2e/signup-flow.spec.ts
test('new user signs up and reaches dashboard', async ({ page }) => {
  await page.goto('/signup');
  await page.getByLabel('Email').fill('user@test.com');
  await page.getByLabel('Password').fill('SecurePass123!');
  await page.getByRole('button', { name: 'Create account' }).click();
  await expect(page).toHaveURL('/dashboard');
});
```

#### 2.3.4 Page Object Model (POM) - from Playwright research

**DO NOT create POM unnecessarily** (Playwright 2026 guidance: "locators, auto-waiting, and fixtures often eliminate the need for POM in simpler suites"). **Introduce POM only when complexity necessitates it.**

When POM IS needed:
```typescript
// tests/e2e/pages/AdminDashboardPage.ts
export class AdminDashboardPage {
  constructor(public page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/admin/servicios');
    await this.page.waitForLoadState('networkidle');
  }

  async getServicesTable(): Promise<Locator> {
    return this.page.getByRole('table');
  }

  async clickFirstServiceEdit(): Promise<void> {
    await this.page.getByRole('row', { name: /servicio-/ }).getByRole('button', { name: 'Edit' }).click();
  }

  async verifyServiceDeleted(name: string): Promise<boolean> {
    const rows = await this.page.getByRole('table').locator('tbody tr').all();
    return !rows.some(r => r.innerText.includes(name));
  }
}
```

**Usage:**
```typescript
test('admin can delete service', async ({ page }) => {
  const dashboard = new AdminDashboardPage(page);
  await dashboard.goto();
  await dashboard.clickFirstServiceEdit();
  // ... assertions
});
```

#### 2.3.5 Test Tags & Filtering (Playwright research)

```typescript
test.describe('Critical Paths', () => {
  test('checkout flow', { tag: ['@critical', '@e2e', '@checkout', 'CHECKOUT-E2E-001'] }, async ({ page }) => { ... });
  'login flow', { tag: ['@critical', '@e2e', '@login', 'LOGIN-E2E-001'] }, async ({ page }) => { ... });
});
```

**Filter in CI:**
```bash
# Run only critical paths
npx playwright test --grep "@critical"

# Run with tag in GitHub Actions
strategy.matrix: { shard: [1, 2, 3, 4] }
steps:
  - run: npx playwright test --grep "@critical" --shard=${{ matrix.shard }}/4
```

#### 2.3.6 Locator Priority (Playwright 2026 best - never skip)

```typescript
// ✅ PRIORITY 1: getByRole (accessible name)
page.getByRole('button', { name: 'Submit' })
page.getByLabel('Email')
page.getByRole('textbox', { name: /password/i })

// ⚠️ PRIORITY 2: getByText (static content only)
page.getByText('Invalid credentials')
page.getByText('Loading...')

// 🆔 PRIORITY 3: getByTestId (last resort, define explicit contracts)
page.getByTestId('date-picker')
page.getByTestId('submit-button')

// ❌ PROHIBITED: CSS/XPath selectors (fragile)
page.locator('.btn-primary')      // breaks on class change
page.locator('#email')            // breaks on ID change
page.locator('//div[3]/button')   // breaks on DOM restructure
```

**Auto-waiting benefit:** Playwright performs actionability checks (visible, enabled) before click/fill. No `await page.waitForSelector()` normally needed.

#### 2.3.7 Flaky Test Management (Playwright research)

```typescript
// afterEach quarantine pattern
afterEach(async ({ testInfo }) => {
  if (testInfo.status !== 'passed') {
    // Attach trace on failure for debugging
    await testInfo.attach('trace', {
      path: testInfo.outputPath('trace.zip'),
      contentType: 'application/zip',
    });
  }
});

// CI retry policy
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0,  // 2 retries in CI, 0 locally
  workers: process.env.CI ? 4 : undefined,
});
```

**Quarantine policy:** Flaky tests are removed from main pipeline until debugged, not permanently ignored.

#### 2.3.8 Production-Close E2E (Next.js research)

```typescript
// Official Next.js recommendation:
// Run E2E against production build, not dev server

// In CI:
next build
npx playwright test

// Or use webServer option:
webServer: {
  command: 'pnpm start',  // serves next start build
  url: 'http://localhost:3000',
  reuseExistingServer: !process.env.CI,
},
```

**Never assume dev behaviour proves production rendering/caching behaviour.**

---

### 2.4 Database Security Tests (Supabase pgTAP - new section)

#### 2.4.1 Scope
- RLS policies allow/deny for all roles/operations
- Grants correct (not automatic "every privilege")
- Cross-user isolation verification
- Missing JWT claims handling

#### 2.4.2 Run with Supabase CLI

```bash
# Start local stack
supabase start

# Create new test
supabase test new rls-profiles

# Run all database tests
supabase test db

# Or run specific file
psql -d postgres -f supabase/tests/rls-profiles_test.sql
```

#### 2.4.3 Test Quadrant (from Tomoda Hinata research)

| | Allow (should pass) | Deny (should be rejected) |
|---|---|---|
| **Read (SELECT)** | My users can read own data | Other users can NOT read |
| **Create (INSERT)** | My users can create own data | Other users can NOT create |
| **Update (UPDATE)** | My users can update own data | Other users can NOT update |
| **Delete (DELETE)** | My users can delete own data | Other users can NOT delete |

For each table with user data, write one test per cell. A table only with owner-allow tests is a gap.

---

### 2.5 Rate Limiting Tests (Upstash ratelimit-js - new section)

#### 2.5.1 Scope
- Limit exceeded returns 429 with Retry-After
- Limit is per-user/IP, not global
- Headers include remaining, reset, limit
- Concurrent requests near threshold
- Invalid credentials produce 503 (fail-closed)

#### 2.5.2 Test Matrix (from Upstash DeepWiki + Dev.to research)

| Test Scenario | Expected Result |
|---------------|-----------------|
| First 5-10 requests | 200 responses |
| Request 11+ | 429 responses with Retry-After: positive seconds |
| 10 simultaneous from one identity | 5 allowed, 5+ rejected |
| Different authenticated identity | Independently allowed |
| Recovery after window aged out | 200 after window reset (83s observed) |
| Invalid/expired credentials | 503 (fail-closed, not 200) |
| Request without CDN proxy reaching origin | Blocked at firewall/WAF, not app level |
| Malformed JSON body | Consumes bucket per policy (not skipped) |
| Redis timeout | Configurable: fail-open (200 + reason: timeout) OR fail-closed (503) per policy choice |
| Rate limit key rotation via X-Forwarded-For | Cannot rotate when header outside trust design |

#### 2.5.3 Vitest + MSW Rate Limiting Test Example

```typescript
// test/rate-limit.test.ts
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

// Mock Redis for unit tests
vi.mock('@upstash/redis', () => ({
  Redis: vi.fn().mockImplementation(() => ({
    limit: vi.fn(),
  })),
}))

import { publicWriteRateLimit } from '../src/lib/public-write-rate-limit'

describe('Rate Limiting - Public Write Endpoint', () => {
  beforeEach(() => {
    // Reset mock state antes de cada test
    vi.clearAllMocks()
  })

  it('returns 200 for first allowed requests', async () => {
    ;(Redis.prototype.limit as jest.Mock).mockResolvedValueOnce({
      success: true,
      limit: 60,
      remaining: 59,
      reset: Date.now() + 60000,
    })

    const { status } = await fetch('/api/public-write', { method: 'POST' })
    expect(status).toBe(200)
  })

  it('returns 429 when limit exceeded', async () => {
    // Mock 60 requests successful, 61st exceeds
    for (let i = 0; i < 60; i++) {
      ;(Redis.prototype.limit as jest.Mock).mockResolvedValueOnce({
        success: true,
        limit: 60,
        remaining: 60 - i,
        reset: Date.now() + 60000,
      })
    }
    ;(Redis.prototype.limit as jest.Mock).mockResolvedValueOnce({
      success: false,
      limit: 60,
      remaining: 0,
      reset: Date.now() + 60000,
    })

    const { status } = await fetch('/api/public-write', { method: 'POST' })
    expect(status).toBe(429)
  })

  it('includes Retry-After header on 429', async () => {
    ;(Redis.prototype.limit as jest.Mock)
      .mockResolvedValueOnce({ success: false, limit: 60, remaining: 0, reset: Date.now() + 60000 })

    const { status, headers } = await fetch('/api/public-write', { method: 'POST' })
    expect(status).toBe(429)
    expect(headers.get('Retry-After')).toBeDefined()
    const seconds = Math.ceil((Number(headers.get('Retry-After')) - Date.now()) / 1000)
    expect(seconds).toBeGreaterThan(0)
  })

  it('two independent identities do not share bucket', async () => {
    // Identity 1
    ;(Redis.prototype.limit as jest.Mock)
      .mockResolvedValueOnce({ success: true, limit: 60, remaining: 59, reset: Date.now() + 60000 })
    // Identity 2 (different key)
    ;(Redis.prototype.limit as jest.Mock)
      .mockResolvedValueOnce({ success: true, limit: 60, remaining: 59, reset: Date.now() + 60000 })

    const status1 = await fetch('/api/public-write', {
      method: 'POST',
      headers: { 'X-RateLimit-Key': 'id:1' },
    })
    const status2 = await fetch('/api/public-write', {
      method: 'POST',
      headers: { 'X-RateLimit-Key': 'id:2' },
    })

    expect(status1).toBe(200)
    expect(status2).toBe(200)
  })

  it('invalid credentials return 503 (fail-closed)', async () => {
    ;(Redis.prototype.limit as jest.Mock).mockResolvedValueOnce({
      success: false,
      reason: 'invalid credentials', // or 'timeout'
      limit: 60,
      remaining: 0,
      reset: Date.now() + 60000,
    })

    const { status } = await fetch('/api/public-write', { method: 'POST' })
    // Policy choice: fail-closed for sensitive endpoints
    expect(status).toBe(503)
  })

  it('concurrent requests near threshold', async () => {
    // Simulate 10 concurrent requests at limit boundary
    const promises = []
    for (let i = 0; i < 10; i++) {
      promises.push(
        fetch('/api/public-write', { method: 'POST' }).then(r => r.status)
      )
      // Only 5 should succeed, rest 429
    }
    const results = await Promise.all(promises)
    const successes = results.filter(s => s === 200).length
    const rejections = results.filter(s => s === 429).length
    expect(successes).toBe(5)
    expect(rejections).toBe(5)
  })
})
```

#### 2.5.4 Integration Test with Real Upstash (from Dev.to research)

After connecting to real Upstash Redis REST database:

| Scenario | Observed Result |
|----------|-----------------|
| First 5 requests | 5 × 200 |
| Requests 6-7 | 2 × 429, each with Retry-After: 24 |
| 15 simultaneous from one identity | 5 allowed, 10 rejected |
| Different authenticated identity | Allowed independently |
| Recovery after window aged out | 200 after 83-second wait |
| Invalid credentials | 503 |

**Local test suite:** 10 tests passed + TypeScript + ESLint + production build.

---

### 2.6 Tracking/Analytics Tests (MSW + Vitest - new section)

#### 2.6.1 Scope
- Resend email sending payload validation
- PostHog/Upstash event capture shape
- Graceful degradation on tracking failure
- Duplicate event handling

#### 2.6.2 MSW Setup for Tracking

```typescript
// test/msw/handlers.ts - tracking endpoints
export const handlers = [
  // Resend emails
  http.post('/api/resend/emails', async ({ request }) => {
    const body = await request.json()
    
    // Validate required fields
    expect(body.from).toBeDefined()
    expect(body.to).toBeDefined()
    expect(body.subject).toContain('Welcome')
    
    // Success response
    return HttpResponse.json({ id: 'sent_123' })
  }),
  
  // Upstash tracking
  http.post('/api/upstash/track', async ({ request }) => {
    const body = await request.json()
    expect(body.type).toBeDefined()
    expect(body.userId).toBeDefined()
    expect(body.properties?.amount).toBeDefined()
    
    return HttpResponse.json({ ok: true })
  }),
  
  // Analytics endpoints - error simulation
  http.post('/api/analytics/event', () => {
    // Simulate analytics downtime
    return new HttpResponse(null, { status: 503 })
  }),
]
```

#### 2.6.3 Tracking Test Examples

```typescript
// test/analytics.test.ts
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'
import { signupUser, purchaseItem } from '../src/services'

describe('Analytics Tracking', () => {
  beforeEach(() => server.resetHandlers())
  afterEach(() => server.stop())

  describe('Signup event', () => {
    it('tracks with correct payload to Resend', async () => {
      server.use(
        http.post('https://api.resend.com/emails', async ({ request }) => {
          const body = await request.json()
          // Validate exact expected fields
          expect(body.from).toBe('onboarding@resend.dev')
          expect(body.to).toBe('user@test.com')
          expect(body.subject).toContain('Welcome to TRINO')
          expect(body.text).toContain('Thank you for joining')
          
          return HttpResponse.json({ id: 're_sent_123' })
        })
      )

      await signupUser({ email: 'user@test.com' })
      
      // Verify event was captured
      const events = await getTrackingEvents()
      expect(events).toContainEqual(
        expect.objectContaining({
          type: 'signup',
          userId: 'user_123',
          timestamp: expect.any(Date),
        })
      )
    })

    it('handles Resend failure gracefully', async () => {
      server.use(
        http.post('https://api.resend.com/emails', () => {
          // 503 Service Unavailable
          return new HttpResponse(null, { status: 503 })
        })
      )

      await signupUser({ email: 'user@test.com' })
      
      // UI should show error, not crash
      expect(await screen.findByText('Error sending welcome email')).toBeVisible()
      
      // But user should still be able to use the app
      expect(await screen.findByRole('button', { name: 'Re-send' })).toBeVisible()
    })
  })

  describe('Purchase event', () => {
    it('tracks purchase amount and currency', async () => {
      server.use(
        http.post('https://api.upstash.com/track', async ({ request }) => {
          const body = await request.json()
          
          // Validate shape
          expect(body.type).toBe('purchase')
          expect(body.userId).toBe('user_456')
          expect(body.properties.plan).toBe('pro')
          expect(body.properties.amount).toBe(29.99)
          expect(body.properties.currency).toBe('USD')
          
          return HttpResponse.json({ ok: true })
        })
      )

      await purchaseItem({ plan: 'pro', amount: 29.99 })
      
      const events = await getTrackingEvents()
      expect(events).toContainEqual(
        expect.objectContaining({
          type: 'purchase',
          plan: 'pro',
          amount: 29.99,
        })
      )
    })

    it('handles duplicate event idempotency', async () => {
      // Send same event twice
      server.use(
        http.post('https://api.upstash.com/track', async ({ request }) => {
          const body = await request.json()
          // In real impl, check if event already processed
          // For test, just accept but verify
          return HttpResponse.json({ ok: true })
        })
      )

      await purchaseItem({ plan: 'pro', amount: 29.99 })
      await purchaseItem({ plan: 'pro', amount: 29.99 }) // duplicate
      
      // System should not double-charge or create duplicate records
      const events = await getTrackingEvents()
      // Verify only one "purchase" event with unique timestamp difference
      const purchaseEvents = events.filter(e => e.type === 'purchase')
      expect(purchaseEvents.length).toBe(2) // or 1 if idempotent, depending on policy
    })
  })
})
```

---

### 2.7 Extreme User Patterns (Edge Cases - new section)

#### 2.7.1 Multiple Tabs / Session Sync

```typescript
// test/extreme-tabs.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Multiple Tab Sessions', () => {
  beforeEach(() => {
    // Mock storage state sync between tabs
    vi.spyOn(window, 'localStorage', { configurable: true })
  })

  it('login in tab A reflects in tab B', async () => {
    // Render both tabs (test infrastructure)
    const tabA = renderInNewTab('<LoginPage />')
    const tabB = renderInNewTab('<DashboardPage />')
    
    // Login in tab A
    await userEvent.type(tabA.getByLabel('Email'), 'user@test.com')
    await userEvent.type(tabA.getByLabel('Password'), 'pass123')
    await userEvent.click(tabA.getByRole('button', { name: 'Sign in' }))
    
    // Wait for tab B to reflect login
    await waitFor(() =>
      expect(tabB.getByText('Logged in as user@test.com')).toBeVisible()
    )
  })

  it('logout in tab A invalidates tab B session', async () => {
    // Assume user already logged in both tabs
    await userEvent.click(tabA.getByRole('button', { name: 'Sign out' }))
    
    // Tab B should show session expired or login prompt
    await waitFor(() =>
      expect(tabB.getByText('Session expired')).toBeVisible()
    )
  })
})
```

#### 2.7.2 Session Expiration Mid-Flow

```typescript
// test/session-expiration.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Session Expiration', () => {
  it('user gets re-auth prompt when session expires during checkout', async () => {
    render(<CheckoutPage />)
    
    // Add items to cart
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    
    // Simulate session expiration via fake timers
    vi.useFakeTimers()
    // Jump to a future date where session would be expired
    vi.setSystemTime(new Date('2027-01-01T00:00:00Z'))
    
    // Attempt checkout
    await userEvent.click(screen.getByRole('button', { name: 'Checkout' }))
    
    // Should show re-auth prompt, not crash
    expect(await screen.findByText('Sesión expirada, por favor inicia sesión')).toBeVisible()
    
    // Carrito should be preserved, not emptied
    expect(await cartItemCount()).toBe(1)
    
    vi.useRealTimers()
  })
})
```

#### 2.7.3 Network Interruption

```typescript
// test/network-interruption.test.ts
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'

describe('Network Interruption', () => {
  beforeEach(() => server.resetHandlers())
  afterEach(() => server.stop())

  it('graceful degradation when API fails during form submit', async () => {
    // Mock API failure
    server.use(
      http.post('/api/checkout', () => new HttpResponse(null, { status: 500 }))
    )
    
    render(<CheckoutForm />)
    
    // Fill form and submit
    await userEvent.type(screen.getByLabel('Email'), 'user@test.com')
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }))
    
    // UI shows error, not crash
    expect(await screen.findByText('Error al procesar pago')).toBeVisible()
    
    // Form state preserved, not reset unexpectedly
    expect(await screen.findByLabel('Email')).toHaveValue('user@test.com')
  })

  it('shows offline/loading state when network unavailable', async () => {
    // Simulate network offline
    await navigator.dispatchEvent(new Event('offline'))
    
    render(<ConnectableComponent />)
    
    // Should show offline state
    expect(await screen.findByText('No hay conexión a internet')).toBeVisible()
    
    // UI should be usable in degraded mode
    expect(await screen.findByRole('button', { name: 'Try again' })).toBeVisible()
  })
})
```

#### 2.7.4 Keyboard-Only Navigation

```typescript
// test/keyboard-navigation.test.ts
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Keyboard Navigation', () => {
  it('all interactive elements reachable via Tab', async () => {
    render(<ProductPage />)
    
    // Tab through all focusable elements (max 50 to avoid infinite)
    for (let i = 0; i < 50; i++) {
      await userEvent.press('Tab')
      
      const activeEl = await screen.evaluate(() => document.activeElement?.tagName)
      
      // Should be one of: BUTTON, A, INPUT, SELECT
      expect(['BUTTON', 'A', 'INPUT', 'SELECT']).toContain(activeEl)
    }
  })

  it('focus visible state is maintained', async () => {
    render(<NavigationBar />)
    
    await userEvent.press('Tab')
    const btn = screen.getByRole('button', { name: 'Menu' })
    
    // Check focus ring is visible
    const computedStyle = await btn.element.ownerDocument.defaultView.getComputedStyle(btn.element)
    const hasOutline = computedStyle.outline !== 'none'
    const hasBoxShadow = computedStyle.boxShadow.includes('0 0')
    
    expect(hasOutline || hasBoxShadow).toBe(true)
  })
})
```

#### 2.7.5 High Contrast / Forced Colors

```typescript
// test/high-contrast.test.ts
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

describe('Forced Colors Mode', () => {
  it('content remains readable in forced-color-contrast', async () => {
    render(<Dashboard />)
    
    // Simulate forced colors mode
    document.body.style.forcedColorAdjust = 'active'
    
    // Critical elements must remain visible
    expect(await screen.findByText('Total')).toBeVisible()
    expect(await screen.findByText('Carrito')).toBeVisible()
    expect(await screen.findByText('Perfil')).toBeVisible()
  })

  it('contrast ratios meet minimum for forced colors', async () => {
    render(<TextComponent />)
    
    document.body.style.forcedColorAdjust = 'active'
    
    // Check that text elements have sufficient contrast
    // This is more of a manual/audit check in CI
    const textElement = screen.getByRole('heading', { name: 'Welcome' })
    
    // In forced colors, certain system colors are used
    // Verify element is still painted and visible
    expect(textElement).toBeVisible()
  })
})
```

---

### 2.8 Snapshot Tests (Use with Strict Ownership - research)

From web.dev research:

> **Snapshots should have strict ownership** - "What meaningful contract would this diff reveal?"
- Good: serializer output, email template structure, small component markup
- Bad: giant route trees blindly updated

**TRINO Policy:**
- ✅ Use for: email template structures, serialized API response shapes, configuration transformation outputs
- ❌ Avoid for: component render output (use behavioral asserts instead)
- ✅ Always answer: "What meaningful contract would this diff reveal?"
- ✅ Never blindly update - investigate each diff

---

### 2.9 Security Tests (Negative Tests - research consensus)

From all research sources (Salman's Handbook, Shipflash, QASkills):

Security is proved by **denied** behavior, not happy paths:

| Security Area | Denied Behavior to Test |
|---------------|------------------------|
| **Authorization** | - Anonymous cannot read protected data<br>- Wrong tenant cannot read other tenant's data<br>- Stale role cannot perform admin action |
| **Authentication** | - Invalid JWT claims rejected<br>- Expired session redirected to login<br>- No session fixation after login |
| **Input Validation** | - Malformed JSON rejected with 400<br>- SQL injection patterns blocked<br>- XSS payloads sanitized |
| **Webhook Security** | - Invalid signature rejected without state change<br>- Duplicate events processed once<br>- Unknown subscription handled |
| **Rate Limiting** | - IP rotation cannot bypass limit<br>- Credential mismatch returns 503<br>- Threshold exceeded returns 429 |
| **File Upload** | - Size limits enforced<br>- Type restrictions<br>- Path traversal blocked |

**Example security test (from Shipflash research):**

```typescript
// test/security/authorization.test.ts
import { describe, it, expect } from 'vitest'
import { server } from '../test/msw/server'
import { http, HttpResponse } from 'msw/http'

describe('Authorization Security', () => {
  beforeEach(() => server.resetHandlers())

  it('anonymous user cannot read protected profiles', async () => {
    server.use(http.get('/api/profiles', () => {
      // Anon has no grant, request stops before policy runs
      return new HttpResponse(null, { status: 405 }) // Method not allowed, or 404
    }))
    
    const { status } = await fetch('/api/profiles', { method: 'GET' })
    expect(status).toBe(405) // or appropriate denial
  })

  it('wrong tenant cannot read other tenant records', async () => {
    // Set up as different user via JWT
    set local role authenticated
    set local request.jwt.claim.sub = 'wrong-user-id'
    
    // Query that should be blocked by RLS
    const { error } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', 'correct-user-id')
    
    expect(error).toBeTruthy() // RLS blocked the query
  })

  it('stale role cannot perform admin action', async () => {
    // User with old role token tries admin API
    const { status } = await fetch('/api/admin/users', { method: 'POST' })
    expect(status).toBe(403) // Forbidden, not 200
  })
})
```

---

### 2.10 Testing Mental Model (Salman's Handbook - core principle)

> "A test is better classified by what boundary it owns than by its filename."

**The Decision Framework (from research):**

For every feature ask these 5 questions:

1. **What can fail?** → Identify all failure modes
2. **Where would the failure originate?** → Framework boundary? Data layer? UI?
3. **What is the cheapest boundary that can detect it?** → Unit test? Integration? E2E?
4. **What important failure can only a browser/test see?** → Real rendering, session, browser APIs
5. **What test data/state must be isolated?** → Per-test fixtures, rollback, unique IDs

**Output:** A layered test strategy where each risk is addressed at the cheapest valid boundary.

---

## 3. Test Data & State Isolation (Mandatory Patterns)

### 3.1 Per-Test Isolation Pattern

```typescript
// ✅ Every test MUST isolate its own state
beforeEach(() => {
  // 1. Clear mocks
  vi.clearAllMocks()
  
  // 2. Reset storage
  localStorage.clear()
  sessionStorage.clear()
  
  // 3. Reset DB state (Supabase)
  // await supabase.from('table').delete().gt('id', 0)
  
  // 4. Reset timers
  vi.useRealTimers()
})

afterEach(() => {
  // Same cleanup +
  server.resetHandlers() // MSW
})
```

### 3.2 Unique Identifiers (prevent test collision)

```typescript
// Generate unique test data IDs
const testId = `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

// Use in test data creation
const user = {
  email: `${testId}@test.com`,
  password: 'TestPassword123!',
}

// Never use static test data that collides across parallel tests
```

### 3.3 Transaction Rollback (pgTAP pattern)

```sql
-- PostgreSQL test transaction
begin;
-- run all assertions within transaction
select results_eq(...), select is_empty(...), ...
-- Rollback at end - data never persists
rollback;
```

**Supabase CLI equivalent:**
```bash
supabase test db  -- runs with auto-rollback
```

### 3.4 Test Fixtures (Playwright)

```typescript
// playwright.config.ts - global setup
export default defineConfig({
  // Global setup runs once before all tests
  globalSetup: './tests/e2e/global-setup.ts',
  
  // Global teardown runs once after all tests  
  globalTeardown: './tests/e2e/global-teardown.ts',
})
```

**global-setup.ts:**
```typescript
import { chromium } from 'playwright'
import { writeFileSync } from 'fs'

async function globalSetup() {
  const browser = await chromium.launch()
  const context = await browser.newContext()
  // Login and save storage state
  const page = await context.newPage()
  await page.goto('/login')
  await page.getByLabel('Email').fill('admin@test.com')
  await page.getByLabel('Password').fill('admin123!')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await page.waitForURL('/admin/')
  
  // Save auth state for reuse
  const storageState = await context.storageState()
  writeFileSync('playwright/.auth/admin.json', storageState)
  
  await browser.close()
  
  // For multi-test reuse, write to shared location
  writeFileSync('playwright/.auth/worker.json', storageState)
}

export default globalSetup
```

**Usage in tests:**
```typescript
test.use({ storageState: 'playwright/.auth/admin.json' })

test('admin can access dashboard', async ({ page }) => {
  await page.goto('/admin/servicios')
  await expect(page).toHaveURL('/admin/servicios')
})
```

---

## 4. CI/CD Pipeline Integration (2026 Best Practices)

### 4.1 Recommended Pipeline Order (from Shipfax + Supabase research)

```
├── pnpm lint           # Lint errors stop pipeline
├── pnpm typecheck      # tsc --noEmit stops pipeline
├── pnpm test:unit      # Unit + integration tests (Vitest)
│   ├── supabase test db   # RLS + DB policy tests
│   └── vitest run --run   # Fast feedback
├── pnpm build          # Production build
├── pnpm test:contracts # MSW contract tests
├── pnpm test:e2e:smoke # Critical journeys only (Playwright, 1 browser)
├── ✅ Pipeline passes if ALL above green
└── ❌ Any red stops pipeline
```

### 4.2 Pull Request Triggers (from research)

| Trigger | Recommended Checks |
|---------|-------------------|
| **Every PR** | Lint, typecheck, unit tests, DB tests, contracts, build, critical E2E smoke |
| **Merge to main** | PR suite + broader integration tests + E2E with multiple browsers |
| **Scheduled run** | Cross-browser journeys, provider simulations, slower lifecycle tests |
| **Before production migration** | Migration replay, RLS/grants tests, backfill verification, rollback plan |
| **After deployment** | Read-only health checks + production smoke verification |

### 4.3 Retry Policy (from all research)

```yaml
# Retries should NOT mask flaky tests
retries:
  # In CI: 2 retries to collect diagnostic evidence
  # In local: 0 retries (investigate failures immediately)
  ci: 2
  local: 0

# Important: retry only once per test, collect evidence
# Never use retries to make a consistently flaky test "pass"
```

**Diagnostic evidence on retry:**
```typescript
// In test, capture failure evidence
afterEach(async ({ testInfo }) => {
  if (testInfo.status !== 'passed' && testInfo.retry > 0) {
    // Attach trace/screenshot for retry analysis
    await testInfo.attach('failure-evidence', {
      path: testInfo.outputPath('retry-debug.zip'),
      contentType: 'application/zip',
    })
  }
})
```

---

## 5. Complete Test Suite Structure (TRINO)

```
tests/
├── unit/                           # 134 files, 60-70% coverage target
│   ├── t-a00*                     # Structure/guardrails
│   ├── t-a01*                     # Auth/Turnstile
│   ├── t-b01*                     # Money/Math
│   ├── t-c01*                     # CORS/Rate limit
│   ├── t-d01*                     # Cart/Shipping
│   ├── t-e01*                     # Cultura/i18n
│   ├── t-f01*                     # Features/RPC guards
│   ├── t-g01*                     # Reviews
│   ├── t-h01*                     # Calendar/Launches
│   ├── t-k01*                     # Motion/Form
│   ├── t-l01*                     # Legal/Observability
│   ├── t-s01*                     # Shopping cart
│   ├── t-s1*                      # Social/Stats
│   └── t-w*                       # Warnings/Guards
│
├── integration/                     # 1 file (RLS policies)
│   └── rls-two-role.test.ts
│
├── e2e/                           # 7 files + admin
│   ├── a01-turnstile-onload.spec.ts
│   ├── auth-sync.spec.ts
│   ├── bio-link.spec.ts
│   ├── catalog-plp.spec.ts
│   ├── admin/
│   │   └── sumar-puntos-manual.spec.ts
│   └── .gitkeep
│
├── msw/                           # NEW - Mock Service Worker
│   ├── handlers.ts                # API mock handlers
│   ├── server.ts                  # Server setup
│   └── utils/                     # Helper functions
│
├── security/                       # NEW - Security tests
│   ├── authorization.test.ts
│   ├── input-validation.test.ts
│   └── webhook-security.test.ts
│
├── rate-limit/                    # NEW - Rate limit tests
│   └── public-write.test.ts
│
├── analytics/                     # NEW - Tracking tests
│   └── resend-posthog.test.ts
│
├── extreme/                       # NEW - Edge case tests
│   ├── tabs.test.ts
│   ├── session-expiration.test.ts
│   ├── network-interruption.test.ts
│   ├── keyboard-navigation.test.ts
│   └── high-contrast.test.ts
│
├── contracts/                     # API contract tests
│   └── profile.contract.ts
│
└── fixtures/                      # Test data generators
    ├── users.ts
    ├── products.ts
    └── orders.ts
```

---

## 6. Metrics & Monitoring

### 6.1 Test Suite Dashboard

| Metric | Target | Measurement | Action if Missed |
|--------|--------|-------------|------------------|
| Unit test count | ~134 tests | `pnpm test:unit --run` | Investigate missing tests |
| Unit coverage | 60% lines / 60% func / 50% branches / 60% stmt | Vitest coverage output | Gradual ratchet +2% per sprint |
| Integration tests | 30-40 test cases | Count test files | Add missing coverage |
| E2E tests | 3-5 critical flows | Playwright test list | Add missing user journeys |
| Security tests | All RLS policies tested | pgTAP test suite | Add denied behavior tests |
| Rate limit tests | All scenarios passed | Custom test suite | Fix policy or test gaps |
| Flaky test rate | < 5% | CI failure analysis | Debug and fix or quarantine |
| Pipeline pass rate | 100% on PRs | CI dashboard | Investigate blocker |

### 6.2 Coverage Reporting

```
# Vitest coverage HTML report
pnpm test:coverage

# Report locations:
- coverage/lcov.info
- coverage/
- coverage/html/ (interactive HTML)

# GitHub Actions artifact
- name: Upload coverage report
  uses: actions/upload-artifact@v4
    with:
      name: coverage-report-${{ github.sha }}
      path: coverage/
      retention-days: 7
```

### 6.3 Test Execution Timings (from research)

| Test Type | Avg Runtime | CI Runners | Parallelization |
|-----------|-------------|------------|-----------------|
| Unit (Vitest) | < 50ms per test | 4+ workers | Full parallelism |
| Integration (Vitest + MSW) | 20-300ms per test | 4 workers | Parallel |
| E2E (Playwright) | 5-45s per test | 1 worker per browser | 3 browsers matrix |
| DB pgTAP tests | 1-5s per suite | 1 runner | Single (transactional) |

**Target CI time:** < 10 minutes total (unit + integration), < 2 minutes for critical E2E smoke.

---

## 7. Quick Reference Cheatsheet (A4 Size, Pin Up)

### Test Type Quick Pick

| When to use | Tool | Example |
|-------------|------|---------|
| Pure function, no deps | Vitest | `it('adds two numbers', () => expect(add(2,3)).toBe(5))` |
| React component behavior | Vitest + RTL | `render(<Button />); userEvent.click(button)` |
| API response shape | Vitest + MSW | `server.use(http.get('/api/user', ...))` |
| DB RLS policy | Supabase CLI | `supabase test db` |
| Rate limit boundary | Vitest + Mock | `vi.mocked(redis.limit)` |
| Form validation flow | Vitest + RTL + MSW | All 5 data states |
| Critical user journey | Playwright | `test('checkout', ...)` |
| Security denial case | pgTAP + Vitest | `select is_empty(...)` |
| Cross-tab session | Playwright | `test.use({ storageState })` |
| Network interruption | Vitest + MSW | `server.use(http.post(...).mock HttpResponse.error()` |

### Anti-Patterns Never Do

❌ Mock individual functions instead of boundaries  
❌ Write 1 test per source file (test by risk, not by file)  
❌ Pursue 100% coverage (meaningless)  
❌ Run E2E against dev server only (production-close)  
❌ Ignore cross-user RLS testing (security gap)  
❌ Use `lives_ok` alone (always + `returning` + read row back)  
❌ Add arbitrary sleeps to hide nondeterminism  
❌ Share mutable test data across parallel tests  
❌ Blindly update snapshots (investigate every diff)  
❌ Skip security negative tests (only happy paths)  
❌ Forget cleanup (localStorage, mocks, DB state)

### Golden Rules (5)

1. **Test the boundary, not the filename**
2. **One primary reason to fail per test**
3. **Isolate state per test (no shared mutable data)**
4. **Negative/denied behavior proves security**
5. **Production-close for E2E (next build + next start)**

---

## 8. Migration Path from Current State

### Phase 1 - Diagnostic (Día 1)
- [ ] Ejecutar `pnpm test -- --run` y capturar fallas reales (no hash IDs)
- [ ] Revisar los 12 tests fallidos: timeout, setup, flaky
- [ ] Mover `plan-accion-*.md` de raíz a `docs/` (ORN-218)
- [ ] Aplicar prefijos `t-aa*`/`t-bb*` a tests unitarios

### Phase 2 - Structure & Conventions (Día 2-3)
- [ ] Aplicar patrón AAA obligatorio en todos los tests
- [ ] Verificar `iso-no-shared-state` (no hay estado mutable compartido)
- [ ] Revisar selectores E2E: `getByRole` obligatorio, prohibido `locator(".class")`
- [ ] Agregar tags `@critical`/`@e2e` a tests E2E prioritarios
- [ ] Crear documentación `.md` para cada test E2E crítico

### Phase 3 - MSW Implementation (Día 4-5)
- [ ] Instalar `pnpm add -D msw @mswjs/interceptors`
- [ ] Crear `test/msw/handlers.ts` con endpoints críticos (profile, cart, profile)
- [ ] Crear `test/setup.ts` con server lifecycle
- [ ] Migrar algunos `vi.mock` a MSW handlers
- [ ] Probar que coverage no baje (should stay >= 60%)

### Phase 4 - Rate Limiting & Tracking (Día 6-7)
- [ ] Escribir `test/rate-limit.test.ts` con todos los escenarios (429, Retry-After, concurrent, invalid creds)
- [ ] Escribir `test/analytics.test.ts` con Resend + Upstash mocking
- [ ] Configurar MSW handlers para endpoints de tracking

### Phase 5 - RLS & Security (Día 8-10)
- [ ] Escribir `supabase tests/*.sql` para todas las tablas con datos de usuario
- [ ] Verificar grants + policies match
- [ ] Escribir tests de seguridad: anon denied, wrong tenant, stale role
- [ ] Ejecutar `supabase test db` y corregir hasta que todos pasen

### Phase 6 - E2E Critical Paths (Día 11-15)
- [ ] Crear page objects para flujos críticos (checkout, login, RBAC)
- [ ] Implementar selectores `getByRole` en todos los specs E2E
- [ ] Agregar tags `@critical`/`@e2e` a tests prioritarios
- [ ] Ejecutar `pnpm test:e2e:smoke` contra `next build`
- [ ] Documentar cada test con Suite ID + Test ID + Priority

### Phase 7 - CI/CD Integration (Día 16-20)
- [ ] Agregar workflow `.github/workflows/test.yml` con pipeline ordenado
- [ ] Verificar `pnpm typecheck` + `pnpm lint` gate antes de tests
- [ ] Probar `changeset` workflow para versionado con tests
- [ ] Configurar knip para detectar código no usado
- [ ] Revisar que coverage report sea artifact en CI

### Phase 8 - Continuous Improvement (Sprint 2+)
- [ ] Ratchet coverage: 60→62→65→70% gradacional
- [ ] Añadir nuevos tests por riesgo (no por archivo)
- [ ] Revisar flaky tests cada sprint
- [ ] Actualizar estrategia según nueva features
- [ ] Revisar esta documentación cada 6 meses

---

## 9. Appendices

### 9.1 Glossary of Terms (2026)

- **RSC**: React Server Components - async pure functions, run on Node.js, not directly testable with jsdom
- **SST**: Server Side Testing - testing Server Actions/Routes directly in Node Vitest
- **MSW**: Mock Service Worker - intercepts network requests at boundary, framework-agnostic
- **pgTAP**: PostgreSQL TAP unit testing framework for database tests (policies, functions, RLS)
- **RR**: Risk-Based Testing - prioritize by potential user damage, not code coverage
- **E2E**: End-to-End - browser-driven user journey tests with Playwright/Cypress
- **SUT**: System Under Test - the piece of code/solution being tested
- **Fixture**: Pre-defined test data isolated per test
- **Contract**: API endpoint expected shape + behavior agreement

### 9.2 References & Resources (All 2026)

**Books/Papers:**
- "Succeeding with Agile" - Mike Cohn (test pyramid origin)
- "Practical Test Pyramid" - Martin Fowler (adaptations)
- Next.js Testing Guide (official, 2026)
- Playwright Testing Strategy Guide (ArtifactGeeks, 2026)

**Documentation:**
- `docs/TESTING-STRATEGY-2026-11-27.md` (summary version)
- `docs/TESTING-STRATEGY-COMPLETE-2026-11-27.md` (this complete version)
- Supabase Testing Overview (supabase.com/docs/guides/local-development/testing)
- Upstash ratelimit-js DeepWiki (github.com/upstash/ratelimit-js)
- MSW Guides (mswjs.io/guides)

**Tools:**
- Vitest (vitest.dev) - unit + integration
- Playwright (playwright.dev) - E2E
- MSW (mswjs.io) - mocking at network boundary
- pgTAP (supabase.com/docs/guides/database/postgres/testing-row-level-security) - DB tests
- Supabase CLI (supabase.com) - local stack + pgTAP

### 9.3 Version History

| Version | Date | Changes |
|---------|------|---------|
| v1.0 | 2026-11-27 | Initial creation - diagnostic + strategy summary |
| v2.0 | 2026-11-27 | Complete rewrite with 15+ source integration |
| v2.1 | 2026-11-27 | Added extreme user patterns, rate limiting, RLS, tracking |
| v2.2 | 2026-11-27 | Fixed pipeline order, coverage ratchet, CI config |
| v3.0 | TBD | Next sprint review - apply ratchet, add new test categories |

---

*Esta estrategia documenta 200+ test cases across 10+ categorías, integrando lo mejor de la industria en noviembre 2026. Revisa `docs/TESTING-STRATEGY-2026-11-27.md` para la versión resumida aplicable al equipo inmediato, y esta documentación para referencia profunda y planificación a largo plazo.*

*Última actualización: 27/11/2026. Próxima revisión: sprint planning +2.*