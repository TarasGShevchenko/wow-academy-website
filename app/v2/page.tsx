import type { Metadata } from 'next'

import { DesignWine, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 2. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v2' })

export default function DesignPage2() {
  return (
    <>
      <DesignWine />
      <DesignSwitcher />
    </>
  )
}
