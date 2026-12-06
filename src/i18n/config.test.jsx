// @vitest-environment jsdom
import { articleCategories } from '../features/articles/models/articleCategories.js'
import { categories as newsCategories } from '../features/news/models/filterNews.js'
import { categoryLabels, policyLabels, sortLabels } from '../features/sources/models/sourceOptions.js'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import LanguageSwitcher from '../components/ui/LanguageSwitcher.jsx'
import i18n, { preferenceKey, readPreference } from './config.js'

beforeEach(() => {
  const values = new Map()
  vi.spyOn(window, 'localStorage', 'get').mockReturnValue({
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  })
})

afterEach(async () => {
  cleanup()
  await i18n.changeLanguage('en')
  vi.restoreAllMocks()
})

function catalogKeys(object, prefix = '') {
  return Object.entries(object)
    .flatMap(([key, value]) => {
      const path = prefix + key
      return typeof value === 'string' ? [path] : catalogKeys(value, path + '.')
    })
    .sort()
}

it('ships the same translation keys in both languages', () => {
  const { en, ar } = i18n.options.resources
  expect(Object.keys(ar).sort()).toEqual(Object.keys(en).sort())
  for (const namespace of Object.keys(en)) {
    expect(catalogKeys(ar[namespace]), namespace).toEqual(catalogKeys(en[namespace]))
  }
})

it('switches the interface, document direction and persisted preference', () => {
  render(<LanguageSwitcher />)
  fireEvent.click(screen.getByRole('button', { name: 'العربية' }))
  expect(screen.getByRole('group', { name: 'اللغة' })).toBeTruthy()
  expect(document.documentElement.lang).toBe('ar')
  expect(document.documentElement.dir).toBe('rtl')
  expect(readPreference()).toBe('ar')
  expect(screen.getByRole('button', { name: 'العربية' }).getAttribute('aria-pressed')).toBe('true')

  fireEvent.click(screen.getByRole('button', { name: 'English' }))
  expect(screen.getByRole('group', { name: 'Language' })).toBeTruthy()
  expect(document.documentElement.dir).toBe('ltr')
  expect(window.localStorage.getItem(preferenceKey)).toBe('en')
})

it('resolves data-driven filter labels in the owning catalogs', () => {
  const labels = {
    articles: Object.values(articleCategories).map(({ label }) => label),
    news: newsCategories,
    sources: [...Object.values(categoryLabels), ...Object.values(policyLabels), ...Object.values(sortLabels)],
  }
  for (const [namespace, keys] of Object.entries(labels)) {
    for (const key of keys) {
      expect(i18n.getResource('en', namespace, key), key).toEqual(expect.any(String))
      expect(i18n.getResource('ar', namespace, key), key).toMatch(/\p{Script=Arabic}/u)
    }
  }
})
