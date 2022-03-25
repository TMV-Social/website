import HeroSection from '../components/sections/HeroSection';
import FeatureSection from '../components/sections/FeatureSection';
import BlogLayout from '../components/blog-layout';
import CTA from '../components/sections/CTA';
import LogoCloud from '../components/sections/LogoCloud';
import Testimony from '../components/sections/Testimonies';
import TechCloud from '../components/sections/TechCloud';
import {NextSeo} from 'next-seo';

export default function Home() {
  return (
    <BlogLayout>
      <NextSeo
        title="New Homepage - TMV - Social"
        description="This example uses more of the available config options."
        canonical="https://www.canonical.ie/"
        openGraph={{
          url: 'https://www.url.ie/a',
          title: 'Open Graph Title ',
          description: 'Open Graph Description',
          images: [
            {
              url: 'https://www.example.ie/og-image-01.jpg',
              width: 800,
              height: 600,
              alt: 'Og Image Alt',
              type: 'image/jpeg',
            },
            {
              url: 'https://www.example.ie/og-image-02.jpg',
              width: 900,
              height: 800,
              alt: 'Og Image Alt Second',
              type: 'image/jpeg',
            },
            {url: 'https://www.example.ie/og-image-03.jpg'},
            {url: 'https://www.example.ie/og-image-04.jpg'},
          ],
          site_name: 'SiteName',
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: 'summary_large_image',
        }}
      />
      <HeroSection />
      <FeatureSection />
      <CTA />
      <TechCloud />
      <LogoCloud />
      <Testimony />
    </BlogLayout>
  );
}
