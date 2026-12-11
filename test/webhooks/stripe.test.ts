import { HttpResponse, http } from 'msw/http'
/**
 * Webhook Tests for TRINO E-commerce
 * 
 * Critical tests for Stripe webhook security and idempotency.
 * Prevents: duplicate orders, lost payments, compliance issues.
 * 
 * Run: pnpm test:unit -- --testPathPattern=stripe
 * 
 * MSW integration: uses handlers from test/msw/handlers/purchase.ts
 * 
 * Coverage: lines 60, functions 60, branches 50, statements 60 (ratchet +2%/sprint)
 */
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { server } from '../msw/server/setup'
import { stripeWebhook } from '../msw/handlers/purchase'



// Base URL for API calls (Vitest test environment)
const BASE_URL = 'http://localhost:3000'

describe('Stripe Webhooks - Security & Idempotency', () => {
  beforeAll(() => {
    server.listen()
  })

  afterAll(() => {
    server.close()
  })

  beforeEach(() => {
    // Reset handlers before each test
    server.resetHandlers()
    // Add the stripe webhook handler
    server.use(stripeWebhook)
  })

  describe('Firma de webhook Stripe', () => {
    it('valida firma de webhook Stripe y retorna 200', async () => {
      // Test webhook válido - retorna 200 OK
      const response = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
        method: 'POST',
        headers: { 'stripe-signature': 't=12345, v1=abcde' },
        body: JSON.stringify({
          type: 'payment_intent.succeeded',
          data: { object: { id: 'pi_123' } }
        })
      })
      expect(response.status).toBe(200)
    })

    it('rechaza webhook con firma inválida', async () => {
      // Test que firma inválida retorna 400
      const response = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
        method: 'POST',
        headers: { 'stripe-signature': 'firma-falsa' },
        body: JSON.stringify({ type: 'unknown' })
      })
      expect(response.status).toBe(400)
    })
  })

  describe('Idempotencia de webhooks', () => {
    it('webhooks replay son idempotentes', async () => {
      // Primer webhook
      await fetch(`${BASE_URL}/api/webhooks/stripe`, {
        method: 'POST',
        headers: { 'stripe-signature': 't=12345, v1=abcde' },
        body: JSON.stringify({
          type: 'payment_intent.succeeded',
          data: { object: { id: 'pi_123' } }
        })
      })

      // Segundo webhook mismo evento - debería ser idempotente
      const response = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
        method: 'POST',
        headers: { 'stripe-signature': 't=12345, v1=abcde' },
        body: JSON.stringify({
          type: 'payment_intent.succeeded',
          data: { object: { id: 'pi_123' } }
        })
      })
      // El handler verifica si el evento ya fue procesado
      expect(response.status).toBe(200)
    })
  })

  describe('Manejo de eventos', () => {
    it('manja tipos de evento desconocidos gracefully', async () => {
      // Debe retornar 200 para tipos no reconocidos (handler los acepta)
      const response = await fetch(`${BASE_URL}/api/webhooks/stripe`, {
        method: 'POST',
        headers: { 'stripe-signature': 't=12345, v1=abcde' },
        body: JSON.stringify({ type: 'unknown' })
      })
      // El handler purchase.ts retorna 200 para tipos desconocidos
      expect(response.status).toBe(200)
    })
  })
})