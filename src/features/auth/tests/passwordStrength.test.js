import { expect, it } from 'vitest'
import { getPasswordStrength } from '../models/passwordStrength.js'

it.each([
  ['', 0],
  ['Ab1!', 1],
  ['aaaaaaaaaaaa', 1],
  ['Letters12345', 2],
  ['Fixture9!', 3],
  ['Sample-Editor9!', 4],
])('estimates strength from length and character variety', (password, score) => {
  expect(getPasswordStrength(password)).toBe(score)
})
