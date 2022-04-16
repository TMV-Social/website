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
      <Script id="segment-script" dangerouslySetInnerHTML={{__html: renderSnippet()}} />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
