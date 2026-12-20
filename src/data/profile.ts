import profileData from '../content/profile.json'

export interface SocialLink {
  label: string
  href: string
}

export interface LanguageItem {
  name: string
  level: string
}

export interface ProfileData {
  name: string
  greeting: string
  headline?: string
  portrait: string
  location: string
  siteUrl: string
  bookingUrl: string
  bookingCta: string
  bioParagraphs: string[]
  consulting: {
    short: string
    forProfit: string
    nonProfit: string
  }
  socials: SocialLink[]
  languages: LanguageItem[]
}

function resolvePublicAsset(assetPath: string): string {
  if (
    !assetPath ||
    /^https?:\/\//i.test(assetPath) ||
    assetPath.startsWith('data:')
  ) {
    return assetPath
  }
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${assetPath.replace(/^\/+/, '')}`
}

export const profile: ProfileData = {
  ...profileData,
  portrait: resolvePublicAsset(profileData.portrait),
}
