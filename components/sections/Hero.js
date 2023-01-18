import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import { useState } from 'react'

import CalendlyButton from '../Calendly'

const navigation = [
  { name: 'Product', href: '#' },
  { name: 'Solutions', href: '#' },
  { name: 'Resources', href: '/resources' },
  { name: 'Company', href: '#' },
]

export default function Hero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="isolate bg-white dark:bg-zinc-900">
      <div className="absolute inset-x-0 top-[-10rem] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[-20rem]">
        <svg
          className="relative left-[calc(50%-11rem)] -z-10 h-[21.1875rem] max-w-none -translate-x-1/2 rotate-[30deg] sm:left-[calc(50%-30rem)] sm:h-[42.375rem]"
          viewBox="0 0 1155 678"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="url(#45de2b6b-92d5-4d68-a6a0-9b9b2abad533)"
            fillOpacity=".3"
            d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
          />
          <defs>
            <linearGradient
              id="45de2b6b-92d5-4d68-a6a0-9b9b2abad533"
              x1="1155.49"
              x2="-78.208"
              y1=".177"
              y2="474.645"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#9089FC" />
              <stop offset={1} stopColor="#FF80B5" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="px-6 pt-6 lg:px-8">
        <div>
          <nav
            className="flex h-9 items-center justify-between"
            aria-label="Global"
          >
            <div className="flex lg:min-w-0 lg:flex-1" aria-label="Global">
              <Link href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">TMV Social</span>
                <svg
                  id="tmvLogo"
                  data-name="tmvLogo"
                  title="TMV Logo"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 300.62 300.62"
                  className="h-12 w-auto md:h-16"
                >
                  <g id="Layer_1-2" data-name="Layer 1">
                    <g>
                      <rect fill="#2e4cff" width="300.62" height="300.62" />
                      <g>
                        <path
                          fill="#fff"
                          d="M46.66,167.6v-27.56h-6.37v-15.6h6.37v-17.16h18.2v17.16h16.25v15.6h-16.25v25.87c0,7.54,4.03,10.66,10.4,10.66,1.43,0,2.73-.13,4.03-.65v15.86c-1.69,.65-4.16,1.04-7.02,1.04-16.51,0-25.61-8.45-25.61-25.22Z"
                        />
                        <path
                          fill="#fff"
                          d="M179.73,191.78h-18.2v-43.68c0-5.72-4.16-9.88-9.75-9.88s-9.62,4.16-9.62,9.88v43.68h-18.2v-43.68c0-5.72-4.16-9.88-9.75-9.88s-9.62,4.16-9.62,9.88v43.68h-18.2v-43.42c0-15.34,12.22-26,27.69-26,8.32,0,14.95,3.12,19.24,8.58,4.55-5.46,11.31-8.58,19.5-8.58,15.6,0,26.91,10.66,26.91,26v43.42Z"
                        />
                        <path
                          fill="#fff"
                          d="M200.73,191.78l-21.06-67.34h19.11l14.04,51.48h.52l13.91-51.48h18.98l-20.93,67.34h-24.57Z"
                        />
                        <path
                          fill="#fff"
                          d="M239.4,182.94c0-5.72,4.81-10.4,10.53-10.4s10.4,4.68,10.4,10.4-4.81,10.4-10.4,10.4-10.53-4.68-10.53-10.4Z"
                        />
                      </g>
                    </g>
                  </g>
                </svg>
              </Link>
            </div>
            <div className="flex lg:hidden">
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(true)}
              >
                <span className="sr-only">Open main menu</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <div className="hidden lg:flex lg:min-w-0 lg:flex-1 lg:justify-center lg:gap-x-12">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="font-semibold text-gray-900 hover:text-gray-900 dark:text-white"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="hidden lg:flex lg:min-w-0 lg:flex-1 lg:justify-end">
              <CalendlyButton
                buttontext="Schedule a Meeting"
                className="inline-block rounded-lg px-3 py-1.5 text-sm font-semibold leading-6 text-gray-900 shadow-sm ring-1 ring-gray-900/10 hover:ring-gray-900/20 dark:text-white dark:ring-gray-300/10 dark:hover:ring-gray-300/20"
              ></CalendlyButton>
            </div>
          </nav>
          <Dialog as="div" open={mobileMenuOpen} onClose={setMobileMenuOpen}>
            <Dialog.Panel
              focus="true"
              className="fixed inset-0 z-10 overflow-y-auto bg-white px-6 py-6 lg:hidden"
            >
              <div className="flex h-9 items-center justify-between">
                <div className="flex">
                  <Link href="/" className="-m-1.5 p-1.5">
                    <span className="sr-only">TMV Social</span>
                    <svg
                      id="tmvLogo"
                      data-name="tmvLogo"
                      title="TMV Logo"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 300.62 300.62"
                      className="h-12 w-auto md:h-16"
                    >
                      <g id="Layer_1-2" data-name="Layer 1">
                        <g>
                          <rect fill="#2e4cff" width="300.62" height="300.62" />
                          <g>
                            <path
                              fill="#fff"
                              d="M46.66,167.6v-27.56h-6.37v-15.6h6.37v-17.16h18.2v17.16h16.25v15.6h-16.25v25.87c0,7.54,4.03,10.66,10.4,10.66,1.43,0,2.73-.13,4.03-.65v15.86c-1.69,.65-4.16,1.04-7.02,1.04-16.51,0-25.61-8.45-25.61-25.22Z"
                            />
                            <path
                              fill="#fff"
                              d="M179.73,191.78h-18.2v-43.68c0-5.72-4.16-9.88-9.75-9.88s-9.62,4.16-9.62,9.88v43.68h-18.2v-43.68c0-5.72-4.16-9.88-9.75-9.88s-9.62,4.16-9.62,9.88v43.68h-18.2v-43.42c0-15.34,12.22-26,27.69-26,8.32,0,14.95,3.12,19.24,8.58,4.55-5.46,11.31-8.58,19.5-8.58,15.6,0,26.91,10.66,26.91,26v43.42Z"
                            />
                            <path
                              fill="#fff"
                              d="M200.73,191.78l-21.06-67.34h19.11l14.04,51.48h.52l13.91-51.48h18.98l-20.93,67.34h-24.57Z"
                            />
                            <path
                              fill="#fff"
                              d="M239.4,182.94c0-5.72,4.81-10.4,10.53-10.4s10.4,4.68,10.4,10.4-4.81,10.4-10.4,10.4-10.53-4.68-10.53-10.4Z"
                            />
                          </g>
                        </g>
                      </g>
                    </svg>
                  </Link>
                </div>
                <div className="flex">
                  <button
                    type="button"
                    className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className="sr-only">Close menu</span>
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <div className="space-y-2 py-6">
                    {navigation.map((item) => (
                      <a
                        key={item.name}
                        href={item.href}
                        className="-mx-3 block rounded-lg py-2 px-3 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-400/10"
                      >
                        {item.name}
                      </a>
                    ))}
                  </div>
                  <div className="py-6">
                    <a
                      href="#"
                      className="-mx-3 block rounded-lg py-2.5 px-3 text-base font-semibold leading-6 text-gray-900 hover:bg-gray-400/10"
                    >
                      Log in
                    </a>
                  </div>
                </div>
              </div>
            </Dialog.Panel>
          </Dialog>
        </div>
      </div>
      <main>
        <div className="relative px-6 lg:px-8">
          <div className="mx-auto max-w-3xl pt-20 pb-32 sm:pt-48 sm:pb-40">
            <div>
              <div className="hidden sm:mb-8 sm:flex sm:justify-center">
                <div className="relative overflow-hidden rounded-full py-1.5 px-4 text-sm leading-6 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
                  <span className="text-gray-600">
                    Announcing our next round of funding.{' '}
                    <a href="#" className="font-semibold text-indigo-600">
                      <span className="absolute inset-0" aria-hidden="true" />
                      Read more <span aria-hidden="true">&rarr;</span>
                    </a>
                  </span>
                </div>
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-center sm:text-6xl">
                  Data to enrich your online business
                </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600 sm:text-center">
                  Anim aute id magna aliqua ad ad non deserunt sunt. Qui irure
                  qui lorem cupidatat commodo. Elit sunt amet fugiat veniam
                  occaecat fugiat aliqua.
                </p>
                <div className="mt-8 flex gap-x-4 sm:justify-center">
                  <a
                    href="#"
                    className="inline-block rounded-lg bg-indigo-600 px-4 py-1.5 text-base font-semibold leading-7 text-white shadow-sm ring-1 ring-indigo-600 hover:bg-indigo-700 hover:ring-indigo-700"
                  >
                    Get started
                    <span className="text-indigo-200" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                  <a
                    href="#"
                    className="inline-block rounded-lg px-4 py-1.5 text-base font-semibold leading-7 text-gray-900 ring-1 ring-gray-900/10 hover:ring-gray-900/20"
                  >
                    Live demo
                    <span className="text-gray-400" aria-hidden="true">
                      &rarr;
                    </span>
                  </a>
                </div>
              </div>
              <div className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]">
                <svg
                  className="relative left-[calc(50%+3rem)] h-[21.1875rem] max-w-none -translate-x-1/2 sm:left-[calc(50%+36rem)] sm:h-[42.375rem]"
                  viewBox="0 0 1155 678"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="url(#ecb5b0c9-546c-4772-8c71-4d3f06d544bc)"
                    fillOpacity=".3"
                    d="M317.219 518.975L203.852 678 0 438.341l317.219 80.634 204.172-286.402c1.307 132.337 45.083 346.658 209.733 145.248C936.936 126.058 882.053-94.234 1031.02 41.331c119.18 108.451 130.68 295.337 121.53 375.223L855 299l21.173 362.054-558.954-142.079z"
                  />
                  <defs>
                    <linearGradient
                      id="ecb5b0c9-546c-4772-8c71-4d3f06d544bc"
                      x1="1155.49"
                      x2="-78.208"
                      y1=".177"
                      y2="474.645"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#9089FC" />
                      <stop offset={1} stopColor="#FF80B5" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
