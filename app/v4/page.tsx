import type { Metadata } from 'next'

import { DesignLicense, DesignSwitcher } from '@/components'
import { getPageMetadata } from '@/utils'

export const dynamic = 'force-static'

// Design draft 4. Once the client picks one, its component moves to app/page.tsx.
export const metadata: Metadata = getPageMetadata({ path: '/v4' })

export default function DesignPage4() {
  return (
    <>
      <DesignLicense />
      <DesignSwitcher />
    </>
  )
}
