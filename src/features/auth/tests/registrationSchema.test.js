import { describe, expect, it } from 'vitest'
import { registrationSchema } from '../models/registrationSchema.js'

const samplePassword = 'Fixture9!'
const validRegistration = {
  fullName: 'Noor Haddad',
  email: 'noor@newsroom.example',
  password: samplePassword,
  confirmPassword: samplePassword,
  termsAgreement: true,
}

function issuesFor(overrides) {
  return registrationSchema.safeParse({ ...validRegistration, ...overrides }).error?.issues
}

describe('FR2 registration validation', () => {
  it('accepts valid data and trims text fields without changing passwords', () => {
    const password = ` ${samplePassword} `
    expect(
      registrationSchema.parse({
        ...validRegistration,
        fullName: ' Noor Haddad ',
        email: ' noor@newsroom.example ',
        password,
        confirmPassword: password,
      }),
    ).toEqual({ ...validRegistration, password, confirmPassword: password })
  })

  it.each(['نور حداد', 'Zoë O’Connell', '王小明', 'Jean-Luc Picard'])('accepts the name %s', (fullName) => {
    expect(issuesFor({ fullName })).toBeUndefined()
  })

  it.each(['', 'A', 'a'.repeat(81), 'Noor 7', 'Noor @ Haddad'])('rejects invalid names', (fullName) => {
    expect(issuesFor({ fullName })[0].path).toEqual(['fullName'])
  })

  it.each(['', 'noor@', 'noor.example', 'noor @newsroom.example'])('rejects invalid email addresses', (email) => {
    expect(issuesFor({ email })[0].path).toEqual(['email'])
  })

  it.each([
    ['Ab1!', 'Use at least 8 characters.'],
    ['1234567!', 'Include at least one letter.'],
    ['Letters!', 'Include at least one digit.'],
    ['Letters1 ', 'Include at least one special character.'],
  ])('enforces each password rule', (password, message) => {
    expect(issuesFor({ password, confirmPassword: password })).toContainEqual(
      expect.objectContaining({ path: ['password'], message }),
    )
  })

  it('requires confirmation and compares passwords exactly', () => {
    expect(issuesFor({ confirmPassword: '' })[0].message).toBe('Confirm your password.')
    expect(issuesFor({ confirmPassword: `${samplePassword} ` })[0]).toMatchObject({
      path: ['confirmPassword'],
      message: 'Passwords must match.',
    })
  })

  it.each([false, undefined])('requires explicit acceptance of terms', (termsAgreement) => {
    expect(issuesFor({ termsAgreement })[0].path).toEqual(['termsAgreement'])
  })
})
