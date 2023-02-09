import Image from 'next/image'

import ctaHelpingPic from '../../public/cta-image.webp'
import CalendlyButton from '../Calendly'

// const with variables from the CMS
const callToAction2 = {
  heading: 'Customized marketing support',
  tagline: "We're here to help",
  content:
    "Over the past seven years, TMV has helped many businesses reach their marketing goals. We've cut costs, increased efficiency, and tripled sales. More importantly, we've re-ignited business owners' and marketers' passion for their craft.",
  figure: {
    asset: ctaHelpingPic,
    alt: 'consultant helping a marketer',
  },
  links: [
    {
      Url: 'https://calendly.com/codytucker/quick-chat',
      _key: '1',
      _type: 'calendlyLink',
      buttonText: 'Schedule a Free Consultation',
    },
  ],
}

//chore: process links from the CMS
export default function CTA2() {
  return (
    <section className="relative bg-gray-800">
      <div className="h-56 bg-indigo-600 sm:h-72 md:absolute md:left-0 md:h-full md:w-1/2">
        <Image
          className="h-full w-full object-cover"
          src={callToAction2.figure.asset}
          alt={callToAction2.figure.alt}
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="md:ml-auto md:w-1/2 md:pl-10">
          <h2 className="text-base font-semibold uppercase tracking-wider text-gray-300">
            {callToAction2.heading}
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {callToAction2.tagline}
          </p>
          <p className="mt-3 text-lg text-gray-300">{callToAction2.content}</p>
          <div className="mt-8">
            <div className="inline-flex rounded-md shadow">
              <CalendlyButton
                buttontext="Schedule a Free Consultation"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-gray-900 hover:bg-gray-50"
                url="https://calendly.com/codytucker/quick-chat"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
