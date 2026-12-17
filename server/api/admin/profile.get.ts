import { useProfileService } from '../../modules/profile/profile.service'

export default defineEventHandler(() => handle(() => useProfileService().getAdmin()))
