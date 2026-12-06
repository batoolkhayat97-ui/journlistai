import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { requestDemoSuggestion } from '../services/mockWriterService.js'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

it.each([
  [undefined, 'Enter a prompt'],
  [{ mode: 'transcript' }, 'Enter a transcript'],
  [{ mode: 'rewrite', prompt: 'Edit' }, 'Select text'],
  [{ mode: 'headline', prompt: 'Edit' }, 'Enter a headline'],
])('rejects invalid demo requests through the promise', async (request, reason) => {
  const response = requestDemoSuggestion(request)
  vi.runAllTimers()
  await expect(response).rejects.toThrow(reason)
})

it.each([true, false])('cancels queued and already aborted requests (%s)', async (abortFirst) => {
  const owner = new AbortController()
  if (abortFirst) owner.abort()
  const response = requestDemoSuggestion({ prompt: 'Demo' }, owner)
  owner.abort()
  await expect(response).rejects.toBe(owner.signal.reason)
  expect(vi.getTimerCount()).toBe(0)
})
