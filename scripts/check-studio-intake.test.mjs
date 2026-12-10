import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { compileScript, parse } from '@vue/compiler-sfc'
import { build } from 'esbuild'
import { createRenderer, nextTick } from 'vue'

const require = createRequire(import.meta.url)
const componentUrl = new URL('../docs/.vitepress/theme/components/IntakeScorecard.vue', import.meta.url)
const { descriptor, errors } = parse(await readFile(componentUrl, 'utf8'))
assert.deepEqual(errors, [])
const compiled = compileScript(descriptor, {
  id: 'studio-intake-test',
  inlineTemplate: true,
  templateOptions: { compilerOptions: { hoistStatic: false } },
})
const bundle = await build({
  stdin: { contents: compiled.content, loader: 'ts', resolveDir: fileURLToPath(new URL('../', import.meta.url)) },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  plugins: [{
    name: 'studio-intake-test-runtime',
    setup(builder) {
      builder.onResolve({ filter: /^vue$/ }, () => ({
        path: pathToFileURL(require.resolve('vue/dist/vue.runtime.esm-bundler.js')).href,
        external: true,
      }))
      builder.onResolve({ filter: /^vitepress$/ }, args => ({ path: args.path, namespace: 'stub' }))
      builder.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({
        contents: 'export const withBase = path => path;',
      }))
    },
  }],
})
const { default: IntakeScorecard } = await import(`data:text/javascript;base64,${Buffer.from(bundle.outputFiles[0].text).toString('base64')}`)

function mountScorecard() {
  const originals = ['document', 'Document', 'ShadowRoot', 'navigator', 'setTimeout']
    .map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)])
  const copied = []
  class TestDocument { activeElement = null }
  for (const [key, value] of [
    ['Document', TestDocument], ['ShadowRoot', class {}], ['document', new TestDocument()],
    ['navigator', { clipboard: { async writeText(text) { copied.push(text) } } }],
    ['setTimeout', () => 0],
  ]) {
    Object.defineProperty(globalThis, key, { configurable: true, value })
  }
  function descendants(node) {
    return node.children.flatMap(child => [child, ...descendants(child)])
  }
  function node(type, text = '') {
    return {
      type, tagName: type.toUpperCase(), text, props: {}, children: [], parent: null,
      addEventListener() {},
      getRootNode() { return globalThis.document },
      get options() { return this.children.filter(child => child.type === 'option') },
    }
  }
  const renderer = createRenderer({
    createElement: type => node(type),
    createText: text => node('text', text),
    createComment: text => node('comment', text),
    setText(el, text) { el.text = text },
    setElementText(el, text) { el.text = text },
    patchProp(el, key, _previous, value) {
      el.props[key] = value
      if (key === 'value') { el.value = value; el._value = value }
    },
    insert(el, parent, anchor = null) {
      if (el.parent) el.parent.children.splice(el.parent.children.indexOf(el), 1)
      const index = anchor ? parent.children.indexOf(anchor) : parent.children.length
      parent.children.splice(index, 0, el)
      el.parent = parent
    },
    remove(el) {
      el.parent.children.splice(el.parent.children.indexOf(el), 1)
      el.parent = null
    },
    parentNode: el => el.parent,
    nextSibling: el => el.parent?.children[el.parent.children.indexOf(el) + 1] ?? null,
  })
  const root = node('root')
  const app = renderer.createApp(IntakeScorecard)
  app.mount(root)
  const all = () => descendants(root)
  const text = el => [el.text, ...descendants(el).map(child => child.text)].join(' ')
  function checkbox(label) {
    const wrapper = all().find(el => el.type === 'label' && text(el).includes(label))
    assert.ok(wrapper, `missing toggle: ${label}`)
    return wrapper.children.find(child => child.type === 'input')
  }
  function select(label) {
    const wrapper = all().find(el => el.type === 'label' && text(el).includes(label))
    assert.ok(wrapper, `missing select: ${label}`)
    return wrapper.children.find(child => child.type === 'select')
  }
  return {
    copied, all,
    text: () => text(root),
    async toggle(label, value) {
      checkbox(label).props['onUpdate:modelValue'](value)
      await nextTick()
    },
    async pick(label, value) {
      select(label).props['onUpdate:modelValue'](value)
      await nextTick()
    },
    async copy() {
      const btn = all().find(el => el.props.class === 'isc-copy-btn')
      assert.ok(btn, 'missing copy button')
      await btn.props.onClick()
      await nextTick()
    },
    close() {
      app.unmount()
      for (const [key, descriptor] of originals) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor)
        else delete globalThis[key]
      }
    },
  }
}

test('default Gate 0 passes as BUILD and preserves 13/17 full-stack scope export', async () => {
  const card = mountScorecard()
  try {
    assert.match(card.text(), /Gate 0: BUILD/)
    assert.match(card.text(), /Exposure Score:\s*13 \/ 17/)
    assert.match(card.text(), /Full-Stack Cutover Scope/)
    await card.copy()
    const md = card.copied.at(-1)
    assert.match(md, /\*\*Gate 0 Route:\*\* BUILD/)
    assert.match(md, /\*\*Exposure Score:\*\* 13 \/ 17/)
    assert.match(md, /Playbook 04/)
  } finally { card.close() }
})

test('Gate 0 routes deterministically to REDIRECT, BACKLOG, and DELAY with actionable blockers', async () => {
  const card = mountScorecard()
  try {
    // Missing readiness prerequisites -> DELAY with all three blockers listed
    await card.toggle('B1. Source APIs', false)
    await card.toggle('B2. Single Business DRI', false)
    await card.toggle('B3. Security & Compliance', false)
    assert.match(card.text(), /Gate 0: DELAY/)
    assert.match(card.text(), /Gated by Gate 0: DELAY/)
    await card.copy()
    const delayMd = card.copied.at(-1)
    assert.match(delayMd, /\*\*Gate 0 Route:\*\* DELAY/)
    assert.match(delayMd, /prod-mirror test environment/)
    assert.match(delayMd, /weekly SME review hours/)
    assert.match(delayMd, /Initiate security, privacy, and compliance review/)
    assert.match(delayMd, /Target Delivery Motion \(Post-Unblock\)/)

    // Missing commercial/SOP fit takes precedence over DELAY -> BACKLOG
    await card.toggle('A2. Written SOP', false)
    await card.toggle('A3. Commercial ROI', false)
    assert.match(card.text(), /Gate 0: BACKLOG/)
    await card.copy()
    const backlogMd = card.copied.at(-1)
    assert.match(backlogMd, /\*\*Gate 0 Route:\*\* BACKLOG/)
    assert.match(backlogMd, /written SOP\/policy/)
    assert.match(backlogMd, /maker-checker/)
    assert.ok(!/Recommended Delivery Motion/.test(backlogMd))

    // Deterministic / single-call task takes top precedence -> REDIRECT
    await card.toggle('A1. Multi-Step Reasoning', false)
    assert.match(card.text(), /Gate 0: REDIRECT/)
    await card.copy()
    const redirectMd = card.copied.at(-1)
    assert.match(redirectMd, /\*\*Gate 0 Route:\*\* REDIRECT/)
    assert.match(redirectMd, /plain code, classic ML, an OR solver, or a single Foundry API call/)
    assert.ok(!/Activated Hub Tracks/.test(redirectMd))

    // Restoring all Gate 0 toggles returns cleanly to BUILD
    for (const label of [
      'A1. Multi-Step Reasoning',
      'A2. Written SOP',
      'A3. Commercial ROI',
      'B1. Source APIs',
      'B2. Single Business DRI',
      'B3. Security & Compliance',
    ]) {
      await card.toggle(label, true)
    }
    assert.match(card.text(), /Gate 0: BUILD/)
    assert.ok(!/Gated by Gate 0/.test(card.text()))
  } finally { card.close() }
})

test('exposure score tiers respond accurately across low, med, and high workload profiles', async () => {
  const card = mountScorecard()
  try {
    for (const label of [
      '1. Migrating to GPT-5.6',
      '2. Stateless Web',
      '3. Prefix',
      '4. Multi-Backend APIM',
      '6. Multi-Step Tool',
      '7. AI Data Plane',
    ]) {
      await card.toggle(label, false)
    }
    await card.pick('9. Target Production SKU Topology', 'payg')
    assert.match(card.text(), /Exposure Score:\s*0 \/ 17/)
    assert.match(card.text(), /Accelerated Design Review/)

    await card.toggle('1. Migrating to GPT-5.6', true)
    await card.toggle('2. Stateless Web', true)
    await card.toggle('4. Multi-Backend APIM', true)
    assert.match(card.text(), /Exposure Score:\s*5 \/ 17/)
    assert.match(card.text(), /Targeted Architecture Sprint/)

    await card.toggle('5. Multi-Region BCP', true)
    await card.toggle('8. Client Ethical Walls', true)
    assert.match(card.text(), /Exposure Score:\s*9 \/ 17/)
    assert.match(card.text(), /Full-Stack Cutover Scope/)
  } finally { card.close() }
})
