/**
 * Purchase API Handlers for MSW
 * 
 * Mocks for purchase/checkout endpoints. Critical for testing:
 * - Purchase flow security (cannot auto-confirm)
 * - Cart validation before checkout
 * - Duplicate submission prevention
 * - Rate limiting scenarios
 */

import { HttpResponse, http } from 'msw/http'

/**
 * POST /api/orders - Create order (purchase)
 * Validates that cart is not empty before allowing order creation
 */
export const _createOrder = http.post('http://localhost:3000/api/orders', async ({ request }) => {
  const body = await request.json()
  const { cartId: _cartId, items, total, userId: _userId } = body || {}

  // Critical validation: cart must have items
  if (!items || items.length === 0) {
    return HttpResponse.json(
      { error: 'Carrito vacío', code: 'EMPTY_CART' },
      { status: 400 }
    )
  }

  if (!total || total <= 0) {
    return HttpResponse.json(
      { error: 'Total inválido', code: 'INVALID_TOTAL' },
      { status: 400 }
    )
  }

  // Simulate order creation
  const orderId = `order-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  return HttpResponse.json({
    success: true,
    orderId,
    status: 'pending',
    total,
    items,
  })
})

/**
 * POST /api/orders/confirm - Confirm order (POST /purchase/confirm)
 * Critical security test: "user cannot skip checkout steps to auto-confirm"
 */
export const _confirmOrder = http.post('http://localhost:3000/api/orders/confirm', async ({ request }) => {
  const body = await request.json()
  const { orderId, userId: _userId, bypass } = body || {}

  // Security: Prevent bypass/auto-confirm
  if (bypass) {
    return HttpResponse.json(
      { error: 'Checkout steps must be completed' },
      { status: 403 }
    )
  }

  if (!orderId) {
    return HttpResponse.json(
      { error: 'Order ID required' },
      { status: 400 }
    )
  }

  return HttpResponse.json({
    success: true,
    orderId,
    status: 'confirmed',
    confirmedAt: new Date().toISOString(),
  })
})

/**
 * GET /api/orders/:id - Get order by ID
 * Critical for RLS tests: buyer vs seller access
 */
export const _getOrder = http.get('http://localhost:3000/api/orders/:id', ({ params }) => {
  const { id } = params

  // Simulate order lookup - in real app this would check RLS
  return HttpResponse.json({
    id,
    status: 'pending',
    total: 99.99,
    buyerId: 'buyer-1111',
    sellerId: 'seller-2222',
  })
})

/**
 * PATCH /api/orders/:id - Update order status
 * Critical RLS test: buyer cannot modify, seller can modify
 */
export const _updateOrderStatus = http.patch('http://localhost:3000/api/orders/:id', async ({ request, params }) => {
  const { id } = params
  const body = await request.json()
  const { status } = body || {}

  // Security validation based on role
  // In real app: RLS checks if user is seller
  // Here we mock: only specific statuses allowed
  const allowedStatuses = ['pending', 'processing', 'shipped', 'delivered']

  if (!status || !allowedStatuses.includes(status)) {
    return HttpResponse.json(
      { error: 'Invalid status' },
      { status: 400 }
    )
  }

  // Simulate status update
  return HttpResponse.json({
    id,
    status,
    updatedAt: new Date().toISOString(),
  })
})

/**
 * POST /api/webhooks/stripe - Stripe webhook endpoint
 * Critical for webhook security and idempotency testing
 */
export const _stripeWebhook = http.post('http://localhost:3000/api/webhooks/stripe', async ({ request }) => {
  const body = await request.json()
  const signature = request.headers.get('stripe-signature')

  // Validate signature structure: Stripe format is "t=<timestamp>, v1=<hash>"
  if (!signature || !/t=\d+/.test(signature) || !/v1=[a-f0-9]+/.test(signature)) {
    return HttpResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    )
  }

  // Validate event type
  const { type } = body || {}

  if (type === 'payment_intent.succeeded') {
    return HttpResponse.json({ received: true, type })
  }

  if (type === 'checkout.session.completed') {
    return HttpResponse.json({ received: true, type })
  }

  // Handle unknown event types gracefully
  return HttpResponse.json(
    { received: true, type, message: 'Unsupported event type' },
    { status: 200 }
  )
})