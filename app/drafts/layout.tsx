import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

// The design drafts the client chose from (v4 won). Visible on staging, previews and locally;
// a production build turns the whole /drafts tree into 404 so the client never lands here.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function DraftsLayout({ children }: LayoutProps<'/drafts'>) {
  if (process.env.VERCEL_ENV === 'production') notFound()

  return children
}
