import { contactMessageUpdateSchema, messageIdParamSchema } from '../../../../shared/schemas/contact'
import { useContactService } from '../../../modules/contact/contact.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const { id } = parseRouteParams(event, messageIdParamSchema)
    const input = await parseBody(event, contactMessageUpdateSchema)
    return useContactService().setRead(id, input.read)
  })
})
