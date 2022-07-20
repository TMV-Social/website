import Layout from '../components/layout';
import '../styles/index.css';
import {DefaultSeo} from 'next-seo';
import {useEffect} from 'react';
import Script from 'next/script';
import {useRouter} from 'next/router';
import * as gtag from '../lib/gtag';

function MyApp({Component, pageProps}) {
  const router = useRouter();
  useEffect(() => {
    const handleRouteChange = (url) => {
      gtag.pageview(url);
    };
    router.events.on('routeChangeComplete', handleRouteChange);
    return () => {
      router.events.off('routeChangeComplete', handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <DefaultSeo
        titleTemplate="%s - TMV"
        defaultTitle="TMV Social - Modern Marketing Solutions"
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
      {/* Global Site Tag (gtag.js) - Google Analytics */}
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gtag.GA_TRACKING_ID}`}
      />
      <Script
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gtag.GA_TRACKING_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
      <Script id="ortto" strategy="afterInteractive">{`window.ap3c = window.ap3c || {};
    var ap3c = window.ap3c;
    ap3c.cmd = ap3c.cmd || [];
    ap3c.cmd.push(function() {
        ap3c.init('YjTuM3lMGWIfgJdfdG12c29jaWFs', 'https://capture-api.autopilotapp.com/');
        ap3c.track({v: 0});
    });
    var s, t; s = document.createElement('script'); s.type = 'text/javascript'; s.src = "https://cdn3l.ink/app.js";
    t = document.getElementsByTagName('script')[0]; t.parentNode.insertBefore(s, t);`}</Script>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </>
  );
}

export default MyApp;
