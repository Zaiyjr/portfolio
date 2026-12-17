export default defineEventHandler((event) => {
  return handle(async () => {
    const user = await requireAdmin(event)
    return { user }
  })
})
