import { loginSchema } from '../../../shared/schemas/auth'

export default defineEventHandler((event) => {
  return handle(async () => {
    const input = await parseBody(event, loginSchema)
    const valid = await verifyAdminCredentials(input.email, input.password)

    if (!valid) {
      // Slow down brute-force attempts by a fixed delay.
      await new Promise((resolve) => setTimeout(resolve, 300))
      throw invalidCredentialsError()
    }

    const user = await startAdminSession(event, input.email)
    return { user }
  })
})
