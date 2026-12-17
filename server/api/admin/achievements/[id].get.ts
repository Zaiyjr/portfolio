import { idParamSchema } from '../../../../shared/schemas/common'
import { useAchievementsService } from '../../../modules/achievements/achievements.service'

export default defineEventHandler((event) => handle(() => {
  const { id } = parseRouteParams(event, idParamSchema)
  return useAchievementsService().getById(id)
}))
