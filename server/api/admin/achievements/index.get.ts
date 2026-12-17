import { useAchievementsService } from '../../../modules/achievements/achievements.service'

export default defineEventHandler(() => handle(() => useAchievementsService().listAll()))
