import type { AdhanMessage, Step } from '../lib/adhan'

/**
 * The adhan overlay. Never runs by itself: the background injects it at prayer time into the
 * active tab, then sends the lines to show. A closed shadow root keeps page CSS out and ours in.
 */
export default defineContentScript({
  registration: 'runtime',
  matches: [],
  main() {
    const onMessage = (msg: unknown) => {
      if ((msg as AdhanMessage | undefined)?.type !== 'awqat-adhan') return
      browser.runtime.onMessage.removeListener(onMessage)
      show(msg as AdhanMessage)
    }
    browser.runtime.onMessage.addListener(onMessage)
  },
})

const FADE_MS = 800
const ARABIC = '"Noto Naskh Arabic", "Amiri", "Geeza Pro", "Segoe UI", serif'

const CSS = `
.layer {
  position: absolute; inset: 0; box-sizing: border-box; padding: 72px 32px 48px;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: rgba(6, 12, 10, 0.9); color: #fff; cursor: pointer;
  backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  font: 400 18px/1.5 system-ui, -apple-system, "Segoe UI", sans-serif;
  animation: fade 0.6s ease-out both;
}
.layer.out { animation: fade ${FADE_MS}ms ease-in reverse both; }
.glow {
  position: absolute; inset: 0; pointer-events: none;
  box-shadow: inset 0 0 120px 36px rgba(15, 110, 86, 0.9), inset 0 0 0 2px rgba(15, 110, 86, 0.9);
  animation: breathe 4s ease-in-out infinite alternate;
}
.title { position: absolute; top: 28px; margin: 0; font-size: 15px; color: #9fe1cb; }
.close {
  position: absolute; top: 16px; inset-inline-end: 16px; width: 44px; height: 44px;
  display: grid; place-items: center; padding: 0; cursor: pointer; color: #fff;
  background: rgba(255, 255, 255, 0.08); border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 12px;
}
.close:focus-visible { outline: 2px solid #5dcaa5; outline-offset: 2px; }
.line { display: grid; width: min(900px, 100%); text-align: center; }
.step {
  grid-area: 1 / 1; display: flex; flex-direction: column; align-items: center; gap: 12px;
  animation: rise 0.7s ease-out both;
}
.step.leave { animation: fade 0.4s ease-in reverse both; }
.ar { margin: 0; font-family: ${ARABIC}; font-size: clamp(34px, 6vw, 68px); line-height: 1.9; }
.ar.long { font-size: clamp(24px, 3.2vw, 38px); }
.translit { margin: 0; font-style: italic; font-size: 19px; color: rgba(255, 255, 255, 0.82); }
.meaning { margin: 0; max-width: 720px; font-size: 18px; color: rgba(255, 255, 255, 0.72); }
.ref { margin: 4px 0 0; font-size: 14px; color: #5dcaa5; }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes rise { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes breathe { from { opacity: 0.55; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .step { animation-name: fade; }
  .glow { animation: none; opacity: 0.8; }
}
`

const X =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'

function el(tag: string, cls: string, text?: string, attrs: Record<string, string> = {}) {
  const e = document.createElement(tag)
  e.className = cls
  if (text) e.textContent = text
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v)
  return e
}

function show(m: AdhanMessage) {
  if (document.querySelector('awqat-adhan')) return // one overlay at a time
  const host = document.createElement('awqat-adhan')
  host.setAttribute(
    'style',
    'all: initial !important; position: fixed !important; inset: 0 !important; z-index: 2147483647 !important;',
  )
  const root = host.attachShadow({ mode: 'closed' })
  const style = document.createElement('style')
  style.textContent = CSS
  const layer = el('div', 'layer', undefined, {
    dir: m.lang === 'ar' ? 'rtl' : 'ltr',
    lang: m.lang,
  })
  const close = el('button', 'close', undefined, { type: 'button', 'aria-label': m.close })
  close.innerHTML = X
  const line = el('div', 'line', undefined, { 'aria-live': 'polite' })
  layer.append(el('div', 'glow'), el('p', 'title', m.title), close, line)
  root.append(style, layer)

  let timer: ReturnType<typeof setTimeout>
  const end = () => {
    clearTimeout(timer)
    window.removeEventListener('keydown', onKey, true)
    host.remove()
  }
  const onKey = (e: KeyboardEvent) => e.key === 'Escape' && end()
  layer.addEventListener('click', end) // the close button is inside the layer
  window.addEventListener('keydown', onKey, true)

  const render = (s: Step) => {
    for (const old of line.children) {
      old.classList.add('leave')
      setTimeout(() => old.remove(), 400)
    }
    const step = el('div', 'step')
    step.append(el('p', s.ar.length > 60 ? 'ar long' : 'ar', s.ar, { dir: 'rtl', lang: 'ar' }))
    if (s.translit) step.append(el('p', 'translit', s.translit, { lang: 'ar-Latn' }))
    if (s.meaning) step.append(el('p', 'meaning', s.meaning, { lang: m.lang }))
    if (s.ref) step.append(el('p', 'ref', s.ref))
    line.append(step)
  }
  let i = 0
  const next = () => {
    const s = m.steps[i++]
    if (!s) {
      layer.classList.add('out')
      timer = setTimeout(end, FADE_MS)
      return
    }
    render(s)
    timer = setTimeout(next, s.ms)
  }
  document.documentElement.append(host)
  next()
}
