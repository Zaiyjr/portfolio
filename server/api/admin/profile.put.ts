import { profileUpdateSchema } from '../../../shared/schemas/profile'
import { useProfileService } from '../../modules/profile/profile.service'

export default defineEventHandler((event) => handle(async () => {
  const input = await parseBody(event, profileUpdateSchema)
  return useProfileService().updateAdmin(input)
}))
