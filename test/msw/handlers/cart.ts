/**
 * Cart API Handlers for MSW
 * 
 * Mocks for cart-related endpoints used in purchase flow testing.
 * Critical for testing: add item, remove item, cart validation,
 * checkout prevention when cart is empty.
 */

import { HttpResponse, http } from 'msw/http'

/**
 * POST /api/cart/add - Add item to cart
 */
export const addToCart = http.post('http://localhost:3000/api/cart/add', async ({ request }) => {
  const body = await request.json()
  const { productId, quantity } = body || {}

  if (!productId) {
    return HttpResponse.json(
      { error: 'Product ID is required' },
      { status: 400 }
    )
  }

  if (!quantity || quantity < 1) {
    return HttpResponse.json(
      { error: 'Quantity must be at least 1' },
      { status: 400 }
    )
  }

  // Simulate successful add to cart
  return HttpResponse.json({
    success: true,
    cartItem: { productId, quantity, id: `cart-item-${Date.now()}` },
    cartTotal: 99.99,
  })
})

/**
 * POST /api/cart/remove - Remove item from cart
 */
export const removeFromCart = http.post('http://localhost:3000/api/cart/remove', async ({ request }) => {
  const body = await request.json()
  const { itemId } = body || {}

  if (!itemId) {
    return HttpResponse.json(
      { error: 'Item ID is required' },
      { status: 400 }
    )
  }

  return HttpResponse.json({
    success: true,
    removed: true,
  })
})

/**
 * GET /api/cart - Get cart state
 */
export const getCart = http.get('http://localhost:3000/api/cart', () => {
  return HttpResponse.json({
    items: [],
    total: 0,
    cartId: `cart-${Date.now()}`,
  })
})

/**
 * POST /api/cart/clear - Clear cart
 */
export const clearCart = http.post('http://localhost:3000/api/cart/clear', () => {
  return HttpResponse.json({
    success: true,
    cleared: true,
  })
})

/**
 * POST /api/cart/validate - Validate cart before checkout
 * Critical for: "carrito vacío no permite checkout"
 */
export const validateCartForCheckout = http.post('http://localhost:3000/api/cart/validate', () => {
  return HttpResponse.json({
    valid: false,
    reason: 'Carrito vacío',
    itemsCount: 0,
  })
})