import { localeQuerySchema } from '../../../shared/schemas/common'
import { useAchievementsService } from '../../modules/achievements/achievements.service'

export default defineEventHandler((event) => {
  const query = parseQuery(event, localeQuerySchema)
  return handle(() => useAchievementsService().listPublic(query.locale))
})
