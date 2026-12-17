import { idParamSchema } from '../../../../shared/schemas/common'
import { projectUpdateSchema } from '../../../../shared/schemas/project'
import { useProjectsService } from '../../../modules/projects/projects.service'

export default defineEventHandler((event) => handle(async () => {
  const { id } = parseRouteParams(event, idParamSchema)
  const input = await parseBody(event, projectUpdateSchema)
  return useProjectsService().update(id, input)
}))
