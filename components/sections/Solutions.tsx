import Image from 'next/image'

import { HeroIcon } from '../HeroIcon'
import UserPainStory from '../PainStory'

export default function Solutions({ solution }) {
  return (
    <section className="overflow-hidden py-16">
      <div className="relative mx-auto max-w-xl px-6 lg:max-w-7xl lg:px-8">
        <svg
          className="absolute left-full hidden -translate-x-1/2 -translate-y-1/4 transform lg:block"
          width={404}
          height={784}
          fill="none"
          viewBox="0 0 404 784"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="b1e6e422-73f8-40a6-b5d9-c8586e37e0e7"
              x={0}
              y={0}
              width={20}
              height={20}
              patternUnits="userSpaceOnUse"
            >
              <rect
                x={0}
                y={0}
                width={4}
                height={4}
                className="text-gray-200 dark:text-zinc-800"
                fill="currentColor"
              />
            </pattern>
          </defs>
          <rect
            width={404}
            height={784}
            fill="url(#b1e6e422-73f8-40a6-b5d9-c8586e37e0e7)"
          />
        </svg>

        <UserPainStory />

        <div className="relative lg:mt-12 lg:grid lg:grid-rows-2 lg:items-center lg:gap-8">
          {solution.map(
            ({ _key, heading, tagline, figure, solutionItem }, index) => (
              <div
                key={_key}
                className="relative mt-12 lg:grid lg:grid-cols-2 lg:gap-x-8"
              >
                <div
                  className={`relative my-8 ${
                    index % 2 === 0 ? 'order-last' : ''
                  }`}
                >
                  <Image
                    className="!relative rounded object-contain lg:object-cover"
                    src={figure}
                    alt="sample business intelligence dashboard"
                    fill
                  />
                </div>
                <div>
                  <h4 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                    {heading}
                  </h4>
                  <p className="mt-3 max-w-prose text-lg text-gray-500 dark:text-gray-300">
                    {tagline}
                  </p>

                  {solutionItem.map(({ _key, name, content, icon }) => (
                    <dl key={_key} className="mt-10 space-y-10">
                      <div className="relative">
                        <dt>
                          <div className="absolute flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 dark:bg-indigo-600">
                            <HeroIcon
                              icon={icon}
                              className="h-8 w-8 text-white"
                              outline
                            />
                          </div>
                          <p className="ml-16 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                            {name}
                          </p>
                        </dt>
                        <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                          {content}
                        </dd>
                      </div>
                    </dl>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
