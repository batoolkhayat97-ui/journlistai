// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { LoginForm } from '../views/components/LoginForm.jsx'
import { RegistrationForm } from '../views/components/RegistrationForm.jsx'
import { loginSchema } from '../models/loginSchema.js'
import { simulateLogin } from '../services/mockLoginService.js'
import { registerMockAccount } from '../services/mockRegistrationService.js'
import i18n from '../../../i18n/config.js'

vi.mock('../services/mockLoginService.js', { spy: true })

afterEach(async () => {
  cleanup()
  vi.useRealTimers()
  vi.clearAllMocks()
  await i18n.changeLanguage('en')
})

it('requires email and password and checks email format', () => {
  expect(loginSchema.safeParse({ email: '', password: '' }).error.issues.map(({ message }) => message)).toEqual([
    'Enter your email address.',
    'Enter your password.',
  ])
  expect(loginSchema.safeParse({ email: 'invalid', password: 'a' }).error.issues[0].message).toBe(
    'Enter a valid email address.',
  )
  expect(loginSchema.parse({ email: ' editor@example.org ', password: ' a ' })).toEqual({
    email: 'editor@example.org',
    password: ' a ',
  })
})

const field = (name) => document.querySelector('[name="' + name + '"]')
const fill = (name, value) => fireEvent.change(field(name), { target: { value } })
const submit = () => fireEvent.submit(field('email').form)
const finish = () => act(() => vi.advanceTimersByTimeAsync(650))

it('rejects empty input, localizes existing errors, prevents duplicate submissions and resets passwords', async () => {
  vi.useFakeTimers()
  render(<LoginForm submitRequest={simulateLogin} />)
  await act(async () => {
    submit()
  })
  expect(simulateLogin).not.toHaveBeenCalled()
  await act(() => i18n.changeLanguage('ar'))
  expect(screen.getByText('أدخل بريدك الإلكتروني.')).toBeTruthy()
  await act(() => i18n.changeLanguage('en'))
  await act(async () => {
    fill('email', ' editor@example.org ')
    fill('password', 'x')
    submit()
    submit()
  })
  expect(simulateLogin).toHaveBeenCalledExactlyOnceWith({ email: 'editor@example.org' })
  expect(field('email').form.getAttribute('aria-busy')).toBe('true')
  expect(field('email').closest('fieldset').disabled).toBe(true)
  await finish()
  expect(field('email').value).toBe('editor@example.org')
  expect(field('password').value).toBe('')
  expect(screen.getByText('Login was simulated successfully.')).toBeTruthy()
  fill('password', 'next')
  expect(screen.queryByText('Login was simulated successfully.')).toBeNull()
})

it('shows simulated failure and retains input for retry', async () => {
  vi.useFakeTimers()
  render(<LoginForm submitRequest={simulateLogin} />)
  fill('email', 'editor@example.invalid')
  fill('password', 'x')
  await act(async () => {
    submit()
  })
  await finish()
  expect(screen.getByText(/Simulated login failed/)).toBeTruthy()
  expect(field('email').form.getAttribute('aria-busy')).toBe('false')
  expect(field('password').value).toBe('x')
  fill('email', 'editor@example.org')
  expect(screen.queryByText(/Simulated login failed/)).toBeNull()
})

it('switches the shared password field between masked and visible', () => {
  render(<LoginForm submitRequest={simulateLogin} />)
  expect(field('password').type).toBe('password')
  fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
  expect(field('password').type).toBe('text')
  fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))
  expect(field('password').type).toBe('password')
})

it('validates registration, retries simulated failure and clears both passwords', async () => {
  vi.useFakeTimers()
  render(<RegistrationForm submitRequest={registerMockAccount} />)
  fill('fullName', 'نور علي')
  fill('email', 'nour@example.invalid')
  fill('password', 'Example1!')
  fill('confirmPassword', 'Example2!')
  await act(async () => {
    submit()
  })
  expect(screen.getByText('Passwords must match.')).toBeTruthy()
  expect(screen.getByText('Accept the terms to continue.')).toBeTruthy()
  await act(async () => {
    fill('password', 'Example2!')
    fireEvent.click(field('termsAgreement'))
    submit()
  })
  await finish()
  expect(screen.getByText(/Simulated registration failed/)).toBeTruthy()
  await act(async () => {
    fill('email', 'nour@example.org')
    submit()
  })
  await finish()
  expect(screen.getByText(/Registration simulation complete/)).toBeTruthy()
  expect(field('password').value).toBe('')
  expect(field('confirmPassword').value).toBe('')
  expect(field('fullName').value).toBe('نور علي')
})

it.each([LoginForm, RegistrationForm])(
  'accepts a replacement submitter without forwarding credentials',
  async (Form) => {
    const request = vi.fn(async () => ({ ignoredByForm: true }))
    render(<Form submitRequest={request} />)
    fill('email', 'editor@example.org')
    fill('password', 'Example42!')
    if (Form === RegistrationForm) {
      fill('fullName', 'Nour Ali')
      fill('confirmPassword', 'Example42!')
      fireEvent.click(field('termsAgreement'))
    }
    await act(async () => submit())
    expect(request).toHaveBeenCalledExactlyOnceWith({ email: 'editor@example.org' })
    expect(field('password').value).toBe('')
    expect(field('email').value).toBe('editor@example.org')
  },
)
