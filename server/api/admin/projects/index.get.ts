import { useProjectsService } from '../../../modules/projects/projects.service'

export default defineEventHandler(() => handle(() => useProjectsService().listAll()))
