// The reserved .invalid domain lets the demo exercise its error state.
export async function registerMockAccount({ email }) {
  await new Promise((resolve) => setTimeout(resolve, 650))
  if (email.toLowerCase().endsWith('.invalid')) {
    throw new Error('Simulated registration failed. Try another work email.')
  }
  return { simulated: true }
}
