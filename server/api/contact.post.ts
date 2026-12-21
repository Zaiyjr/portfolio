import { contactInputSchema } from '../../shared/schemas/contact'
import { useContactService } from '../modules/contact/contact.service'

export default defineEventHandler((event) => {
  return handle(async () => {
    const input = await parseBody(event, contactInputSchema)
    const ip = getRequestIP(event, { xForwardedFor: true })
    const result = await useContactService().submit(input, { ip })
    setResponseStatus(event, 201)
    return result
  })
})
