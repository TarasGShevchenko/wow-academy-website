import type { Metadata } from 'next'

import { DesignRoad, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 3. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v3' })

export default function DesignPage3() {
  return (
    <>
      <DesignRoad />
      <DesignSwitcher />
    </>
  )
}
