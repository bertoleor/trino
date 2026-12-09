/**
 * MSW Handlers Index
 * 
 * Exports all Mock Service Worker handlers for TRINO e-commerce testing.
 * 
 * Usage in tests:
 *   import { server } from '../msw/server'
 *   import { getProfile, addToCart, createOrder, stripeWebhook } from '../msw/handlers'
 *   
 *   beforeEach(() => server.resetHandlers())
 *   server.use(getProfile, addToCart, createOrder, stripeWebhook)
 */

// Profile handlers
export { getProfile } from './profile'
export { updateProfile } from './profile'

// Cart handlers
export { addToCart } from './cart'
export { removeFromCart } from './cart'
export { getCart } from './cart'
export { clearCart } from './cart'
export { validateCartForCheckout } from './cart'

// Purchase handlers
export { createOrder } from './purchase'
export { confirmOrder } from './purchase'
export { getOrder } from './purchase'
export { updateOrderStatus } from './purchase'

// Webhook handlers
export { stripeWebhook } from './purchase'

// Combine all handlers for use in tests
export const allHandlers = [
  // Profile
  getProfile,
  updateProfile,
  // Cart
  addToCart,
  removeFromCart,
  getCart,
  clearCart,
  validateCartForCheckout,
  // Purchase
  createOrder,
  confirmOrder,
  getOrder,
  updateOrderStatus,
  // Webhooks
  stripeWebhook,
]