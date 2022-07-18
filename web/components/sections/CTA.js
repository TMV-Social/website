import Link from 'next/link';
import Container from '../container';
import React from 'react';
import CalendlyButton from './Calendly';

export default function CTA() {
  return (
    <Container>
      <div
        id="root"
        className="mb-3 ring-indigo-500/50 ring-1 rounded-xl shadow-md dark:bg-zinc-900 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-slate-200 sm:text-4xl">
            <span className="inline">Ready to build the business of your dreams? </span>
            <span className="inline-block dark:text-violet-500 text-indigo-600">
              Request a meeting.
            </span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <CalendlyButton />
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link href="#faq">
                <a className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md dark:border-slate-700 dark:text-violet-400 dark:bg-slate-800 dark:hover:bg-slate-700 text-indigo-600 bg-white hover:bg-indigo-50">
                  Learn more
                </a>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
