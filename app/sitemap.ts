import type { MetadataRoute } from 'next'

import { BASE_URL } from '@/constants'

// One-page site. The /v1–/v3 design drafts are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
