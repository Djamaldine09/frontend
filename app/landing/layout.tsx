import Script from 'next/script';
import type { ReactNode } from 'react';

export default function LandingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      {/* Enable only after AdSense approval, consent setup and review of the public content. */}
      {process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true' && (
        <Script
          id="exam-mada-adsense"
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8093216647848959"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      )}
    </>
  );
}
