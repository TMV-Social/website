import '../styles/index.css';
import {DefaultSeo} from 'next-seo';

function MyApp({Component, pageProps}) {
  return (
    <>
      <DefaultSeo
        titleTemplate="%s - TMV"
        defaultTitle="TMV Social - Full Stack Web Developers specializing in MarTech"
        openGraph={{
          type: 'website',
          locale: 'en_US',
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
        additionalLinkTags={[
          {
            rel: 'apple-touch-icon',
            href: '/favicon/apple-touch-icon.png',
            sizes: '180x180',
          },
          {
            rel: 'icon',
            type: 'image/png',
            sizes: '32x32',
            href: '/favicon/favicon-32x32.png',
          },
          {
            rel: 'icon',
            type: 'image/png',
            sizes: '16x16',
            href: '/favicon/favicon-16x16.png',
          },
          {
            rel: 'manifest',
            href: '/favicon/site.webmanifest',
          },
          {
            rel: 'mask-icon',
            href: '/favicon/safari-pinned-tab.svg',
            color: '#000000',
          },
          {
            rel: 'shortcut icon',
            href: '/favicon/favicon.ico',
          },
        ]}
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
