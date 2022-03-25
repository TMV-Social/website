import Link from 'next/link';
import Container from '../container';

export default function CTA() {
  return (
    <Container>
      <div className="mb-3 ring-indigo-500/50 ring-1 rounded-xl shadow-md dark:bg-zinc-900 bg-gray-50">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-slate-200 sm:text-4xl">
            <span className="block">Ready to dive in?</span>
            <span className="block dark:text-violet-500 text-indigo-600">
              Request a meeting to discuss your business goals.
            </span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <Link href="#">
                <a className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
                  Request Meeting
                </a>
              </Link>
            </div>
            <div className="ml-3 inline-flex rounded-md shadow">
              <Link href="#">
                <a className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50">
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
