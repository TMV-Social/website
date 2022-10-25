import React from 'react';
import {Fragment} from 'react';
import {Popover, Transition} from '@headlessui/react';
import {MenuIcon, XIcon} from '@heroicons/react/outline';
import Link from 'next/link';
import CalendlyButton from '../Calendly';

const navigation = [
  // {name: 'Solutions', href: '#'},
  {name: 'Services', href: '#services'},
  {name: 'Contact', href: '/contact'},
  {name: 'Founder Blog', href: 'https://codywtucker.com/'},
];

export default function HeroMenu() {
  return (
    <Popover>
      <div className="relative pt-6 px-4 sm:px-6 lg:px-8">
        <nav
          className="relative flex items-center justify-between sm:h-10 lg:justify-start"
          aria-label="Global"
        >
          <div className="flex items-center flex-grow flex-shrink-0 lg:flex-grow-0">
            <div className="flex items-center justify-between w-full md:w-auto">
              <span className="sr-only">TMV Social</span>
              <Link href="/">
                <a>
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
                </a>
              </Link>
              <div className="-mr-2 flex items-center md:hidden">
                <Popover.Button className="dark:bg-black bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                  <span className="sr-only">Open main menu</span>
                  <MenuIcon className="h-6 w-6" aria-hidden="true" />
                </Popover.Button>
              </div>
            </div>
          </div>
          <div className="hidden md:block md:ml-10 md:pr-4 md:space-x-8">
            {navigation.map((item) => (
              <Link href={item.href} key={item.name}>
                <a className="font-medium text-slate-500 dark:text-slate-300 dark:hover:text-gray-400 hover:text-gray-900">
                  {item.name}
                </a>
              </Link>
            ))}
            <CalendlyButton
              buttontext="Schedule a Meeting"
              className="font-medium text-blue-600 hover:text-blue-800 dark:text-amber-400 dark:hover:text-orange-400"
            />
          </div>
        </nav>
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
          className="absolute z-10 top-0 inset-x-0 p-2 transition transform origin-top-right md:hidden"
        >
          <div className="dark:bg-black rounded-lg shadow-md bg-white ring-1 ring-black ring-opacity-5 overflow-hidden">
            <div className="px-5 pt-4 flex items-center justify-between">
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
                <Popover.Button className="dark:bg-black bg-white rounded-md p-2 inline-flex items-center justify-center text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                  <span className="sr-only">Close main menu</span>
                  <XIcon className="h-6 w-6" aria-hidden="true" />
                </Popover.Button>
              </div>
            </div>
            <div className="px-12 pt-2 pb-3 space-y-1 text-right">
              {navigation.map((item) => (
                <Link href={item.href} key={item.name}>
                  <a className="dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-300 block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50">
                    {item.name}
                  </a>
                </Link>
              ))}
            </div>
            <Link href="/contact">
              <a className="dark:bg-slate-800 dark:hover:bg-indigo-700 dark:text-violet-400 block w-full px-5 py-3 text-center font-medium text-indigo-600 bg-gray-50 hover:bg-gray-100">
                Discovery Form
              </a>
            </Link>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  );
}
