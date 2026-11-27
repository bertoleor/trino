import { expect, test } from '@playwright/test';

const MODAL_URL = '/es-AR/admin/modal-sumar-puntos-manual-camila-navarro-desktop';
const ADMIN_URL = '/es-AR/admin';
const LOGIN_URL = '/es-AR/login';

test.describe('admin modal "Sumar Puntos Manual" — protección de ruta (RBAC)', () => {
  test('sin sesión de admin, acceder al modal redirige a login', async ({ page }) => {
    const response = await page.goto(MODAL_URL);
    expect(response?.status()).toBe(200);

    // El AdminLayout redirige a /login cuando no hay usuario autenticado con rol admin
    await expect(page).toHaveURL(LOGIN_URL);
    await expect(page.locator('input[id="login-email"]')).toBeVisible();
    await expect(page.locator('input[id="login-password"]')).toBeVisible();
  });

  test('sin sesión de admin, acceder al panel redirige a login', async ({ page }) => {
    const response = await page.goto(ADMIN_URL);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(LOGIN_URL);
  });

  test('el login requiere verificación de captcha (turnstile), no se puede saltar', async ({
    page,
  }) => {
    await page.goto(LOGIN_URL);
    await expect(page.getByRole('button', { type: 'submit' })).toBeDisabled();
    await expect(page.locator('input[name="cf-turnstile-response"]')).toBeVisible();
  });

  test('el modal requiere sesión autenticada: sin ella no se renderiza el contenido del modal', async ({
    page,
  }) => {
    await page.goto(MODAL_URL);

    // Si no hay sesión, el AdminLayout hace redirect a login antes de renderizar el modal
    await expect(page).toHaveURL(LOGIN_URL);

    // Verificación de doble certeza: el contenido del modal no está presente
    await expect(page.locator('text="Sumar Puntos Manual"')).not.toBeVisible();
  });
});
