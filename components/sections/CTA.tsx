import Link from 'next/link'
import React from 'react'

import CalendlyButton from '../Calendly'
import CTAButtons from '../CTAButtons'

export default function CTA({ callToAction }) {
  return (
    <aside className="container mx-auto">
      <div className="mb-1 bg-gray-50 shadow-lg ring-1 dark:bg-zinc-900 dark:shadow-orange-300/10 dark:ring-orange-300/25 sm:rounded-xl">
        <div className="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:flex lg:items-center lg:justify-between lg:py-16 lg:px-8">
          <h2 className="font-mono text-3xl font-extrabold tracking-tight text-gray-800 dark:text-white sm:text-4xl">
            {callToAction.heading}
            <span className="inline-block font-sans text-3xl font-bold tracking-tight text-indigo-600 dark:text-amber-400">
              {callToAction.tagline}
            </span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <CTAButtons
              links={callToAction.links}
              calendlyClassName="flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-5 py-3 text-base font-medium text-white hover:bg-indigo-700"
              externalClassName="ml-3 inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-indigo-600 hover:bg-indigo-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-50 dark:hover:bg-slate-700"
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
