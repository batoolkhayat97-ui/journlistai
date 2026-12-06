import { bioLimit } from '../../../utils/identityValidation.js'
import { describe, expect, it } from 'vitest'
import { mockProfile } from '../models/mockProfile.js'
import {
  passwordChangeSchema,
  personalProfileSchema,
  professionalProfileSchema,
  profilePhotoSchema,
} from '../models/profileSchemas.js'

describe('personal profile validation', () => {
  it('accepts and trims Unicode names and accepts a bio at the limit', () => {
    const bio = 'a'.repeat(bioLimit)
    const result = personalProfileSchema.parse({ ...mockProfile.personal, fullName: '  نور الهدى  ', bio })
    expect(result).toMatchObject({ fullName: 'نور الهدى', bio })
  })

  it.each([
    ['fullName', '123'],
    ['username', 'bad name'],
    ['email', 'invalid-email'],
    ['bio', 'a'.repeat(bioLimit + 1)],
  ])('rejects invalid %s', (field, value) => {
    const result = personalProfileSchema.safeParse({ ...mockProfile.personal, [field]: value })
    expect(result.success).toBe(false)
    expect(result.error.issues[0].path).toEqual([field])
  })
})

describe('professional profile validation', () => {
  it('accepts Unicode titles and organizations with numbers and punctuation', () => {
    const result = professionalProfileSchema.parse({
      title: '  محرّر 24/7  ',
      organization: '東京メディア・第2部 (EU)',
      website: '',
    })
    expect(result).toEqual({ title: 'محرّر 24/7', organization: '東京メディア・第2部 (EU)', website: '' })
  })

  it.each(['++/?', '12345', '١٢٣-٤٥', '★!'])('rejects %s in both professional fields', (value) => {
    const result = professionalProfileSchema.safeParse({ title: value, organization: value })
    expect(result.success).toBe(false)
    expect(result.error.issues.map(({ path }) => path[0])).toEqual(['title', 'organization'])
  })

  it.each(['https://example.com/portfolio', 'http://example.com'])('accepts %s as a website', (website) => {
    expect(professionalProfileSchema.safeParse({ ...mockProfile.professional, website }).success).toBe(true)
  })

  it.each(['ftp://example.com', 'https:///example.com', 'https://example.com/space here'])(
    'rejects invalid website %s',
    (website) => {
      expect(professionalProfileSchema.safeParse({ ...mockProfile.professional, website }).success).toBe(false)
    },
  )
})

describe('profile photo validation', () => {
  it.each(['image/jpeg', 'image/png', 'image/webp'])('accepts %s', (type) => {
    expect(profilePhotoSchema.safeParse(new File(['sample'], 'photo', { type })).success).toBe(true)
  })

  it('rejects unsupported types and enforces the inclusive 5 MB limit', () => {
    const limit = 5 * 1024 * 1024
    const png = (length) => new File([new Uint8Array(length)], 'photo.png', { type: 'image/png' })

    expect(profilePhotoSchema.safeParse(new File(['sample'], 'photo.gif', { type: 'image/gif' })).success).toBe(
      false,
    )
    expect(profilePhotoSchema.safeParse(png(limit)).success).toBe(true)
    expect(profilePhotoSchema.safeParse(png(limit + 1)).success).toBe(false)
  })
})

describe('password form validation', () => {
  const valid = { current: 'a'.repeat(8), next: 'b'.repeat(8), confirmation: 'b'.repeat(8) }

  it('keeps accepting an eight-character password without registration complexity rules', () => {
    expect(passwordChangeSchema.safeParse(valid).success).toBe(true)
  })

  it('preserves whitespace in the new password and confirmation', () => {
    const next = ` ${'b'.repeat(6)} `
    expect(passwordChangeSchema.parse({ ...valid, next, confirmation: next })).toMatchObject({
      next,
      confirmation: next,
    })
  })

  it.each([
    ['current', ''],
    ['next', 'b'.repeat(7)],
    ['confirmation', 'c'.repeat(8)],
  ])('rejects an invalid %s value', (field, value) => {
    expect(passwordChangeSchema.safeParse({ ...valid, [field]: value }).success).toBe(false)
  })
})
