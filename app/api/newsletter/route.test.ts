import { NextRequest, NextResponse } from 'next/server'
import { describe, expect, it, vi } from 'vitest'
import { POST } from './route'

const provider = vi.fn()
vi.mock('pliny/newsletter', () => ({ NewsletterAPI: () => () => provider() }))

let visitor = 0
const subscribe = async (status: number) => {
  provider.mockResolvedValueOnce(NextResponse.json({}, { status }))
  const request = new NextRequest('http://localhost/api/newsletter', {
    method: 'POST',
    headers: { 'x-forwarded-for': `10.0.0.${++visitor}` },
    body: JSON.stringify({ email: 'reader@example.com' }),
  })
  const response = await POST(request, { params: Promise.resolve({}) })
  return { status: response.status, body: await response.json() }
}

describe('newsletter responses', () => {
  it('answers a rejected address exactly like a new one', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    const fresh = await subscribe(201)
    expect(fresh.status).toBe(201)
    expect((await subscribe(400)).status).toBe(201)
    expect((await subscribe(409)).status).toBe(201)
  })

  it('reports and logs provider failures without the provider status', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})
    for (const status of [401, 429, 500]) {
      expect((await subscribe(status)).status).toBe(502)
    }
    expect(log).toHaveBeenCalledWith('newsletter: provider responded 401')
  })
})
