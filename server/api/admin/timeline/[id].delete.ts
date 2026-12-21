import { notFound } from '../../../core/errors'
import { useTimelineService } from '../../../modules/timeline/timeline.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const id = getRouterParam(event, 'id')
    if (!id) throw notFound('Timeline entry')
    await useTimelineService().remove(id)
    setResponseStatus(event, 204)
    return null
  })
})
