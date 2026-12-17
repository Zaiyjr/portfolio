import type { ProfileDto } from '~~/shared/types/dto'

/** Fetch the public profile for the active locale; returns null when unavailable. */
export function usePublicProfile() {
  const { locale } = useI18n()
  return useFetch<ProfileDto | null>('/api/profile', {
    query: computed(() => ({ locale: locale.value })),
    key: computed(() => `public-profile-${locale.value}`),
    default: () => null,
  })
}
