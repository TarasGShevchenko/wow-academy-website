import type { Metadata } from 'next'

import { DesignCream, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 1. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v1' })

export default function DesignPage1() {
  return (
    <>
      <DesignCream />
      <DesignSwitcher />
    </>
  )
}
