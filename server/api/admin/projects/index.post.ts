import { projectInputSchema } from '../../../../shared/schemas/project'
import { useProjectsService } from '../../../modules/projects/projects.service'

export default defineEventHandler((event) => handle(async () => {
  const input = await parseBody(event, projectInputSchema)
  const project = await useProjectsService().create(input)
  setResponseStatus(event, 201)
  return project
}))
