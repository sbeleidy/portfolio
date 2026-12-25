import speakerKitData from '../content/speaker-kit.json'

export interface SpeakerKitData {
  shortBio: string
  longBio: string
  headshot: string
  headshotFilename: string
  headshotCredit?: string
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

export const speakerKit: SpeakerKitData = {
  shortBio: speakerKitData.shortBio ?? '',
  longBio: speakerKitData.longBio ?? '',
  headshot: resolvePublicAsset(speakerKitData.headshot ?? ''),
  headshotFilename:
    speakerKitData.headshotFilename || 'saad-elbeleidy-headshot.jpg',
  headshotCredit: speakerKitData.headshotCredit || undefined,
}
