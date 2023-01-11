import Image from 'next/image';
import Link from 'next/link';

import headerPic from '../../public/coding-pair.jpg';
import HeroMenu from './HeroMenu';

export default function HeroSection() {
  return (
    <div className='relative overflow-hidden'>
      <div className='mx-auto max-w-7xl'>
        <div className='md:pb-18 relative z-10 rounded-bl-xl bg-white pb-6 dark:bg-transparent sm:pb-12 lg:w-full lg:max-w-2xl lg:pb-28 dark:lg:bg-zinc-900 xl:pb-32'>
          <svg
            className='absolute inset-y-0 right-0 hidden h-full w-48 translate-x-1/2 transform text-white dark:text-zinc-900 lg:block'
            fill='currentColor'
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            aria-hidden='true'
          >
            <polygon points='50,0 100,0 50,100 0,100' />
          </svg>
          <HeroMenu />
          <main className='mx-auto mt-10 max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-12 lg:px-8 xl:mt-12'>
            <div className='sm:text-center lg:text-left'>
              <h1 className='text-5xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl'>
                <span className='text-zinc-800 dark:text-slate-200 xl:inline'>
                  B2B SMBs
                </span>{' '}
                <span className='bg-gradient-to-r from-amber-500 via-orange-400 to-amber-400 bg-clip-text text-violet-600 dark:text-transparent xl:inline'>
                  can&apos;t afford sales or marketing waste.
                </span>{' '}
                <span className='text-zinc-800 dark:text-slate-200 xl:inline'>
                  Get unstuck with TMVs MarTech.
                </span>
              </h1>
              <p className='my-6 text-base text-gray-500 dark:text-gray-400 sm:mx-auto sm:my-5 sm:max-w-xl sm:text-lg md:mt-10 md:text-xl lg:mx-0'>
                Eliminate missed sales opportunities and wasted marketing
                spending by implementing a CRM and marketing technologies.
              </p>
              <div className='mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start'>
                <div className='rounded-md shadow'>
                  <Link
                    href='/contact'
                    className='flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 md:py-4 md:px-10 md:text-lg'
                  >
                    Start Project
                  </Link>
                </div>
                <div className='mt-3 sm:mt-0 sm:ml-3'>
                  <Link
                    href='/#services'
                    className='hidden w-full items-center justify-center rounded-md border border-transparent bg-indigo-100 px-8 py-3 text-base font-medium text-indigo-700 hover:bg-indigo-200 dark:border-slate-700 dark:bg-slate-800 dark:text-violet-400 dark:hover:bg-slate-700 sm:flex md:py-4 md:px-10 md:text-lg'
                  >
                    What we do
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
      <div className='hidden lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-1/2'>
        <Image
          className='h-56 w-full object-cover sm:h-72 md:h-96 lg:h-full lg:w-full xl:max-w-3xl'
          src={headerPic}
          alt='image of two people coding'
          priority
          placeholder='blur'
        />
      </div>
    </div>
  );
}
