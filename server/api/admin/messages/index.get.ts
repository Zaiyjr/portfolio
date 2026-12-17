import { contactListQuerySchema } from '../../../../shared/schemas/contact'
import { useContactService } from '../../../modules/contact/contact.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const query = parseQuery(event, contactListQuerySchema)
    return useContactService().list(query.limit)
  })
})
