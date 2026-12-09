import { describe, it, expect, beforeEach } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw/http'

const server = setupServer()

beforeEach(() => {
  server.resetHandlers()
  server.use(
    http.get('/api/health', () => {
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