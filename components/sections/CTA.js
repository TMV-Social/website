import Link from 'next/link'
import React from 'react'

import CalendlyButton from '../Calendly'
import Container from '../container'

export default function CTA() {
  return (
    <Container>
      <div className="mb-1 rounded-xl bg-gray-50 shadow-lg ring-1 dark:bg-zinc-900 dark:shadow-orange-300/10 dark:ring-orange-300/25">
        <div className="mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:flex lg:items-center lg:justify-between lg:py-16 lg:px-8">
          <h2 className="font-mono text-3xl font-extrabold tracking-tight text-gray-800 dark:text-slate-200 sm:text-4xl">
            <span className="inline">You own the tech,</span>{' '}
            <span className="inline underline">We make it profitable</span>
            {'. '}
            <span className="font-sans font-bold text-indigo-600 dark:text-amber-400 lg:inline-block">
              No marketing sys-admin? We&apos;ll run it for you.
            </span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <CalendlyButton
                buttontext="Schedule Good-Fit Call"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-5 py-3 text-base font-medium text-white hover:bg-indigo-700"
              />
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                href="/#faq"
                className="inline-flex items-center justify-center rounded-md border border-transparent bg-white px-5 py-3 text-base font-medium text-indigo-600 hover:bg-indigo-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-slate-50 dark:hover:bg-slate-700"
              >
                FAQs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
