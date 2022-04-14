import HeroSection from '../components/sections/HeroSection';
import FeatureSection from '../components/sections/FeatureSection';
import BlogLayout from '../components/blog-layout';
import CTA from '../components/sections/CTA';
import LogoCloud from '../components/sections/LogoCloud';
import Testimony from '../components/sections/Testimonies';
import TechCloud from '../components/sections/TechCloud';
import {NextSeo, LocalBusinessJsonLd} from 'next-seo';

export default function Home() {
  return (
    <BlogLayout>
      <NextSeo
        title="" //intentionally blank as work-around to not use titleTemplate in app.js. edit defaultTitle in app.js.
        description="TMV Social empowers marketing teams by developing marketing tech for medium to large businesses. Connected marketing leads to a better customer experience."
        canonical="https://tmvsocial.com/"
        openGraph={{
          url: 'https://tmvsocial.com/',
          title: 'Full Stack Web Developers specializing in MarTech',
          description:
            'Empowering marketing teams by developing marketing tech for medium to large businesses. Connected marketing leads to a better customer experience.',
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
      />
      <LocalBusinessJsonLd
        type="LocalBusiness"
        id="https://tmvsocial.com/"
        name="TMV Social"
        description="MarTech and Full Stack Web Developers"
        url="https://tmvsocial.com/contact"
        telephone="+13082242800"
        priceRange="$$$$$"
        address={{
          streetAddress: '5400 Coal Chute Rd',
          addressLocality: 'Kearney',
          addressRegion: 'NE',
          postalCode: '68847',
          addressCountry: 'US',
        }}
        geo={{
          latitude: '40.699604',
          longitude: '-99.010313',
        }}
        areaServed={[
          {
            geoMidpoint: {
              latitude: '40.699604',
              longitude: '-99.010313',
            },
            geoRadius: '160934',
          },
        ]}
        images={[
          '/images/headway-5QgIuuBxKwM-unsplash.jpg',
          '/images/campaign-creators-8F4EX4Nw1yY-unsplash.jpg',
          '/images/kaleidico-26MJGnCM0Wc-unsplash.jpg',
        ]}
        sameAs={[
          'https://www.facebook.com/TMVSocial',
          'https://www.instagram.com/codywtucker/',
          'https://www.linkedin.com/company/tmv-social',
          'https://twitter.com/tmvsocial',
          'https://www.pinterest.com/TMV_Social',
          'https://www.youtube.com/channel/UCtxV71Em_Bu9YYTVap-N_vA',
          'https://maps.google.com/?cid=11293463233304598960',
        ]}
        openingHours={[
          {
            opens: '09:00',
            closes: '17:00',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          },
        ]}
        rating={{
          ratingValue: '5',
          ratingCount: '2',
        }}
        review={[
          {
            author: 'Mariah Brunz',
            datePublished: '2020-05-04',
            name: 'Digital Marketing Services',
            reviewBody:
              'TMV has an extremely detail-oriented support system for digital marketing services. I love bouncing ideas and going to them for the most updated analytics and marketing tools. I have been highly impressed by their business setup.',
            reviewRating: {
              bestRating: '5',
              worstRating: '1',
              reviewAspect: 'Services',
              ratingValue: '5',
            },
          },
          {
            author: 'Victor Jenkins',
            datePublished: '2020-06-15',
            name: 'Digital Marketers',
            reviewBody:
              'There was none of the smarmy, unprofessional conduct we as digital marketers often exhibit. I found them engaging, knowledgeable, and open to suggestions before giving me advice.',
            reviewRating: {
              bestRating: '5',
              worstRating: '1',
              reviewAspect: 'Services',
              ratingValue: '5',
            },
          },
        ]}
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
