export default defineNuxtRouteMiddleware(async (to) => {
  const path = to.path.replace(/^\/en(?=\/|$)/, '') || '/'
  const isAdminRoute = path === '/admin' || path.startsWith('/admin/')
  const isLogin = path === '/admin/login'
  if (!isAdminRoute || isLogin) return

  try {
    const requestFetch = useRequestFetch()
    await requestFetch('/api/auth/me')
  } catch {
    const localePath = useLocalePath()
    return navigateTo(localePath('/admin/login'))
  }
})
