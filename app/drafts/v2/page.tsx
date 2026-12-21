import type { Metadata } from 'next'

import { DesignWine, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 2. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v2' })

export default function DesignPage2() {
  return (
    <>
      <DesignWine />
      <DesignSwitcher />
    </>
  )
}
