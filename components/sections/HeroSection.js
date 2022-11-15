import Image from 'next/image'
import Link from 'next/link'

import headerPic from '../../public/coding-pair.jpg'
import HeroMenu from './HeroMenu'

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="relative z-10 rounded-bl-xl bg-white pb-8 dark:bg-transparent sm:pb-16 md:pb-20 lg:w-full lg:max-w-2xl lg:pb-28 dark:lg:bg-zinc-900 xl:pb-32">
          <svg
            className="absolute inset-y-0 right-0 hidden h-full w-48 translate-x-1/2 transform text-white dark:text-zinc-900 lg:block"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>
          <HeroMenu />
          <main className="mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-12 lg:px-8 xl:mt-12">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-6xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-7xl">
                <span className="block text-zinc-800 dark:text-slate-200 xl:inline">
                  We Modernize
                </span>{' '}
                <span className="inline bg-gradient-to-tl from-rose-600 via-fuchsia-400 to-violet-600 bg-clip-text text-violet-600 dark:text-transparent">
                  Marketing Flows
                </span>
              </h1>
              <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mx-auto sm:mt-5 sm:max-w-xl sm:text-lg md:mt-5 md:text-xl lg:mx-0">
                Maximize business potential by augmenting your marketing team
                with experts in the latest, most innovative technologies.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 md:py-4 md:px-10 md:text-lg"
                  >
                    Start Project
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link
                    href="/#services"
                    className="hidden w-full items-center justify-center rounded-md border border-transparent bg-indigo-100 px-8 py-3 text-base font-medium text-indigo-700 hover:bg-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-400 dark:hover:bg-slate-700 sm:flex md:py-4 md:px-10 md:text-lg"
                  >
                    What we do
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <Image
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:h-full lg:w-full xl:max-w-3xl"
          src={headerPic}
          alt="image of two people coding"
          priority
          placeholder="blur"
        />
      </div>
    </div>
  )
}
