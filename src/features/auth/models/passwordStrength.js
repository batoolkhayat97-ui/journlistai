import { minimumPasswordLength, passwordRequirements } from '../../../utils/passwordValidation.js'

// Estimates strength from length and character variety.
export function getPasswordStrength(password) {
  if (!password) return 0

  const variety = Object.values(passwordRequirements).filter((pattern) => pattern.test(password)).length
  if (password.length < minimumPasswordLength || variety < 2) return 1
  if (variety < 3) return 2
  return password.length >= 12 ? 4 : 3
}
