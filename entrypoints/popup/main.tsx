import { Component, type ReactNode, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { browser } from 'wxt/browser'
import { messages, resolveLang } from '../../lib/i18n'
import App from './App'
import './style.css'

/** A render error shows a way out instead of an empty popup. */
class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  override componentDidCatch(error: unknown) {
    console.error(error)
  }
  override render() {
    if (!this.state.failed) return this.props.children
    const p = messages[resolveLang('auto', browser.i18n.getUILanguage())].popup
    return (
      <main className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <p className="text-sm text-muted">{p.crashed}</p>
        <button
          type="button"
          onClick={() => location.reload()}
          className="h-11 rounded-[10px] border border-accent px-5 text-sm font-medium text-accent"
        >
          {p.reload}
        </button>
      </main>
    )
  }
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root')

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
