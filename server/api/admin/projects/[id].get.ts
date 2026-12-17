import { idParamSchema } from '../../../../shared/schemas/common'
import { useProjectsService } from '../../../modules/projects/projects.service'

export default defineEventHandler((event) => handle(() => {
  const { id } = parseRouteParams(event, idParamSchema)
  return useProjectsService().getById(id)
}))
