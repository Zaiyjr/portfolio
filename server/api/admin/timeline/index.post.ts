import { timelineCreateSchema } from '../../../../shared/schemas/timeline'
import { useTimelineService } from '../../../modules/timeline/timeline.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const input = await parseBody(event, timelineCreateSchema)
    const created = await useTimelineService().create(input)
    setResponseStatus(event, 201)
    return created
  })
})
