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
      icon: AnnotationIcon,
    },
    {
      title: 'Performance Based Advertising',
      description:
        'Gain market share and only pay when you get results. We lead in the planning and implementation of conversion objective paid campaigns.',
      icon: LightningBoltIcon,
    },
  ];
  return (
    <div id="services" className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 sm:m lg:px-8">
        <div className="lg:text-center">
          <h2 className="text-base dark:text-violet-400 text-indigo-600 font-semibold tracking-wide uppercase">
            We Are Marketing Consultants for Hire
          </h2>
          <p className="mt-2 text-3xl leading-8 font-bold tracking-tight dark:text-slate-200 text-gray-900 sm:text-4xl">
            Growth causes marketing lag. We create modern solutions.
          </p>
          <p className="mt-4 pb-4 max-w-2xl text-lg dark:text-gray-400 text-gray-500 lg:mx-auto">
            When business is good, marketing takes a back seat, it becomes a task list, and no one
            thinks big picture. We modernize marketing solutions to destroy bottlenecks.
          </p>
        </div>

        <div className="mt-10">
          <dl className="space-y-24 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
            {features.map((feature) => (
              <div key={feature.title} className="relative">
                <dt>
                  <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-600 text-white">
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
