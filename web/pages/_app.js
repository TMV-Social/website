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
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
