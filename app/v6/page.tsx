import type { Metadata } from 'next'

import { DesignTicket, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 6. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v6' })

export default function DesignPage6() {
  return (
    <>
      <DesignTicket />
      <DesignSwitcher />
    </>
  )
}
