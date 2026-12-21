import { localeQuerySchema } from '../../../shared/schemas/common'
import { useTimelineService } from '../../modules/timeline/timeline.service'

export default defineEventHandler((event) => {
  const query = parseQuery(event, localeQuerySchema)
  return handle(() => useTimelineService().listPublic(query.locale))
})
