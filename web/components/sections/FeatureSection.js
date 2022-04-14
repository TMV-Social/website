import {
  AnnotationIcon,
  GlobeAltIcon,
  LightningBoltIcon,
  ScaleIcon,
} from '@heroicons/react/outline';

export default function FeatureSection() {
  const features = [
    {
      title: 'Modern Web Development',
      description:
        'Headless CMS + JAMstack frontend. One source of truth for marketing communications and business logic, all connected via API.',
      icon: GlobeAltIcon,
    },
    {
      title: 'Actionable Analytics',
      description:
        'Map impactful actions by customers to analytic events. Push events via API to drive automation and inform business decisions.',
      icon: ScaleIcon,
    },
    {
      title: 'Communications Hub',
      description:
        'Fully utilize an industry-tooled CRM to generate marketing messages. Rely on automation and analytic events to always know the next move.',
      icon: AnnotationIcon,
    },
    {
      title: 'Connect & Grow',
      description:
        'With a few clicks, be ready to expand into new markets and channels. Protect your data by choosing what you share with 3rd party platforms.',
      icon: LightningBoltIcon,
    },
  ];
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 sm:m lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base dark:text-violet-400 text-indigo-600 font-semibold tracking-wide uppercase">
            MarTech Developer for Hire
          </h2>
          <p className="mt-2 text-3xl leading-8 font-bold tracking-tight dark:text-slate-200 text-gray-900 sm:text-4xl">
            Marketing results lagging behind?
          </p>
          <p className="mt-4 max-w-2xl text-lg dark:text-gray-400 text-gray-500 lg:mx-auto">
            It could be your marketing tech stack. Supercharge efforts with marketing technologies
            that facilitate the customer journey from acquisition to satisfaction.
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-24 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {features.map((feature) => (
              <div key={feature.title} className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                    <feature.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="ml-16 text-2xl leading-6 font-medium text-gray-900 dark:text-slate-200">
                    {feature.title}
                  </h3>
                </dt>
                <dd className="mt-2 ml-16 text-base dark:text-gray-400 text-gray-500">
                  {feature.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
