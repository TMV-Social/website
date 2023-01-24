import {
  BoltIcon,
  BuildingStorefrontIcon,
  GlobeAltIcon,
  ScaleIcon,
} from '@heroicons/react/24/outline'

export default function FeatureSection() {
  const features = [
    {
      title: 'Contact Management',
      description:
        'Segment contacts into audiences for marketing campaigns across multiple channels. Connect via SMS, Email, remarketing, etc.',
      icon: GlobeAltIcon,
    },
    {
      title: 'Multi-Channel Attribution',
      description:
        'Understand your complete customer journey and see which marketing channels produce the best ROI.',
      icon: ScaleIcon,
    },
    {
      title: 'Business Intelligence',
      description:
        'See how sales and marketing activities affect your bottom line. Quickly understand and react to changes in business performance.',
      icon: BuildingStorefrontIcon,
    },
    {
      title: 'Data-Driven Marketing',
      description:
        "Personalize marketing campaigns to speak directly to your customer's preferences and needs.",
      icon: BoltIcon,
    },
  ]
  return (
    <section id="learn-more" className="py-12">
      <div className="sm:m mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base font-semibold uppercase tracking-wide text-violet-600 dark:text-violet-400">
            Your marketing system needs an upgrade
          </h2>
          <h3 className="mt-2 text-3xl font-bold leading-8 tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Technology moves fast, and you may not know what you&apos;re
            missing.
          </h3>
          <p className="mt-4 max-w-4xl pb-4 text-lg text-gray-600 dark:text-gray-300 lg:mx-auto">
            <span className="block font-bold text-gray-700 dark:text-gray-200 lg:inline lg:after:content-[':']">
              Before TMV
            </span>{' '}
            Marketers feel overwhelmed, attribution seems impossible, budgets
            are hard to set, tools are disconnected, data entry requires
            multiple screens, and people are stressed.{' '}
            <span className="block pt-4 font-bold text-gray-700 dark:text-gray-200 lg:inline lg:p-0 lg:after:content-[':']">
              After TMV
            </span>{' '}
            Data lives in one place, marketers are on top of things, progress is
            clear, and a sense of calm sets in.
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-12 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10 md:space-y-0">
            {features.map((feature) => (
              <div key={feature.title} className="relative">
                <dt>
                  <div className="absolute flex h-12 w-12 items-center justify-center rounded-md bg-indigo-500 text-white dark:bg-indigo-600">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="ml-16 text-2xl font-medium leading-6 text-gray-900 dark:text-white">
                    {feature.title}
                  </p>
                </dt>
                <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
