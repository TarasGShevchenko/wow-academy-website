import Script from 'next/script'

import { PRODUCTION_HOST } from '@/constants'

const GA_ID = process.env.NEXT_PUBLIC_GA_ID
const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID

// GA4 and Meta Pixel. Only the real domain sends data: *.vercel.app, previews and `next dev`
// would skew the stats. A sent form fires `trackLead` (utils/analytics.ts).
export function Analytics() {
  if (!PRODUCTION_HOST || (!GA_ID && !PIXEL_ID)) return null

  const hostPattern = `/^(www\\.)?${PRODUCTION_HOST.replace(/\./g, '\\.')}$/`

  return (
    <Script id="analytics" strategy="afterInteractive">
      {`if (${hostPattern}.test(location.hostname)) {
${
  GA_ID
    ? `  var g = document.createElement('script');
  g.async = true;
  g.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
  document.head.appendChild(g);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { dataLayer.push(arguments); };
  gtag('js', new Date());
  gtag('config', '${GA_ID}');`
    : ''
}
${
  PIXEL_ID
    ? `  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', '${PIXEL_ID}');
  fbq('track', 'PageView');`
    : ''
}
}`}
    </Script>
  )
}
