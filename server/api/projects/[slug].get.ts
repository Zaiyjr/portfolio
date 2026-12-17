import { localeQuerySchema } from '../../../shared/schemas/common'
import { projectSlugParamSchema } from '../../../shared/schemas/project'
import { useProjectsService } from '../../modules/projects/projects.service'

export default defineEventHandler((event) => {
  const query = parseQuery(event, localeQuerySchema)
  const { slug } = parseRouteParams(event, projectSlugParamSchema)
  return handle(() => useProjectsService().getPublishedBySlug(slug, query.locale))
})
