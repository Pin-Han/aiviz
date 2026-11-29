import { describe, it, expect } from 'vitest'
import { isPublicHost, normalizeStoreUrl } from '../url.js'

describe('normalizeStoreUrl', () => {
  it('accepts a bare domain', () => {
    expect(normalizeStoreUrl('Shop.Example.com')).toBe('shop.example.com')
  })

  it('takes the host from a full product URL', () => {
    expect(normalizeStoreUrl('https://shop.example.com/products/x?v=1')).toBe('shop.example.com')
  })

  it('accepts myshopify domains and trims whitespace', () => {
    expect(normalizeStoreUrl('  demo.myshopify.com  ')).toBe('demo.myshopify.com')
  })

  it('accepts http input (we always connect over https)', () => {
    expect(normalizeStoreUrl('http://shop.example.com')).toBe('shop.example.com')
  })

  it('rejects empty input, other schemes, credentials and odd ports', () => {
    expect(normalizeStoreUrl('')).toBeNull()
    expect(normalizeStoreUrl('ftp://shop.example.com')).toBeNull()
    expect(normalizeStoreUrl('https://user:pw@shop.example.com')).toBeNull()
    expect(normalizeStoreUrl('https://shop.example.com:8443')).toBeNull()
  })

  it('rejects internal and literal-IP hosts', () => {
    expect(normalizeStoreUrl('localhost')).toBeNull()
    expect(normalizeStoreUrl('http://127.0.0.1')).toBeNull()
    expect(normalizeStoreUrl('https://[::1]/')).toBeNull()
    expect(normalizeStoreUrl('printer.local')).toBeNull()
    expect(normalizeStoreUrl('intranet')).toBeNull()
  })
})

describe('isPublicHost', () => {
  it('allows ordinary domains', () => {
    expect(isPublicHost('us.getcubo.com')).toBe(true)
  })

  it('blocks internal suffixes and IPs', () => {
    expect(isPublicHost('api.internal')).toBe(false)
    expect(isPublicHost('10.0.0.1')).toBe(false)
    expect(isPublicHost('router.home.arpa')).toBe(false)
  })
})
