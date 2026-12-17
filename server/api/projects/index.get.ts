import { projectListQuerySchema } from '../../../shared/schemas/project'
import { useProjectsService } from '../../modules/projects/projects.service'

export default defineEventHandler((event) => {
  const query = parseQuery(event, projectListQuerySchema)
  return handle(() =>
    useProjectsService().listPublished(query.locale, {
      featured: query.featured,
      limit: query.limit,
    }),
  )
})
                                               