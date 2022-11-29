import {
  BoltIcon,
  BuildingStorefrontIcon,
  GlobeAltIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline'

export default function FeatureSection() {
  const features = [
    {
      title: 'CRM Implementation',
      description:
        "One source of truth for every customer's contact info, orders, and interactions. Carry out your sales process to collect and convert leads.",
      icon: GlobeAltIcon,
    },
    {
      title: 'Business Intelligence',
      description:
        'See how sales and marketing activities affect the bottom line. Follow forecasting workflows to ensure profitability and end wasted spending.',
      icon: ScaleIcon,
    },
    {
      title: 'Sales Process Creation',
      description:
        'Standardize how you collect and convert leads. Processes help serve customers better and increase revenue with timely resale/upsell offers.',
      icon: BuildingStorefrontIcon,
    },
    {
      title: 'Training and Ongoing Support',
      description:
        "We train key members in person, and you'll receive a digital manual documenting every process. Any problems, reach out, 24/7.",
      icon: BoltIcon,
    },
  ]
  return (
    <div id="services" className="py-12">
      <div className="sm:m mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base font-semibold uppercase tracking-wide text-indigo-600 dark:text-violet-400">
            We are marketing technology consultants
          </h2>
          <p className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Bad tech is like quicksand, good tech is a supportive partner.
          </p>
          <p className="mt-4 max-w-4xl pb-4 text-lg text-gray-600 dark:text-gray-300 lg:mx-auto">
            <span className="font-bold">Before TMV:</span> People obsess over
            details and opportunities still slip, tools aren&apos;t connected,
            data entry requires many steps, marketing campaigns are hit or miss,
            and people are stressed.{' '}
            <span className="font-bold">After TMV:</span> Data lives in one
            place, you&apos;re on top of things, progress is clear, and a sense
            of calm sets in.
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
                  <h3 className="ml-16 text-2xl font-medium leading-6 text-gray-900 dark:text-white">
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
