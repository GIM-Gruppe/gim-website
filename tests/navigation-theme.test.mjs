import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { stripTypeScriptTypes } from 'node:module'
import { test } from 'node:test'

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const script = path => read(path).match(/<script setup(?:[^>]*)>([\s\S]*?)<\/script>/)[1]

test('Navigation schliesst Hauptmenue und Untermenue, auch bei Routenwechsel', () => {
  const route = { fullPath: '/' }
  let watcher
  let focused = false
  const sandbox = {
    ref: value => ({ value }),
    useRoute: () => route,
    watch: (source, callback) => { watcher = callback; assert.equal(source(), '/') }
  }
  const code = script('components/Layout/Header.vue').replace(/^import .*\n/gm, '')
  const api = runInNewContext(`${code}\n;({ open, submenuOpen, menuButton, closeMenu, toggleMenu, handleEscape })`, sandbox)
  api.menuButton.value = { focus() { focused = true } }
  api.toggleMenu()
  assert.equal(api.open.value, true)
  api.submenuOpen.value = 2
  api.closeMenu()
  assert.equal(api.open.value, false)
  assert.equal(api.submenuOpen.value, null)
  api.toggleMenu()
  api.submenuOpen.value = 2
  route.fullPath = '/contact'
  watcher()
  assert.equal(api.open.value, false)
  assert.equal(api.submenuOpen.value, null)
  api.toggleMenu()
  api.handleEscape()
  assert.equal(focused, true)
  assert.equal(api.open.value, false)
  assert.equal(api.submenuOpen.value, null)
  for (const link of read('components/Layout/Header.vue').matchAll(/<NuxtLink\b[^>]*>/g)) {
    assert.match(link[0], /@click="closeMenu"/)
  }
})

function themeEnvironment({ initialValue, systemDark = false, denied = false, legacy = false, noMatchMedia = false } = {}) {
  const values = new Map(initialValue === undefined ? [] : [['gim-color-theme', initialValue]])
  const classes = new Set()
  const listeners = new Set()
  const media = { matches: systemDark }
  const addListener = fn => listeners.add(fn)
  const removeListener = fn => listeners.delete(fn)
  if (legacy) {
    Object.assign(media, { addListener, removeListener })
  } else {
    media.addEventListener = (name, fn) => { assert.equal(name, 'change'); addListener(fn) }
    media.removeEventListener = (name, fn) => { assert.equal(name, 'change'); removeListener(fn) }
  }
  const window = noMatchMedia ? {} : { matchMedia: query => {
    assert.equal(query, '(prefers-color-scheme: dark)')
    return media
  } }
  const document = { documentElement: { classList: {
    contains: key => classes.has(key),
    toggle: (key, enabled) => enabled ? classes.add(key) : classes.delete(key)
  } } }
  const localStorage = {
    getItem: key => { if (denied) throw Error('Storage denied'); return values.get(key) ?? null },
    setItem: (key, value) => { if (denied) throw Error('Storage denied'); values.set(key, value) }
  }
  const bootstrap = read('nuxt.config.ts').match(/innerHTML: `([^`]+)`/)[1]
  let mount
  let unmount
  const sandbox = { document, localStorage, window, ref: value => ({ value }),
    onMounted: fn => { mount = fn }, onUnmounted: fn => { unmount = fn } }
  runInNewContext(bootstrap, sandbox)
  const initialDark = classes.has('dark')
  const code = stripTypeScriptTypes(script('components/Ui/ThemeToggle.vue'))
  const api = runInNewContext(`${code}\n;({ isDark, toggleTheme })`, sandbox)
  mount()
  return { values, classes, api, initialDark, listeners, unmount,
    setSystem(dark) {
      media.matches = dark
      for (const listener of listeners) listener({ matches: dark })
    }
  }
}

function assertTheme(env, dark) {
  assert.equal(env.api.isDark.value, dark)
  assert.equal(env.classes.has('dark'), dark)
}

test('ohne manuelle Auswahl gilt die Systempraeferenz bereits vor dem Mount', () => {
  for (const systemDark of [false, true]) {
    const env = themeEnvironment({ systemDark })
    assert.equal(env.initialDark, systemDark)
    assertTheme(env, systemDark)
    assert.equal(env.values.has('gim-color-theme'), false)
  }
})

test('gespeicherte manuelle Auswahl hat Vorrang und bleibt nach Neuladen erhalten', () => {
  for (const initialValue of ['dark', 'light']) {
    const dark = initialValue === 'dark'
    const env = themeEnvironment({ initialValue, systemDark: !dark })
    assert.equal(env.initialDark, dark)
    assertTheme(env, dark)
    env.setSystem(dark)
    env.setSystem(!dark)
    assertTheme(env, dark)
    env.api.toggleTheme()
    assertTheme(env, !dark)
    assert.equal(env.values.get('gim-color-theme'), dark ? 'light' : 'dark')
    const reload = themeEnvironment({ initialValue: env.values.get('gim-color-theme'), systemDark: dark })
    assert.equal(reload.initialDark, !dark)
    assertTheme(reload, !dark)
  }
})

test('automatischer Modus reagiert auf Systemwechsel ohne eine Auswahl zu speichern', () => {
  const env = themeEnvironment()
  env.setSystem(true)
  assertTheme(env, true)
  env.setSystem(false)
  assertTheme(env, false)
  assert.equal(env.values.has('gim-color-theme'), false)
})

test('manuelles Umschalten beendet automatische Systemwechsel', () => {
  const env = themeEnvironment({ systemDark: true })
  env.api.toggleTheme()
  assertTheme(env, false)
  assert.equal(env.values.get('gim-color-theme'), 'light')
  env.setSystem(false)
  env.setSystem(true)
  assertTheme(env, false)
  env.api.toggleTheme()
  assertTheme(env, true)
  assert.equal(env.values.get('gim-color-theme'), 'dark')
  env.setSystem(false)
  assertTheme(env, true)
})

test('blockierter localStorage verhindert weder Systemerkennung noch manuelle Auswahl', () => {
  const env = themeEnvironment({ denied: true, systemDark: true })
  assert.equal(env.initialDark, true)
  assertTheme(env, true)
  env.setSystem(false)
  assertTheme(env, false)
  env.setSystem(true)
  env.api.toggleTheme()
  assertTheme(env, false)
  env.setSystem(false)
  env.setSystem(true)
  assertTheme(env, false)
  env.api.toggleTheme()
  assertTheme(env, true)
  env.setSystem(false)
  assertTheme(env, true)
})

test('ungueltige gespeicherte Werte werden als automatische Systemauswahl behandelt', () => {
  for (const initialValue of ['', 'auto', 'invalid']) {
    const env = themeEnvironment({ initialValue, systemDark: true })
    assert.equal(env.initialDark, true)
    assertTheme(env, true)
    env.setSystem(false)
    assertTheme(env, false)
    assert.equal(env.values.get('gim-color-theme'), initialValue)
  }
})

test('System-Listener werden beim Unmount auch in aelteren Browsern entfernt', () => {
  for (const legacy of [false, true]) {
    const env = themeEnvironment({ legacy })
    assert.equal(env.listeners.size, 1)
    env.setSystem(true)
    assertTheme(env, true)
    env.unmount()
    assert.equal(env.listeners.size, 0)
    env.setSystem(false)
    assertTheme(env, true)
  }
})

test('ohne matchMedia ist Hellmodus der Fallback und manuelles Umschalten moeglich', () => {
  const env = themeEnvironment({ noMatchMedia: true, systemDark: true })
  assert.equal(env.initialDark, false)
  assertTheme(env, false)
  assert.equal(env.listeners.size, 0)
  env.api.toggleTheme()
  assertTheme(env, true)
  env.unmount()
  const reload = themeEnvironment({ noMatchMedia: true, initialValue: 'dark' })
  assert.equal(reload.initialDark, true)
  assertTheme(reload, true)
})
