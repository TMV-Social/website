import '../styles/index.css';
import {NextSeo} from 'next-seo';

function MyApp({Component, pageProps}) {
  return (
    <>
      <NextSeo
        title="Avneesh Agarwal"
        titleTemplate="%s - TMV"
        defaultTitle="Avneesh Agarwal"
        description="A full stack web developer, who loves to design and develop beautiful websites. I have been coding for over a year now. One of my hobbies is writing, I love to document my journey by writing blog posts and also teach others through them."
        canonical="https://www.avneesh.tech/"
        openGraph={{
          url: 'https://www.avneesh.tech/',
          title: 'Avneesh Agarwal',
          description:
            'A full stack web developer, who loves to design and develop beautiful websites. I have been coding for over a year now. One of my hobbies is writing, I love to document my journey by writing blog posts and also teach others through them.',
          images: [
            {
              url: '/og-image.png',
              width: 800,
              height: 420,
              alt: 'Avneesh Agarwal',
            },
          ],
        }}
        twitter={{
          handle: '@avneesh0612',
          site: '@avneesh0612',
          cardType: 'summary_large_image',
        }}
      />
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
