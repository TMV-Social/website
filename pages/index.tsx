import { FAQPageJsonLd, LocalBusinessJsonLd, NextSeo } from 'next-seo'

import Layout from '../components/layout'
import CTA from '../components/sections/CTA'
import CTA2 from '../components/sections/CTA2'
import Faq from '../components/sections/FAQ'
import FeatureDetails from '../components/sections/FeatureDetails'
import FeatureSection from '../components/sections/FeatureSection'
import Hero from '../components/sections/Hero'
import HeroSection from '../components/sections/HeroSection'
import Team from '../components/sections/Team'
import TechCloud from '../components/sections/TechCloud'
import Testimony from '../components/sections/Testimonies'
import { faqItemQuery } from '../lib/queries'
import { usePreviewSubscription } from '../lib/sanity'
import { getClient, overlayDrafts } from '../lib/sanity.server'

export default function Home({ faqItems: initialAllPosts, preview }) {
  const { data: faqItems } = usePreviewSubscription(faqItemQuery, {
    initialData: initialAllPosts,
    enabled: preview,
  })

  return (
    <>
      <NextSeo
        title="" // intentionally blank as work-around to not use titleTemplate in app.js. to change, edit defaultTitle in app.js.
        description="TMV Social modernizes marketing flows by augmenting marketing teams with experts in the latest, most innovative technologies."
        canonical="https://www.tmvsocial.com/"
        openGraph={{
          url: 'https://www.tmvsocial.com/',
          title: 'Modern Marketing Solutions',
          description: 'Martech experts for marketing teams.',
          images: [
            {
              url: '/coding-pair.jpg',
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
        id="https://www.tmvsocial.com/"
        name="TMV Social"
        description="Marketing Consultants"
        url="https://www.tmvsocial.com/contact"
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
          '/headway-5QgIuuBxKwM-unsplash.jpg',
          '/campaign-creators-8F4EX4Nw1yY-unsplash.jpg',
          '/kaleidico-26MJGnCM0Wc-unsplash.jpg',
        ]}
        sameAs={[
          'https://www.facebook.com/TMVSocial',
          'https://www.linkedin.com/company/tmv-social',
          'https://twitter.com/tmvsocial',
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
              'TMV has a detail-oriented support system for marketing services. I love bouncing ideas and going to them for the most updated analytics and marketing tools. I have been highly impressed by their business setup.',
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
      <FAQPageJsonLd
        mainEntity={[
          {
            questionName: 'What can we expect when working with TMV?',
            acceptedAnswerText:
              'First, we gather direction from business leaders and stakeholders, then meet with the marketing team. We address any roadblocks by providing training and developing technology. After completion, we provide ongoing support as needed.',
          },
          {
            questionName:
              'How is pricing calculated? What is the payment structure?',
            acceptedAnswerText:
              'Projects we estimate will take over six weeks are quoted. We request a 60% milestone deposit before starting. We bill hourly for consulting, marketing work, and development. Ongoing support is retainer based.',
          },
          {
            questionName: 'Does TMV provide Fractional CMOs?',
            acceptedAnswerText:
              'Yes, our founder Cody Tucker offers a part-time Cheif Marketing Officer add-on. Currently, he is our only fractional CMO, and availability is limited.',
          },
          {
            questionName: "What if we don't have a marketing team?",
            acceptedAnswerText:
              'We specialize in building marketing teams. We will create the job descriptions, post them, run the interviews, and help you pick the best candidates.',
          },
          {
            questionName:
              "We don't want to hire a marketing team. Can we hire you to do the work?",
            acceptedAnswerText:
              'We are available for project-based engagements, campaign creation, web design, and marketing consulting. However, day-to-day marketing needs require an in-house or remote marketing team.',
          },
        ]}
      />
      <Layout preview={preview}>
        <HeroSection />
        <Testimony />
        <FeatureSection />
        <CTA />
        <FeatureDetails />
        <TechCloud />
        <Faq faqItems={faqItems} />
        <Team />
        <CTA2 />
      </Layout>
    </>
  )
}

export async function getStaticProps({ preview = false }) {
  /* check if the project id has been defined by fetching the vercel envs */
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    const faqItems = overlayDrafts(await getClient(preview).fetch(faqItemQuery))

    return {
      props: { faqItems, preview },
      revalidate: 60,
    }
  }

  /* when the client isn't set up */
  return {
    props: {},
    revalidate: undefined,
  }
}
