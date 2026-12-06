// Match the signup demo convention for exercising the error state.
export async function simulateLogin({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 650))
  if (email.toLowerCase().endsWith('.invalid')) {
    throw new Error('Simulated login failed.')
  }
}
