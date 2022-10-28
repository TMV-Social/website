import {
  BoltIcon,
  BuildingStorefrontIcon,
  GlobeAltIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline'

export default function FeatureSection() {
  const features = [
    {
      title: 'Modern Web Development',
      description:
        'One source of truth for marketing communications and business logic, all connected via API. Headless CMS + JAMstack frontend.',
      icon: GlobeAltIcon,
    },
    {
      title: 'Marketing Automation',
      description:
        'Deliver higher-quality, more thoroughly nurtured leads and a more fully fleshed understanding of customer preferences and behavior.',
      icon: ScaleIcon,
    },
    {
      title: 'BI, CRM, and Martech',
      description:
        'Understand more with Business Intelligence, and do more with your CRM. We understand Martech acronyms and develop marketing tech.',
      icon: BuildingStorefrontIcon,
    },
    {
      title: 'Performance Based Advertising',
      description:
        'Gain market share and only pay when you get results. We lead in the planning and implementation of conversion objective paid campaigns.',
      icon: BoltIcon,
    },
  ]
  return (
    <div id="services" className="py-12">
      <div className="sm:m mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base font-semibold uppercase tracking-wide text-indigo-600 dark:text-violet-400">
            We Are Marketing Consultants for Hire
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 dark:text-slate-200 sm:text-4xl">
            Growth causes marketing lag. We create modern solutions.
          </p>
          <p className="mt-4 max-w-2xl pb-4 text-lg text-gray-500 dark:text-gray-400 lg:mx-auto">
            When business is good, marketing takes a back seat, it becomes a
            task list, and no one thinks big picture. We modernize marketing
            solutions to destroy bottlenecks.
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-24 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:space-y-0">
            {features.map((feature) => (
              <div key={feature.title} className="relative">
                <dt>
                  <div className="absolute flex h-12 w-12 items-center justify-center rounded-md bg-indigo-600 text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="ml-16 text-2xl font-medium leading-6 text-gray-900 dark:text-slate-200">
                    {feature.title}
                  </h3>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
