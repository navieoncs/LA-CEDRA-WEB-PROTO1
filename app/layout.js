import React from 'react';
import Script from 'next/script';

export const metadata = {
  title: 'AirPods Pro 3 - Apple (SG)',
  description: 'AirPods Pro 3 — The world’s best in-ear Active Noise Cancellation, heart rate sensing during workouts and an improved hearing health experience.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-SG" className="no-js" suppressHydrationWarning>
      <head>
        {/* Apple Pricing Meta Tags */}
        <link rel="ac:pricing-endpoint" href="https://www.apple.com/sg/shop/mcm/product-price" />
        <link rel="ac:edupricing-endpoint" href="https://www.apple.com/sg-edu/shop/mcm/product-price" />
        <link rel="ac:tradein-endpoint" href="https://www.apple.com/sg/shop/mcm/tradein-credit" />
        <meta name="ac:pricing-alias" content="airpods-pro=AIRPODSPRO_3G_MAIN" />
        <meta name="ac:pricing-alias" content="airpods-4=AIRPODS_4_USBC" />
        <meta name="ac:pricing-alias" content="airpods-4-anc=AIRPODS_4_USBC_ANC" />

        {/* Stylesheets */}
        <link rel="stylesheet" href="/css/globalheader.css" />
        <link rel="stylesheet" href="/css/ac-globalfooter.built.css" />
        <link rel="stylesheet" href="/css/ac-localnav.built.css" />
        <link rel="stylesheet" href="https://www.apple.com/wss/fonts?families=SF+Pro,v3|SF+Pro+Icons,v3" />
        <link rel="stylesheet" href="/css/overview.built.css" />
        <link rel="stylesheet" href="/css/overview.built.sg.css" />
        <link rel="stylesheet" href="/css/modal.css" />
      </head>
      <body className="page-overview" data-component-list="FocusManager LocalnavTrigger" data-localnav-trigger-anchor=".marquee-ctas-link" data-localnav-trigger-distance="0" suppressHydrationWarning>
        {children}
        
        {/* Apple Animation Script Bundles */}
        <Script src="/js/head.built.js" strategy="beforeInteractive" />
        <Script src="/js/globalheader.umd.js" strategy="afterInteractive" />
        <Script src="/js/auto-init.js" strategy="afterInteractive" />
        <Script src="/js/ac-localnav.built.js" strategy="afterInteractive" />
        <Script src="/js/ac-analytics.js" strategy="afterInteractive" />
        <Script src="/js/ac-globalfooter.built.js" strategy="afterInteractive" />
        <Script src="/js/localeswitcher.built.js" strategy="afterInteractive" />
        <Script src="/js/main.built.js" strategy="afterInteractive" />
        <Script src="/js/data-relay.js" strategy="afterInteractive" />
        <Script src="/js/auto-relay.js" strategy="afterInteractive" />
        <Script src="/js/autopricing.built.js" strategy="afterInteractive" />
        <Script src="/js/autofilms.built.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
