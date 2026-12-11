import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const vercelConfigPath = path.resolve(__dirname, '..', 'vercel.json')
const vercelConfig = JSON.parse(readFileSync(vercelConfigPath, 'utf8'))

const EXPECTED_SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-Permitted-Cross-Domain-Policies': 'none',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), autoplay=(), bluetooth=(), browsing-topics=(), camera=(), clipboard-read=(), clipboard-write=(), display-capture=(), document-domain=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), hid=(), interest-cohort=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), serial=(), sync-xhr=(), usb=(), web-share=(), xr-spatial-tracking=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'sha256-w+F6oAWXSTewHDhd9zs+HaXTKtUrGIu+bepBl/yMw5Y=' https://va.vercel-scripts.com https://vitals.vercel-insights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com; media-src 'self'; object-src 'none'; frame-src 'none'; frame-ancestors 'none'; manifest-src 'self'; worker-src 'self'; base-uri 'self'; form-action 'self';",
}

/**
 * Matches a Vercel header `source` pattern against a pathname.
 * Supports literal paths and `(.*)` wildcard segments used in vercel.json.
 */
function matchesVercelSource(source, pathname) {
  const escaped = source
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\\\(\\\.\\\*\\\)/g, '(.*)')
  return new RegExp(`^${escaped}$`).test(pathname)
}

/**
 * Resolves effective response headers for a given pathname using Vercel's
 * top-to-bottom rule merging semantics (later rules override earlier keys).
 */
function resolveHeaders(pathname) {
  const effective = {}
  for (const rule of vercelConfig.headers) {
    if (matchesVercelSource(rule.source, pathname)) {
      for (const { key, value } of rule.headers) {
        effective[key] = value
      }
    }
  }
  return effective
}

describe('vercel.json header configuration', () => {
  it('parses as valid JSON with a non-empty headers array', () => {
    assert.ok(Array.isArray(vercelConfig.headers))
    assert.ok(vercelConfig.headers.length > 0)
  })

  it('contains no no-store or s-maxage Cache-Control directives', () => {
    for (const rule of vercelConfig.headers) {
      for (const { key, value } of rule.headers) {
        if (key.toLowerCase() === 'cache-control') {
          assert.doesNotMatch(
            value,
            /\bno-store\b/i,
            `Rule "${rule.source}" must not contain no-store`,
          )
          assert.doesNotMatch(
            value,
            /\bs-maxage\b/i,
            `Rule "${rule.source}" must not contain s-maxage`,
          )
        }
      }
    }
  })

  it('preserves all 7 security headers on every route', () => {
    const routes = [
      '/',
      '/google3f06c7fe87d8968b.html',
      '/icon.png',
      '/CV_Andres_Morales.pdf',
      '/robots.txt',
      '/sitemap.xml',
      '/assets/index-abc123.js',
    ]

    for (const route of routes) {
      const headers = resolveHeaders(route)
      for (const [key, expectedValue] of Object.entries(EXPECTED_SECURITY_HEADERS)) {
        assert.equal(
          headers[key],
          expectedValue,
          `Expected ${key} on ${route} to remain unchanged`,
        )
      }
    }
  })

  it('applies tiered Cache-Control headers per route', () => {
    const expectedCacheControl = {
      '/': 'public, max-age=0, must-revalidate',
      '/google3f06c7fe87d8968b.html': 'public, max-age=0, must-revalidate',
      '/icon.png': 'public, max-age=86400, must-revalidate',
      '/CV_Andres_Morales.pdf': 'public, max-age=86400, must-revalidate',
      '/robots.txt': 'public, max-age=3600, must-revalidate',
      '/sitemap.xml': 'public, max-age=3600, must-revalidate',
      '/assets/index-abc123.js': 'public, max-age=31536000, immutable',
    }

    for (const [route, expected] of Object.entries(expectedCacheControl)) {
      const headers = resolveHeaders(route)
      assert.equal(
        headers['Cache-Control'],
        expected,
        `Unexpected Cache-Control for ${route}`,
      )
    }
  })
})
