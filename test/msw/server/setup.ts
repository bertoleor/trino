/** 
 * MSW Test Server Setup for TRINO E-commerce 
 * 
 * Configuration for Vitest + MSW integration. 
 * Mocks API at network boundaries, NOT vi.mock per function. 
 * 
 * Usage in tests: 
 *   import { server } from './setup' 
 *   import { getProfile, addToCart, createOrder } from '../msw/handlers' 
 *   
 *   beforeEach(() => server.resetHandlers())
 *   server.use(getProfile, addToCart, createOrder)  // Add handlers as needed 
 *   afterAll(() => server.stop())
 * 
 * Note: MSW intercepts fetch calls automatically in Vitest environment. 
 * Ensure handlers are added before fetch calls in the test. 
 */

import { setupServer } from 'msw/node'

// Create server - handlers are added per-test via server.use()
const server = setupServer()

// Export server instance for use in tests
export { server }

// Export helper to reset handlers between tests
export const resetHandlers = () => server.resetHandlers()

// Export helper to add handlers
export const useHandlers = (...handlers) => server.use(...handlers)