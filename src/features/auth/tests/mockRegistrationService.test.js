import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { registerMockAccount } from '../services/mockRegistrationService.js'

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

it('resolves asynchronously with a simulation result and no account data', async () => {
  const completed = vi.fn()
  const request = registerMockAccount({ email: 'noor@newsroom.example' }).then(completed)
  expect(completed).not.toHaveBeenCalled()
  await vi.runAllTimersAsync()
  await request
  expect(completed).toHaveBeenCalledWith({ simulated: true })
})

it('rejects the reserved test domain to simulate an unsuccessful submission', async () => {
  const result = expect(registerMockAccount({ email: 'noor@demo.invalid' })).rejects.toThrow(
    'Simulated registration failed',
  )
  await vi.runAllTimersAsync()
  await result
})
