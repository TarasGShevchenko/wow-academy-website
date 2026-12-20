import type { Metadata } from 'next'

import { DesignRoad, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 3. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v3' })

export default function DesignPage3() {
  return (
    <>
      <DesignRoad />
      <DesignSwitcher />
    </>
  )
}
