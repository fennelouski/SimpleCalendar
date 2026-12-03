import type { Metadata } from 'next'

const origin = 'https://calendarplay.nathanfennel.com'

export function shareMetadata(
  path: string,
  title: string,
  description: string,
  alt: string,
): Metadata {
  const url = new URL(path, origin).href
  const image = new URL(`/share-${path === '/' ? 'calendarplay' : path.slice(1)}-v1.jpg`, origin).href
  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: 'Calendar Play',
      url,
      title,
      description,
      images: [{ url: image, type: 'image/jpeg', width: 1200, height: 630, alt }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt }],
    },
  }
}
