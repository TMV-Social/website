import Link from 'next/link';
import Container from '../container';
import React from 'react';
import CalendlyButton from '../Calendly';

export default function CTA() {
  return (
    <Container>
      <div className="mb-3 rounded-xl ring-1 shadow-lg dark:ring-orange-300/25 dark:shadow-orange-300/10 dark:bg-zinc-900 bg-gray-50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-mono font-extrabold tracking-tight text-gray-800 dark:text-slate-200 sm:text-4xl">
            <span className="inline">Does your </span>
            <span className="inline">sales & marketing</span>
            <span className="inline"> need help? </span>
            <span className="inline-block font-sans font-bold dark:text-amber-400 text-indigo-600">
              TMV is the Solution.
            </span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <CalendlyButton
                buttontext="Schedule Good-Fit Call"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
              />
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link
                href="#faq"
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md dark:border-zinc-700 dark:text-slate-50 dark:bg-zinc-800 dark:hover:bg-slate-700 text-indigo-600 bg-white hover:bg-indigo-50">
                
                  FAQs
                
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
