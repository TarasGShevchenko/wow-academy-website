import type { Metadata } from 'next'

import { DesignTicket, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 6. Kept for reference; 404 in production (see app/drafts/layout.tsx).
export const metadata: Metadata = getPageMetadata({ path: '/drafts/v6' })

export default function DesignPage6() {
  return (
    <>
      <DesignTicket />
      <DesignSwitcher />
    </>
  )
}
