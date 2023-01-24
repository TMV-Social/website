import Image from 'next/image'
import Link from 'next/link'

import headerPic from '../../public/coding-pair.jpg'
import CalendlyButton from '../Calendly'
import HeroMenu from './HeroMenu'

export default function HeroSection() {
  return (
    <header className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="md:pb-18 relative z-10 rounded-bl-xl bg-white pb-6 dark:bg-transparent sm:pb-12 lg:w-full lg:max-w-2xl lg:pb-28 dark:lg:bg-zinc-900 xl:pb-32">
          <figure>
            <svg
              className="absolute inset-y-0 right-0 hidden h-full w-48 translate-x-1/2 transform text-white dark:text-zinc-900 lg:block"
              fill="currentColor"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="50,0 100,0 50,100 0,100" />
            </svg>
          </figure>
          <HeroMenu />
          <div className="mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-12 lg:px-8 xl:mt-12">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-5xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl">
                <span className="text-zinc-800 dark:text-slate-200 xl:inline">
                  Marketing teams need data to get results.
                </span>{' '}
                <span className="bg-gradient-to-r from-amber-500 via-orange-400 to-amber-400 bg-clip-text text-indigo-600 dark:text-transparent xl:inline">
                  We help them get that data and get results.
                </span>{' '}
              </h1>
              <p className="my-6 text-base text-gray-500 dark:text-gray-400 sm:mx-auto sm:my-5 sm:max-w-xl sm:text-lg md:mt-10 md:text-xl lg:mx-0">
                We implement CRMs, CDPs, and dashboards that supercharge
                marketing results. No marketing admin? We&apos;ll run them for
                you.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <CalendlyButton
                    buttontext="Schedule Good-Fit Call"
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 md:py-4 md:px-10 md:text-lg"
                  />
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    href="/#learn-more"
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-100 px-8 py-3 text-base font-medium text-indigo-700 hover:bg-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-300 dark:hover:bg-slate-700 sm:flex md:py-4 md:px-10 md:text-lg"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-1/2">
        <Image
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-full lg:w-full xl:max-w-3xl"
          src={headerPic}
          alt="two people coding"
          priority
          placeholder="blur"
        />
      </div>
    </header>
  )
}
