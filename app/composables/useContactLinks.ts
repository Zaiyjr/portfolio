import type { MaybeRefOrGetter } from 'vue'
import type { ProfileDto } from '~~/shared/types/dto'

/** Shared WhatsApp and GitHub destinations from runtime config, with the public profile taking precedence. */
export function useContactLinks(profile?: MaybeRefOrGetter<ProfileDto | null | undefined>) {
  const config = useRuntimeConfig()
  const whatsappNumber = computed(() => config.public.whatsappNumber.replace(/[^\d]/g, ''))
  const whatsappHref = computed(() => (whatsappNumber.value ? `https://wa.me/${whatsappNumber.value}` : ''))
  const githubHref = computed(() => toValue(profile)?.githubUrl || config.public.githubUrl)

  return { whatsappNumber, whatsappHref, githubHref }
}
