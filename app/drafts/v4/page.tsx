import type { Metadata } from 'next'

import { DesignLicense, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 4. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v4' })

export default function DesignPage4() {
  return (
    <>
      <DesignLicense />
      <DesignSwitcher />
    </>
  )
}
