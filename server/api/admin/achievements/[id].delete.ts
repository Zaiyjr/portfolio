import { idParamSchema } from '../../../../shared/schemas/common'
import { useAchievementsService } from '../../../modules/achievements/achievements.service'
export default defineEventHandler((event) => handle(async () => {
  const { id } = parseRouteParams(event, idParamSchema)
  await useAchievementsService().remove(id)
  return { ok: true }
}))
