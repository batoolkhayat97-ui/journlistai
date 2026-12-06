// Model errors remain stable when the user changes the interface language.
export function validationMessage(t, message) {
  return message && t(message, { ns: 'validation', keySeparator: false, nsSeparator: false })
}
