/** Guard every /api/admin/** route with the admin session. */
export default defineEventHandler(async (event) => {
  const { pathname } = getRequestURL(event)
  if (pathname !== '/api/admin' && !pathname.startsWith('/api/admin/')) return

  try {
    await requireAdmin(event)
  } catch (error) {
    throw toH3Error(error)
  }
})
