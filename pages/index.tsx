import { FAQPageJsonLd, LocalBusinessJsonLd, NextSeo } from 'next-seo'

import mariahTestimonyPic from '/public/Mariah-Brunz2.jpg'
import victorTestimonyPic from '/public/Victor-Jenkins.jpg'

import Layout from '../components/layout'
import CTA from '../components/sections/CTA'
import CTA2 from '../components/sections/CTA2'
import Faq from '../components/sections/FAQ'
import PainPoints from '../components/sections/PainPoints'
import SocialProof from '../components/sections/SocialProof'
import Solutions from '../components/sections/Solutions'
import Team from '../components/sections/Team'
import TechCloud from '../components/sections/TechCloud'
import { faqItemQuery } from '../lib/queries'
import { usePreviewSubscription } from '../lib/sanity'
import { getClient, overlayDrafts } from '../lib/sanity.server'

export default function Home({ faqItems: initialAllPosts, preview }) {
  const { data: faqItems } = usePreviewSubscription(faqItemQuery, {
    initialData: initialAllPosts,
    enabled: preview,
  })

  const painPoint = {
    heading: 'Your marketing system needs an upgrade',
    tagline: "Technology moves fast, and you may not know what you're missing.",
    content:
      'Before TMV Marketers feel overwhelmed, attribution seems impossible, budgets are hard to set, tools are disconnected, data entry requires multiple screens, and people are stressed. After TMV Data lives in one place, marketers are on top of things, progress is clear, and a sense of calm sets in.',
    painPointItems: [
      {
        _id: 1,
        name: 'Contact Management',
        content:
          'Segment contacts into audiences for marketing campaigns across multiple channels. Connect via SMS, Email, remarketing, etc.',
        icon: 'GlobeAltIcon',
      },
      {
        _id: 2,
        name: 'Multi-Channel Attribution',
        content:
          'Understand your complete customer journey and see which marketing channels produce the best ROI.',
        icon: 'ScaleIcon',
      },
      {
        _id: 3,
        name: 'Business Intelligence',
        content:
          'See how sales and marketing activities affect your bottom line. Quickly understand and react to changes in business performance.',
        icon: 'BuildingStorefrontIcon',
      },
      {
        _id: 4,
        name: 'Data-Driven Marketing',
        content:
          "Personalize marketing campaigns to speak directly to your customer's preferences and needs.",
        icon: 'BoltIcon',
      },
    ],
  }

  const customerReviews = [
    {
      _key: '1',
      name: 'Mariah Brunz',
      title: 'Farm Fresh Content',
      content:
        'TMV has a detail-oriented support system for marketing services. I love bouncing ideas and going to them for the most updated analytics and marketing tools. I have been highly impressed by their business setup.',
      figure: { image: mariahTestimonyPic, alt: 'Mariah Brunz' },
    },
    {
      _key: '2',
      name: 'Victor Jenkins',
      title: 'View Attitudes',
      content:
        'There was none of the smarmy, unprofessional conduct we as marketers often exhibit. I found them engaging, knowledgeable, and open to suggestions before giving me advice.',
      figure: { image: victorTestimonyPic, alt: 'Victor Jenkins' },
    },
  ]

  const team = {
    heading: 'Our Leadership',
    content:
      'TMV Social is a marketing agency located in central Nebraska. TMV develops and implements marketing technologies to help businesses increase sales and retain customers.',
    author: [
      {
        _id: '1',
        name: 'Cody Tucker',
        role: 'Founder',
        imageAlt: 'Cody Tucker founder of TMV Social',
        bio: 'Cody is a full stack web developer and marketing professional with over a decade of experience in web development, advertising, sales, and marketing.',
        twitterUrl: 'https://twitter.com/theCodyWTucker',
        linkedinUrl: 'https://www.linkedin.com/in/codywtucker/',
        websiteURL: 'https://codywtucker.com/about/',
      },
    ],
  }

  const callToAction = {
    heading: 'You own the tech, we make it work.',
    tagline: "No marketing admin? We'll run it for you.",
    links: [
      {
        buttonText: 'Schedule Good-Fit Call',
        _type: 'calendlyLink',
        calendlyLink: 'https://calendly.com/codytucker/quick-chat',
      },
      {
        href: 'https://www.tmvsocial.com/#faq',
        linkText: 'FAQs',
        _type: 'externalLink',
      },
    ],
  }

  const logoCloud = {
    heading: "We're experts in the latest and most innovative technologies.",
    content:
      "We're a tech-first marketing agency because getting consistent results without a connected sales and marketing infrastructure is nearly impossible. It takes time to get comfortable with a new system, but chances are, you're tired of wasting money. We partner with organizations that are ready for change.",
    links: [
      {
        Url: 'https://calendly.com/codytucker/quick-chat',
        _key: '3ffd58485fee',
        _type: 'calendlyLink',
        buttonText: 'Book a Call',
      },
      {
        _key: 'e947dbd0f771',
        _type: 'externalLink',
        href: 'https://www.tmvsocial.com/contact',
        linkText: 'Send a Message',
      },
    ],
  }

  const solution = [
    {
      _key: 1,
      heading: 'Connected marketing infrastructure',
      tagline:
        'We upgrade your tech to allow us to create powerful marketing automation and to help you make data-informed decisions.',
      figure: '/Dashboard.webp',
      solutionItem: [
        {
          _key: 1,
          name: 'CRM Customization',
          content: [
            'One source of truth for contact info, orders, preferences, and interactions. Customized to help you run at light-speed, without pointless data-entry.',
          ],
          icon: 'GlobeAltIcon',
        },
        {
          _key: 2,
          name: 'Customer Data Platform',
          content: [
            'A connector and warehouse that collects and standardizes data from every source that matters to your business.',
          ],
          icon: 'ScaleIcon',
        },
        {
          _key: 3,
          name: 'BI Dashboards',
          content: [
            'Custom dashboards that present and track your KPIs. Query and run complex analyses on the data in your warehouse.',
          ],
          icon: 'BoltIcon',
        },
      ],
    },
    {
      _key: 2,
      heading: 'Data-driven marketing and automation',
      tagline: 'We use your data to create personalized marketing campaigns.',
      figure: '/campaign-creators.jpg',
      solutionItem: [
        {
          _key: 1,
          name: 'Audience Actions',
          content: [
            'Segment customers and prospects into audiences, send audiences to paid ad channels for remarketing or send targeted messages.',
          ],
          icon: 'UserGroupIcon',
        },
        {
          _key: 2,
          name: 'Reminder emails',
          content: [
            'Send cart-recovery emails or meeting reminders. Use customer data to power in-app notifications and SMS messaging.',
          ],
          icon: 'EnvelopeIcon',
        },
        {
          _key: 3,
          name: 'Mobile notifications',
          content: [
            'Use customer data to power in-app notifications and SMS messaging.',
          ],
          icon: 'ChatBubbleBottomCenterTextIcon',
        },
      ],
    },
  ]
  return (
    <>
      <NextSeo
        title="" // intentionally blank as work-around to not use titleTemplate in app.js. to change, edit defaultTitle in app.js.
        description="TMV implements CRMs, CDPs, and dashboards that supercharge marketing results. No marketing admin? We'll run them for you."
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
          '/headway.jpg',
          '/campaign-creators.jpg',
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
              'First, we gather direction from business leaders and stakeholders, then meet with marketing and sales teams. We provide training and set up tools to measure and attain results. We augment capabilities until marketing efforts meet expectations. After completion, we provide ongoing support and additional work as needed.',
          },
          {
            questionName:
              'How is pricing calculated? What is the payment structure?',
            acceptedAnswerText:
              'Projects are quoted, and we request a retainer before starting. We then bill hourly, drawing from the retainer. Once the retainer is exhausted, we send invoices biweekly or monthly for hours worked in that period. Ongoing support is retainer based.',
          },
          {
            questionName: 'Does TMV provide Fractional CMOs?',
            acceptedAnswerText:
              'Yes, we offer a part-time Chief Marketing Officer add-on.',
          },
          {
            questionName: "What if we don't have a marketing team?",
            acceptedAnswerText:
              'We specialize in building marketing teams. We will create the job descriptions, post them, run the interviews, and help you pick the best candidates.',
          },
        ]}
      />
      <Layout preview={preview}>
        <SocialProof customerReviews={customerReviews} />
        <PainPoints painPoint={painPoint} />
        <CTA callToAction={callToAction} />
        <Solutions solution={solution} />
        <TechCloud logoCloud={logoCloud} />
        <Faq faqItems={faqItems} />
        <Team team={team} />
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
