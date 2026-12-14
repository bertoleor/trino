import { expect, test } from '@playwright/test';
import { createHash } from 'node:crypto';

const MODAL_URL = '/es-AR/admin/modal-sumar-puntos-manual-camila-navarro-desktop';
const ADMIN_URL = '/es-AR/admin';
// El proxy RBAC redirige las rutas admin a /staff/login (staff login, sin locale)
// conservando el destino sin su prefijo de locale.
const LOGIN_URL = '/login';
const ADMIN_PATH = (p: string) => p.replace(/^\/es-AR/, '');
const STAFF_LOGIN_URL = (p: string) => `/staff/login?redirect=${encodeURIComponent(ADMIN_PATH(p))}`;

// El rate limiter de auth (5 req/15m por IP) es acumulativo entre tests del mismo
// host: los tres proyectos de browser corren en paralelo en CI compartiendo la IP,
// así que la IP se deriva de project+title+retry (patrón de staff-login.spec.ts)
// para que cada invocación tenga su propio cubo y nunca reciba un 429.
test.beforeEach(async ({ context }, testInfo) => {
	const digest = createHash('sha256')
		.update(`${testInfo.project.name}:${testInfo.title}:${testInfo.retry}`)
		.digest('hex')
		.slice(0, 8);
	await context.setExtraHTTPHeaders({ 'x-forwarded-for': `2001:db8::${digest}` });
});

test.describe('admin modal "Sumar Puntos Manual" — protección de ruta (RBAC)', () => {
	test('sin sesión de admin, acceder al modal redirige a login', async ({ page }) => {
		const response = await page.goto(MODAL_URL);
		expect(response?.status()).toBe(200);

		// El proxy redirige a /staff/login cuando no hay usuario autenticado con rol admin
		await expect(page).toHaveURL(STAFF_LOGIN_URL(MODAL_URL));
		await expect(page.locator('input[id="staff-email"]')).toBeVisible();
		await expect(page.locator('input[id="staff-password"]')).toBeVisible();
	});

	test('sin sesión de admin, acceder al panel redirige a login', async ({ page }) => {
		const response = await page.goto(ADMIN_URL);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveURL(STAFF_LOGIN_URL(ADMIN_URL));
	});

	test('el login requiere verificación de captcha (turnstile), no se puede saltar', async ({
		page,
	}) => {
		await page.goto(LOGIN_URL);
		await expect(page.locator('button[type="submit"]')).toBeDisabled();
		// Turnstile monta el widget (div[data-sitekey], puede quedar vacío sin sitekey
		// en el entorno local) y un input hidden como canal del token.
		await expect(page.locator('[data-sitekey]')).toHaveCount(1);
		await expect(page.locator('input[name="cf-turnstile-response"]')).toHaveCount(1);
	});

	test('el modal requiere sesión autenticada: sin ella no se renderiza el contenido del modal', async ({
		page,
	}) => {
		await page.goto(MODAL_URL);

		// Si no hay sesión, el AdminLayout hace redirect a login antes de renderizar el modal
		await expect(page).toHaveURL(/\/login\?redirect=/);

		// Verificación de doble certeza: el contenido del modal no está presente
		await expect(page.locator('text="Sumar Puntos Manual"')).not.toBeVisible();
	});
});
