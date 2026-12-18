import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { test } from 'node:test'
import { normalizePartner } from '../utils/partners.ts'

const valid = { name: 'Beispielpartner', logo: '/assets/img/partners/demo-01.svg', url: 'https://example.com/' }

test('gueltige CMS-Partner normalisieren und keine Eingabe veraendern', () => {
  const entry = { ...valid, name: '  Test  ', logo: 'assets/img/partners/demo-01.svg', url: ' https://example.com ' }
  const original = { ...entry }
  assert.deepEqual(normalizePartner(entry), { ...valid, name: 'Test' })
  assert.deepEqual(entry, original)
  assert.ok(normalizePartner({ ...valid, url: 'http://example.org' }))
  assert.ok(normalizePartner({ ...valid, logo: '/assets/img/Partner Logo.png' }))
})

test('fehlende, ungueltige oder unsichere URLs abweisen', () => {
  for (const entry of [null, undefined, [], {}, 42, { ...valid, name: '  ' }, { ...valid, logo: null }]) {
    assert.equal(normalizePartner(entry), null)
  }
  for (const url of ['', 'javascript:alert(1)', 'data:text/html,test', '//example.com', '/contact', 'https://', 'https://user:password@example.com', 'https://example.com/\nfoo', 'https://example.com\\evil']) {
    assert.equal(normalizePartner({ ...valid, url }), null, url)
  }
})

test('nur sichere lokale Bildpfade akzeptieren', () => {
  for (const logo of ['https://example.org/logo.svg', '/assets/img/../secret.png', '/assets/img/%2e%2e/secret.png', '/assets/img/a%2fb.png', '/assets/img/%252e%252e/secret.png', '/assets/img/a.png?x=1', '/assets/img/a.png#x', '/assets/img/a.html', '/assets/img/a%00.png', '/assets/img/abc%']) {
    assert.equal(normalizePartner({ ...valid, logo }), null, logo)
  }
})

test('alle Demo-Partner sind gueltig und lokale Logos vorhanden', () => {
  const home = JSON.parse(readFileSync(new URL('../content/home/content.json', import.meta.url), 'utf8'))
  assert.equal(home.partnerShowcase.partners.length, 4)
  for (const entry of home.partnerShowcase.partners) {
    const partner = normalizePartner(entry)
    assert.ok(partner)
    assert.ok(existsSync(new URL(`../public${partner.logo}`, import.meta.url)), partner.logo)
  }
})
