import { test as base, expect } from '@playwright/test'

export { expect }
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.context().route(url => /^https?:/.test(url.protocol) && url.origin !== baseURL, route => {
      if (route.request().resourceType() === 'image') {
        return route.fulfill({contentType:'image/png', body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64')})
      }
      errors.push('Unexpected external request: ' + route.request().url())
      return route.abort()
    })
    await use(page)
    expect(errors).toEqual([])
  }
})
