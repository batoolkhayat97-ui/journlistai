import { renderToStaticMarkup } from 'react-dom/server'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { expect, it, vi } from 'vitest'
import { router as routes } from '../../../routes/router.jsx'
import LoginPage from '../views/pages/LoginPage.jsx'
import RegisterPage from '../views/pages/RegisterPage.jsx'

vi.mock('react-router-dom', async (importOriginal) => ({
  ...(await importOriginal()),
  createBrowserRouter: (routes) => routes,
}))

it('registers both auth routes under the public layout and links between them', async () => {
  const publicLayout = routes.find(({ children }) => children?.some(({ path }) => path === '/register'))
  const login = publicLayout.children.find(({ path }) => path === '/login')
  const register = publicLayout.children.find(({ path }) => path === '/register')
  expect((await login.lazy()).Component).toBe(LoginPage)
  expect((await register.lazy()).Component).toBe(RegisterPage)

  const router = createMemoryRouter(
    [
      {
        element: publicLayout.element,
        children: [
          { path: login.path, Component: LoginPage },
          { path: register.path, Component: RegisterPage },
        ],
      },
    ],
    { initialEntries: ['/register'] },
  )
  const render = () => renderToStaticMarkup(<RouterProvider router={router} />)

  const registration = render()
  expect(registration).toMatch(/href="\/login"[^>]*>Login<\/a>/)
  expect(registration).toMatch(/href="\/login"[^>]*>Log In/)
  expect(registration).toContain('Visitor Registration')
  expect(registration).toContain('Already have an account?')
  expect(registration).toContain('>Email Address</label>')
  expect(registration).toContain('placeholder="you@example.com"')
  expect(registration).not.toMatch(/Byline Name|Newsroom \/ Publication/)
  await router.navigate('/login')
  const loginPage = render()
  expect(loginPage).toMatch(/href="\/register"[^>]*>Create an Account<\/a>/)
  expect(loginPage).toContain('placeholder="you@example.com"')
  router.dispose()
})
