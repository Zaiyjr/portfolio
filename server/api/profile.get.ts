import { localeQuerySchema } from '../../shared/schemas/common'
import { useProfileService } from '../modules/profile/profile.service'

export default defineEventHandler((event) => {
  const query = parseQuery(event, localeQuerySchema)
  return handle(() => useProfileService().getPublic(query.locale))
})
