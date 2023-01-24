import { Popover, Transition } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import React from 'react'
import { Fragment } from 'react'

import CalendlyButton from '../Calendly'

const navigation = [
  // {name: 'Solutions', href: '#'},
  { name: 'Learn More', href: '/#learn-more' },
  { name: 'Contact', href: '/contact' },
  { name: 'Resources', href: '/resources' },
]

export default function HeroMenu() {
  return (
    <Popover>
      <div className="relative px-4 pt-6 sm:px-6 lg:px-8">
        <div
          className="relative flex items-center justify-between sm:h-10 lg:justify-start"
          aria-label="Global"
        >
          <div className="flex flex-shrink-0 flex-grow items-center lg:flex-grow-0">
            <div className="flex w-full items-center justify-between md:w-auto">
              <figure>
                <figcaption className="sr-only">TMV Social</figcaption>
                <Link href="/">
                  <svg
                    id="tmvLogo"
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
              </figure>
              <div className="-mr-2 flex items-center md:hidden">
                <Popover.Button className="inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 dark:bg-black">
                  <span className="sr-only">Open main menu</span>
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                </Popover.Button>
              </div>
            </div>
          </div>
          <nav className="hidden md:ml-10 md:block md:space-x-8 md:pr-4">
            {navigation.map((item) => (
              <Link
                href={item.href}
                key={item.name}
                className="font-medium text-slate-500 hover:text-gray-900 dark:text-slate-300 dark:hover:text-gray-400"
              >
                {item.name}
              </Link>
            ))}
            <CalendlyButton
              buttontext="Schedule a Meeting"
              className="font-medium text-blue-600 hover:text-blue-800 dark:text-amber-500 dark:hover:text-orange-400"
            />
          </nav>
        </div>
      </div>

      <Transition
        as={Fragment}
        enter="duration-150 ease-out"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="duration-100 ease-in"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Popover.Panel
          focus
          className="absolute inset-x-0 top-0 z-10 origin-top-right transform p-2 transition md:hidden"
        >
          <div className="overflow-hidden rounded-lg bg-white shadow-md ring-1 ring-black ring-opacity-5 dark:bg-black">
            <div className="flex items-center justify-between px-5 pt-4">
              <div>
                <svg
                  id="Layer_2"
                  data-name="Layer 2"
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
              </div>
              <div className="-mr-2">
                <Popover.Button className="inline-flex items-center justify-center rounded-md bg-white p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 dark:bg-black">
                  <span className="sr-only">Close main menu</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </Popover.Button>
              </div>
            </div>
            <div className="space-y-1 px-12 pt-2 pb-3 text-right">
              {navigation.map((item) => (
                <Link
                  href={item.href}
                  key={item.name}
                  className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-300"
                >
                  {item.name}
                </Link>
              ))}
            </div>
            <Link
              href="/contact"
              className="block w-full bg-gray-50 px-5 py-3 text-center font-medium text-indigo-600 hover:bg-gray-100 dark:bg-slate-800 dark:text-violet-400 dark:hover:bg-indigo-700"
            >
              Discovery Form
            </Link>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  )
}
