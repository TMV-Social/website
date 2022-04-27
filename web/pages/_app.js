import '../styles/index.css';
import {DefaultSeo} from 'next-seo';
import * as snippet from '@segment/snippet';
import Script from 'next/script';

const DEFAULT_WRITE_KEY = 'dDZPsVmLDWav2ozfRDw3wkXC5hp3lKFm';

function renderSnippet() {
  const opts = {
    apiKey: process.env.NEXT_PUBLIC_ANALYTICS_WRITE_KEY || DEFAULT_WRITE_KEY,
    // note: the page option only covers SSR tracking.
    // Page.js is used to track other events using `window.analytics.page()`
    page: false,
  };

  if (process.env.NODE_ENV === 'development') {
    return snippet.max(opts);
  }

  return snippet.min(opts);
}
function MyApp({Component, pageProps}) {
  return (
    <>
      <DefaultSeo
        titleTemplate="%s - TMV"
        defaultTitle="TMV Social - Full Stack Web Developers specializing in MarTech"
        openGraph={{
          type: 'website',
          images: [
            {
              url: '/images/tim-van-der-kuip-CPs2X8JYmS8-unsplash.jpg',
              width: 1200,
              height: 800,
              alt: '2 people coding on laptops',
              type: 'image/jpg',
            },
          ],
        }}
        twitter={{
          handle: '@cody_tmv',
          site: '@TMVSocial',
          cardType: 'summary_large_image',
        }}
      />
      <Script id="segment-script" strategy="afterInteractive">
        {renderSnippet()}
      </Script>
      <Script id="ortto" strategy="afterInteractive">{`window.ap3c = window.ap3c || {};
    var ap3c = window.ap3c;
    ap3c.cmd = ap3c.cmd || [];
    ap3c.cmd.push(function() {
        ap3c.init('YjTuM3lMGWIfgJdfdG12c29jaWFs', 'https://capture-api.autopilotapp.com/');
        ap3c.track({v: 0});
    });
    var s, t; s = document.createElement('script'); s.type = 'text/javascript'; s.src = "https://cdn3l.ink/app.js";
    t = document.getElementsByTagName('script')[0]; t.parentNode.insertBefore(s, t);`}</Script>
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
