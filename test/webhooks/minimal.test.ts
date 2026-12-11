import { HttpResponse, http } from 'msw/http'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'

import { setupServer } from 'msw/node'


const server = setupServer()

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' })
})

afterAll(() => {
  server.close()
})

beforeEach(() => {
  server.resetHandlers()
  server.use(
    http.get('http://localhost:3000/api/health', () => {
      return HttpResponse.json({ status: 'ok' })
    })
  )
})

describe('MSW Basic Test', () => {
  it('should intercept fetch calls', async () => {
    const response = await fetch('http://localhost:3000/api/health', {
      method: 'GET',
    })
    expect(response.status).toBe(200)
    const data = await response.json()
    expect(data).toEqual({ status: 'ok' })
  })
})