// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import i18n from '../../../i18n/config.js'
import AccountSecurity from '../views/components/AccountSecurity.jsx'

afterEach(async () => {
  cleanup()
  await i18n.changeLanguage('en')
})

it.each(['en', 'ar'])('validates and clears the mock password form in %s', async (language) => {
  await i18n.changeLanguage(language)
  const t = i18n.getFixedT(language, 'profile')
  render(<AccountSecurity />)
  const field = (key) => screen.getByLabelText(t(key), { selector: 'input' })
  const submit = () => fireEvent.click(screen.getByRole('button', { name: t('changePassword') }))
  const fill = (key, value) => fireEvent.change(field(key), { target: { value } })

  fill('currentPassword', 'ExistingPassword123')
  fill('newPassword', 'UpdatedPassword456')
  fill('confirmNewPassword', 'DifferentPassword789')
  submit()
  const error = await screen.findByRole('alert')
  expect(error.textContent).toBeTruthy()
  expect(field('confirmNewPassword').getAttribute('aria-invalid')).toBe('true')

  fill('confirmNewPassword', 'UpdatedPassword456')
  submit()
  expect(await screen.findByText(t('passwordChangeSimulated'))).toBeTruthy()
  expect(field('currentPassword').value).toBe('')
  expect(field('newPassword').value).toBe('')
  const toggle = within(field('newPassword').parentElement).getByRole('button')
  fireEvent.click(toggle)
  expect(field('newPassword').type).toBe('text')
  fireEvent.click(toggle)
  expect(field('newPassword').type).toBe('password')
})
