import React from 'react'

import headerPic from '../public/coding-pair.jpg'
import Alert from './blog/alert'
import Footer from './footer'
import Meta from './meta'
import HeroSection from './sections/HeroSection'

export default function Layout({ preview, children }) {
  const hero = {
    heading: 'Marketing teams need data to get results.',
    tagline: 'We help them get that data and get results.',
    content:
      "We implement CRMs, CDPs, and dashboards that supercharge marketing results. No marketing admin? We'll run them for you.",
    figure: headerPic,
    links: [
      {
        Url: 'https://calendly.com/codytucker/quick-chat',
        _key: '3ffd58485fee',
        _type: 'calendlyLink',
        buttonText: 'Schedule Good-Fit Call',
      },
      {
        _key: 'e947dbd0f771',
        _type: 'externalLink',
        href: 'https://www.tmvsocial.com/#learn-more',
        linkText: 'Learn More',
      },
      {
        _key: 'e947dbd0f771',
        _type: 'internalLink',
        href: 'https://www.tmvsocial.com/#learn-more',
        linkText: 'Learn More',
      },
    ],
  }

  return (
    <>
      <Meta />
      <div className="min-h-screen">
        <Alert preview={preview} />
        <HeroSection hero={hero} />
        <main>{children}</main>
      </div>
      <Footer />
    </>
  )
}
