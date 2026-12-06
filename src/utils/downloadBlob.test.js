// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { downloadBlob } from './downloadBlob.js'

let revokeObjectURL
let createObjectURL

beforeEach(() => {
  vi.useFakeTimers()
  createObjectURL = vi.fn(() => 'blob:mock-export')
  revokeObjectURL = vi.fn()
  vi.stubGlobal('URL', { createObjectURL, revokeObjectURL })
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

it('starts the download, removes the temporary link, and defers URL revocation', () => {
  const file = new Blob(['article body'], { type: 'text/plain' })
  let clickedLink
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () {
    clickedLink = this
    expect(this.isConnected).toBe(true)
    expect(this.download).toBe('article.txt')
    expect(this.href).toBe('blob:mock-export')
  })

  downloadBlob(file, 'article.txt')

  expect(createObjectURL).toHaveBeenCalledExactlyOnceWith(file)
  expect(clickedLink.isConnected).toBe(false)
  expect(revokeObjectURL).not.toHaveBeenCalled()
  vi.runAllTimers()
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith('blob:mock-export')
})

it('cleans up the link and object URL if activation throws', () => {
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {
    throw new Error('Download failed')
  })

  expect(() => downloadBlob(new Blob(), 'sources.csv')).toThrow('Download failed')
  expect(document.querySelector('a[download="sources.csv"]')).toBeNull()
  vi.runAllTimers()
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith('blob:mock-export')
})
