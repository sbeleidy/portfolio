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

export const profile: ProfileData = profileData
