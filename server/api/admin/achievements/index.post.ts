import { achievementInputSchema } from '../../../../shared/schemas/achievement'
import { useAchievementsService } from '../../../modules/achievements/achievements.service'

export default defineEventHandler((event) => handle(async () => {
  const input = await parseBody(event, achievementInputSchema)
  const achievement = await useAchievementsService().create(input)
  setResponseStatus(event, 201)
  return achievement
}))
