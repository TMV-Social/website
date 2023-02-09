import { HeroIcon } from '../HeroIcon'

export default function PainPoints({ painPoint }) {
  return (
    <section id="learn-more" className="py-12">
      <div className="sm:m mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
            {painPoint.heading}
          </h2>
          <h3 className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            {painPoint.tagline}
          </h3>
          <p className="mt-4 max-w-4xl pb-4 text-lg text-gray-600 dark:text-gray-300 lg:mx-auto">
            {painPoint.content}
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:space-y-0">
            {painPoint.painPointItems.map((painPointItem) => (
              <div key={painPointItem._id} className="relative">
                <dt>
                  <div className="absolute flex h-12 w-12 items-center justify-center rounded-md bg-indigo-500 text-white dark:bg-indigo-600">
                    <HeroIcon
                      icon={painPointItem.icon}
                      className="h-8 w-8"
                      aria-hidden="true"
                      outline
                    />
                  </div>
                  <p className="ml-16 text-2xl font-medium leading-6 text-gray-900 dark:text-white">
                    {painPointItem.name}
                  </p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                  {painPointItem.content}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
