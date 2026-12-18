import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { stripTypeScriptTypes } from 'node:module'
import { test } from 'node:test'

// Die echte Slider-Logik mit kontrollierter Uhr und simulierten Vue-Refs ausführen.
function environment(slides = [{ title1: 'A' }, { title1: 'B' }, { title1: 'C' }], reduced = false) {
  const script = readFileSync(new URL('../components/Carousel.vue', import.meta.url), 'utf8').match(/<script setup[^>]*>([\s\S]*?)<\/script>/)[1]
  let mount, unmount, tick, removed = false, cleared = false
  const motion = { matches: reduced, addEventListener(_name, listener) { this.listener = listener }, removeEventListener() { removed = true } }
  const document = { hidden: false }
  const context = {
    ref: value => ({ value }), computed: fn => ({ get value() { return fn() } }),
    defineProps: () => ({ slides }), withDefaults: (value, defaults) => ({ ...defaults, ...value }),
    onMounted: fn => { mount = fn }, onUnmounted: fn => { unmount = fn },
    window: { matchMedia: () => motion }, document,
    setInterval: (fn, delay) => { assert.equal(delay, 6000); tick = fn; return 42 },
    clearInterval: id => { assert.equal(id, 42); cleared = true }
  }
  const api = runInNewContext(`${stripTypeScriptTypes(script)}\n;({ activeIndex, activeSlide, changeSlide, paused, hovering, focused, onFocusOut })`, context)
  mount()
  return { api, document, motion, tick, unmount, get cleared() { return cleared }, get removed() { return removed } }
}

test('Slider springt in beide Richtungen über das Ende der Liste; leere Liste bleibt sicher', () => {
  const env = environment()
  env.api.changeSlide(-1)
  assert.equal(env.api.activeIndex.value, 2)
  env.api.changeSlide(1)
  assert.equal(env.api.activeSlide.value.title1, 'A')
  const empty = environment([])
  empty.tick()
  assert.equal(empty.api.activeIndex.value, 0)
  assert.equal(empty.api.activeSlide.value, undefined)
})

test('Slider pausiert bei Interaktion, reduzierter Bewegung und in ausgeblendeten Tabs', () => {
  const env = environment()
  for (const flag of [env.api.paused, env.api.hovering, env.api.focused]) {
    flag.value = true
    env.tick()
    assert.equal(env.api.activeIndex.value, 0)
    flag.value = false
  }
  env.document.hidden = true
  env.tick()
  assert.equal(env.api.activeIndex.value, 0)
  env.document.hidden = false
  env.motion.matches = true
  env.motion.listener()
  env.tick()
  assert.equal(env.api.activeIndex.value, 0)
  env.motion.matches = false
  env.motion.listener()
  env.tick()
  assert.equal(env.api.activeIndex.value, 1)
  env.unmount()
  assert.ok(env.cleared && env.removed)
})
