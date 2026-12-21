import type { Metadata } from 'next'

import { DesignCream, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 1. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v1' })

export default function DesignPage1() {
  return (
    <>
      <DesignCream />
      <DesignSwitcher />
    </>
  )
}
