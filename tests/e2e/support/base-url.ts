// Shared E2E base URL. AdGuardHome occupies 3000 on some dev machines;
// override with E2E_PORT when running locally.
export const E2E_PORT = process.env.E2E_PORT ?? '3000';
export const BASE_URL = `http://localhost:${E2E_PORT}`;
