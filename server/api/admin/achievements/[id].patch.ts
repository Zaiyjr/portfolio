import { idParamSchema } from '../../../../shared/schemas/common'
import { achievementUpdateSchema } from '../../../../shared/schemas/achievement'
import { useAchievementsService } from '../../../modules/achievements/achievements.service'

export default defineEventHandler((event) => handle(async () => {
  const { id } = parseRouteParams(event, idParamSchema)
  const input = await parseBody(event, achievementUpdateSchema)
  return useAchievementsService().update(id, input)
}))
