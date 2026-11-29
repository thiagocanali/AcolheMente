import { createApp } from 'vue'
import { describe, expect, it } from 'vitest'
import SiteFooter from '../src/components/SiteFooter.vue'

function mountFooter() {
  const host = document.createElement('div')
  const start = document.createElement('section')
  start.id = 'inicio'
  start.tabIndex = -1
  host.append(start)
  document.body.append(host)

  const app = createApp(SiteFooter)
  app.mount(host.appendChild(document.createElement('div')))
  const link = host.querySelector<HTMLAnchorElement>('footer a[href="#inicio"]')!

  return {
    start,
    link,
    unmount() {
      app.unmount()
      host.remove()
    },
  }
}

describe('SiteFooter navigation', () => {
  it('provides an explicit accessible name for the return-to-start link', () => {
    const wrapper = mountFooter()
    try {
      expect(wrapper.link.getAttribute('href')).toBe('#inicio')
      expect(wrapper.link.getAttribute('aria-label')).toBe('AcolheMente, voltar ao início')
    } finally {
      wrapper.unmount()
    }
  })

  it('returns keyboard focus to the start section after a normal click', () => {
    const wrapper = mountFooter()
    try {
      wrapper.link.focus()
      wrapper.link.click()
      expect(document.activeElement).toBe(wrapper.start)
    } finally {
      wrapper.unmount()
    }
  })

  it.each(['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const)(
    'preserves native focus behavior for a %s modified click',
    (modifier) => {
      const wrapper = mountFooter()
      try {
        wrapper.link.focus()
        wrapper.link.dispatchEvent(new MouseEvent('click', { bubbles: true, [modifier]: true }))
        expect(document.activeElement).toBe(wrapper.link)
      } finally {
        wrapper.unmount()
      }
    },
  )

  it('does not take focus for a non-primary click', () => {
    const wrapper = mountFooter()
    try {
      wrapper.link.focus()
      wrapper.link.dispatchEvent(new MouseEvent('click', { bubbles: true, button: 1 }))
      expect(document.activeElement).toBe(wrapper.link)
    } finally {
      wrapper.unmount()
    }
  })
})
