import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createRevealObserver } from '../utils/reveal.ts'

// Browserfunktionen isoliert nachbilden, damit diese Tests auch ohne Nuxt laufen.
function environment({ reduced = false, supported = true } = {}) {
  const instances = []
  const motion = { matches: reduced }
  class Observer {
    constructor(callback, options) {
      this.callback = callback
      this.options = options
      this.elements = new Set()
      this.disconnected = false
      instances.push(this)
    }
    observe(element) { this.elements.add(element) }
    unobserve(element) { this.elements.delete(element) }
    disconnect() { this.elements.clear(); this.disconnected = true }
    outside(...elements) {
      this.callback(elements.map(target => ({
        target, isIntersecting: false, boundingClientRect: { top: target.top }
      })))
    }
    enter(...elements) { this.callback(elements.map(target => ({ target, isIntersecting: true }))) }
  }
  const browser = {
    innerHeight: 800,
    matchMedia: () => motion,
    getComputedStyle: element => ({ paddingTop: `${element.padding}px` }),
    IntersectionObserver: supported ? Observer : undefined
  }
  return { reveal: createRevealObserver(browser), instances, motion }
}

function element(top = 1200, padding = 0) {
  const classes = new Set()
  const classList = {
    add(name) { classes.add(name) },
    remove(name) { classes.delete(name) },
    replace(before, after) { if (classes.delete(before)) classes.add(after) }
  }
  return { classes, classList, top, padding }
}

test('sichtbare Inhalte bleiben unverändert, tiefer liegende Abschnitte blenden einmal ein', () => {
  const env = environment()
  const visible = element(250), below = element()
  env.reveal.observe(visible)
  env.reveal.observe(below)
  const [observer] = env.instances
  observer.enter(visible)
  assert.equal(visible.classes.size, 0)
  assert.equal(observer.elements.has(visible), false)
  assert.equal(below.classes.size, 0)
  observer.outside(below)
  assert.deepEqual([...below.classes], ['reveal-pending'])
  observer.enter(below)
  assert.deepEqual([...below.classes], ['reveal-active'])
  assert.equal(observer.elements.size, 0)
  assert.equal(observer.disconnected, true)
  observer.outside(below)
  assert.deepEqual([...below.classes], ['reveal-active'])
})

test('nach Seitenwechsel zählt die neue Position und der Abstand vor dem Inhalt', () => {
  const env = environment()
  const section = element(-200, 80), visible = element(750)
  env.reveal.observe(section)
  env.reveal.observe(visible)
  const [observer] = env.instances
  assert.match(observer.options.rootMargin, /^0px 0px -\d+px 0px$/)
  // Nach dem Zurückscrollen sind erst 50 px des 80 px hohen Abstands sichtbar.
  section.top = 750
  observer.outside(section, visible)
  assert.equal(visible.classes.size, 0)
  assert.deepEqual([...section.classes], ['reveal-pending'])
  observer.enter(section)
  assert.deepEqual([...section.classes], ['reveal-active'])
})

test('bei reduzierter Bewegung oder fehlendem Observer bleiben alle Inhalte sichtbar', () => {
  for (const options of [{ reduced: true }, { supported: false }]) {
    const env = environment(options), item = element()
    env.reveal.observe(item)
    assert.equal(env.instances.length, 0)
    assert.equal(item.classes.size, 0)
  }
})

test('ein Systemwechsel zu reduzierter Bewegung vor dem Einblenden wird berücksichtigt', () => {
  const env = environment(), item = element()
  env.reveal.observe(item)
  env.instances[0].outside(item)
  assert.ok(item.classes.has('reveal-pending'))
  env.motion.matches = true
  env.instances[0].enter(item)
  assert.equal(item.classes.size, 0)
  assert.equal(env.instances[0].disconnected, true)
})

test('ein gemeinsamer Observer verarbeitet viele Elemente und räumt bei Routenwechsel auf', () => {
  const env = environment(), items = Array.from({ length: 1000 }, () => element())
  for (const item of items) env.reveal.observe(item)
  assert.equal(env.instances.length, 1)
  assert.equal(env.instances[0].elements.size, 1000)
  env.instances[0].outside(...items)
  for (const item of items.slice(0, 500)) env.reveal.stop(item)
  env.instances[0].enter(...items)
  assert.ok(items.slice(0, 500).every(item => !item.classes.size))
  assert.ok(items.slice(500).every(item => item.classes.has('reveal-active')))
  assert.equal(env.instances[0].elements.size, 0)
  assert.equal(env.instances[0].disconnected, true)
  const next = element()
  env.reveal.observe(next)
  assert.equal(env.instances.length, 2)
  env.reveal.stop(next)
  assert.equal(env.instances[1].disconnected, true)
})
