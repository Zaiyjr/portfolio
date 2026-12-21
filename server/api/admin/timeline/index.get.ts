import { useTimelineService } from '../../../modules/timeline/timeline.service'

export default defineEventHandler(() => handle(() => useTimelineService().listAdmin()))
