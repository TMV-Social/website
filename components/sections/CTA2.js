import Image from 'next/image'

import ctaHelpingPic from '../../public/cta-image.webp'
import CalendlyButton from '../Calendly'

export default function CTA2() {
  return (
    <div className="relative bg-gray-800">
      <div className="h-56 bg-indigo-600 sm:h-72 md:absolute md:left-0 md:h-full md:w-1/2">
        <Image
          className="h-full w-full object-cover"
          src={ctaHelpingPic}
          alt="image of a consultant helping a marketer"
          placeholder="blur"
        />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="md:ml-auto md:w-1/2 md:pl-10">
          <h2 className="text-base font-semibold uppercase tracking-wider text-gray-300">
            Customized marketing support
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            We&apos;re here to help
          </p>
          <p className="mt-3 text-lg text-gray-300">
            Over the past seven years, TMV has helped many businesses reach
            their marketing goals. We&apos;ve cut costs, increased efficiency,
            and tripled sales. More importantly, we&apos;ve re-ignited business
            owners&apos; and marketers&apos; passion for their craft.
          </p>
          <div className="mt-8">
            <div className="inline-flex rounded-md shadow">
              <CalendlyButton
                buttontext="Schedule a Free Consultation"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-gray-900 hover:bg-gray-50"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
