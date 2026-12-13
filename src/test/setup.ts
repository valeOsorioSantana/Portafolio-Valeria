import '@testing-library/jest-dom/vitest'
import '@/i18n'

class IO {
  observe() {}
  unobserve() {}
  disconnect() {}
}
// @ts-expect-error jsdom no implementa IntersectionObserver
globalThis.IntersectionObserver = IO
window.HTMLElement.prototype.scrollTo = () => {}
window.scrollTo = () => {}
