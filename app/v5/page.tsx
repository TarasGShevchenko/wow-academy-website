import type { Metadata } from 'next'

import { DesignStories, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 5. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v5' })

export default function DesignPage5() {
  return (
    <>
      <DesignStories />
      <DesignSwitcher />
    </>
  )
}
