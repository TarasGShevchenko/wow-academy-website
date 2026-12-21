import type { Metadata } from 'next'

import { DesignLicense } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

export const metadata: Metadata = getPageMetadata({ path: '/' })

export default function Home() {
  return <DesignLicense />
}
