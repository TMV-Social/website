import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

/* This example requires Tailwind CSS v2.0+ */
export default function PromoSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="pt-16 pb-80 sm:pt-24 sm:pb-40 lg:pt-40 lg:pb-48">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 sm:static">
          <div className="sm:max-w-lg">
            <h1 className="text-4xl font font-extrabold tracking-tight text-gray-900 dark:text-slate-200 sm:text-6xl">
              Summer styles are finally here
            </h1>
            <p className="mt-4 text-xl text-gray-500 dark:text-slate-400">
              This year, our new summer collection will shelter you from the harsh elements of a
              world that doesn't care if you live or die.
            </p>
          </div>
          <Link href="#">
            <a className="mt-10 inline-block text-center bg-indigo-600 border border-transparent rounded-md py-3 px-8 font-medium text-white hover:bg-indigo-700">
              Shop Collection
            </a>
          </Link>
          <div>
            <div className="mt-10">
              {/* Decorative image grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none lg:absolute lg:inset-y-0 lg:max-w-7xl lg:mx-auto lg:w-full"
              >
                <div className="md:absolute transform sm:left-1/2 sm:top-0 sm:translate-x-8 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-8">
                  <div className="flex items-center space-x-6 lg:space-x-8">
                    <div className="flex-shrink-0 grid grid-cols-1 gap-y-6 lg:gap-y-8">
                      <div className="w-44 h-30 rounded-lg overflow-hidden sm:opacity-0 lg:opacity-100">
                        <img
                          src="/sanity-logo.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/f/f2/ZOHO.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-shrink-0 grid grid-cols-1 gap-y-6 lg:gap-y-8">
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                    </div>
                    <div className="flex-shrink-0 grid grid-cols-1 gap-y-6 lg:gap-y-8">
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/8/89/Logo_Google_Analytics.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                      <div className="w-44 h-30 rounded-lg overflow-hidden">
                        <img
                          src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Ads_logo.svg"
                          alt=""
                          className="w-full h-full object-center object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
