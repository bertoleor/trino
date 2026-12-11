/**
 * Profile API Handlers for MSW
 * 
 * Mocks for /api/profile endpoints used in frontend testing.
 * Follows the "mock at boundaries" pattern from testing strategy.
 */

import { HttpResponse, http } from 'msw/http'

/**
 * GET /api/profile - Get user profile
 */
export const getProfile = http.get('http://localhost:3000/api/profile', () => {
  return HttpResponse.json({ name: 'Ada', full_name: 'Ada Lovelace' })
})

/**
 * POST /api/profile - Update profile
 * Validates full_name field
 */
export const updateProfile = http.post('http://localhost:3000/api/profile', async ({ request }) => {
  const body = await request.json()

  if (!body.full_name) {
    return HttpResponse.json(
      { error: { code: 'VALIDATION', message: 'Full name required' } },
      { status: 400 }
    )
  }

  return HttpResponse.json({ ok: true })
})

/**
 * POST /api/profile - Update with missing data (400 case)
 */
export const updateProfileMissingFullName = http.post('http://localhost:3000/api/profile', async ({ request }) => {
  const body = await request.json()

  if (!body.full_name) {
    return HttpResponse.json(
      { error: { code: 'VALIDATION', message: 'Full name required' } },
      { status: 400 }
    )
  }

  return HttpResponse.json({ ok: true })
})