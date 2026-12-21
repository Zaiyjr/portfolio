import { timelineUpdateSchema } from '../../../../shared/schemas/timeline'
import { notFound } from '../../../core/errors'
import { useTimelineService } from '../../../modules/timeline/timeline.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const id = getRouterParam(event, 'id')
    if (!id) throw notFound('Timeline entry')
    const input = await parseBody(event, timelineUpdateSchema)
    return useTimelineService().update(id, input)
  })
})
