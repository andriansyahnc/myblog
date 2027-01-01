import { describe, expect, it } from 'vitest'
import { formatJson } from './formatJson'

describe('formatJson', () => {
  const input = '{"id":1234567890123456789,"a":1,"a":2,"p":1.0,"s":"x, {y}: \\"z\\"","e":[],"o":{}}'

  it('keeps large integers, duplicate keys and number spelling', () => {
    expect(formatJson(input, '')).toBe(input)
    expect(formatJson(input)).toContain('"id": 1234567890123456789,')
    expect(formatJson(input)).toContain('"e": [],\n  "o": {}\n}')
  })

  it('matches JSON.stringify for ordinary input', () => {
    const value = { a: [1, { b: null }], c: 'd' }
    expect(formatJson(JSON.stringify(value))).toBe(JSON.stringify(value, null, 2))
  })

  it('throws on invalid input', () => {
    expect(() => formatJson('{broken')).toThrow()
  })
})
