'use client'

import { AnchorHTMLAttributes } from 'react'

import { useInAppBrowser } from '@/utils/useInAppBrowser'

// Opens in a new tab in normal browsers. Inside Instagram's in-app browser a new tab is unreliable,
// and instagram.com / ig.me links opened in place hand over to the app itself (profile, Direct).
export function ExternalLink(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const inApp = useInAppBrowser()

  return <a {...(inApp ? {} : { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
}
