import type { Metadata } from 'next'

import { DesignStories, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 5. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v5' })

export default function DesignPage5() {
  return (
    <>
      <DesignStories />
      <DesignSwitcher />
    </>
  )
}
