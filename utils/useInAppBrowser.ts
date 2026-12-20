'use client'

import { useSyncExternalStore } from 'react'

// Instagram / Facebook in-app browsers (the site is opened from the Instagram profile link)
const IN_APP_UA = /Instagram|FBAN|FBAV|FB_IAB/i

const subscribe = () => () => {}

// false during prerender and hydration, the real value right after: no hydration mismatch
export function useInAppBrowser() {
  return useSyncExternalStore(
    subscribe,
    () => IN_APP_UA.test(navigator.userAgent),
    () => false
  )
}
