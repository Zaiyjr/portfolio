import { idParamSchema } from '../../../../shared/schemas/common'
import { useProjectsService } from '../../../modules/projects/projects.service'

export default defineEventHandler((event) => handle(async () => {
  const { id } = parseRouteParams(event, idParamSchema)
  await useProjectsService().remove(id)
  return { ok: true }
}))
