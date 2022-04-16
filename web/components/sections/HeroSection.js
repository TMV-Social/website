import Image from 'next/image';
import Link from 'next/link';
import HeroMenu from './HeroMenu';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-8 rounded-bl-xl bg-white dark:bg-transparent dark:lg:bg-zinc-900 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
          <svg
            className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white dark:text-zinc-900 transform translate-x-1/2"
            fill="currentColor"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="50,0 100,0 50,100 0,100" />
          </svg>
          <HeroMenu />
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-12 lg:px-8 xl:mt-12">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-6xl tracking-tight leading-tight font-extrabold text-gray-900 md:text-7xl">
                <span className="block xl:inline dark:text-slate-200">
                  We develop
                  <br />
                </span>{' '}
                <span className="block text-indigo-600 dark:text-transparent bg-clip-text bg-gradient-to-tl from-rose-600 via-fuchsia-400 to-violet-600 xl:inline">
                  Marketing Tech
                </span>
              </h1>
              <p className="mt-3 text-base dark:text-gray-400 text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                Maximize your business potential with scalable systems built with the latest, most
                innovative technologies.
              </p>
              <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link href="/contact">
                    <a className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10">
                      Start Project
                    </a>
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-3">
                  <Link href="#">
                    <a className="hidden cursor-not-allowed w-full md:flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md dark:text-violet-400 dark:bg-slate-800 dark:hover:bg-slate-700 text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg md:px-10">
                      What we do
                    </a>
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className="hidden lg:block lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <Image
          className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full"
          src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=2850&q=80"
          alt=""
          layout="fixed"
          width={748}
          height={590}
          priority
          placeholder="blur"
          blurDataURL="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=10&q=80"
        />
      </div>
    </div>
  );
}
