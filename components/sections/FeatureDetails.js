import {
  BoltIcon,
  ChatBubbleBottomCenterTextIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  ScaleIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import Image from 'next/image'

import email from '/public/campaign-creators.jpg'
import dashboard from '/public/Dashboard.webp'

const dataFeatures = [
  {
    id: 1,
    name: 'CRM Customization',
    description:
      'One source of truth for contact info, orders, preferences, and interactions. Customized to help you run at light-speed, without pointless data-entry.',
    icon: GlobeAltIcon,
  },
  {
    id: 2,
    name: 'Customer Data Platform',
    description:
      'A connector and warehouse that collects and standardizes data from every source that matters to your business.',
    icon: ScaleIcon,
  },
  {
    id: 3,
    name: 'BI Dashboards',
    description:
      'Custom dashboards that present and track your KPIs. Query and run complex analysis on the data in your warehouse.',
    icon: BoltIcon,
  },
]
const communicationFeatures = [
  {
    id: 1,
    name: 'Audience Actions',
    description:
      'Segment customers and prospects into audiences, send audiences to paid ad channels for remarketing or send targeted messages. ',
    icon: UserGroupIcon,
  },
  {
    id: 2,
    name: 'Reminder emails',
    description: 'Send cart-recovery emails or meeting reminders.',
    icon: EnvelopeIcon,
  },
  {
    id: 3,
    name: 'Mobile notifications',
    description:
      'Use customer data to power in-app notifications and SMS messaging.',
    icon: ChatBubbleBottomCenterTextIcon,
  },
]

export default function FeatureDetails() {
  return (
    <section className="overflow-hidden py-16 lg:py-24">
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

        <div className="relative">
          <h2 className="mx-auto max-w-4xl text-2xl font-bold text-gray-900 dark:text-gray-300">
            A note to business leaders.
          </h2>
          <h3 className="mx-auto max-w-4xl text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            &quot;Half the money I spend on advertising is wasted; the trouble
            is, I don&apos;t know which half.&quot;
          </h3>
          <p className="mx-auto mt-4 max-w-4xl text-end text-lg text-gray-500 dark:text-gray-400">
            -John Wanamaker (1838-1922)
          </p>
          <div className="container prose mx-auto pb-6 pt-4 prose-h4:text-2xl prose-h4:font-bold dark:prose-invert lg:prose-lg">
            <h4>
              Attribution isn&apos;t a new problem, but the solutions should be.
            </h4>
            <p>
              If the pandemic taught us anything, it was that digital is the
              preferred method of communication. Big-box retailers caught on
              first. Overnight they rolled out countless low-contact options,
              and people loved the convenience.
            </p>
            <p>
              Three years later, this is the new normal. The old way of doing
              business has become a hassle. You can&apos;t rely on salespeople
              to smooth over issues because they never get the chance. If
              customers can&apos;t find it on your website, they leave and never
              return. &quot;It&apos;ll be easier somewhere else.&quot;
            </p>
            <p>
              Your marketing efforts need to be informed by what your customers
              want.
            </p>
            <p>
              SMBs and mid-markets have time before they too are forced, but
              that day will come. It&apos;s time to change your marketing
              strategy or get left behind.
            </p>
            <h4>What if you knew the future?</h4>
            <p>
              Five good years and then you were forced to make a massive change?
              How do you want to spend those years, who would you want to be
              responsible for the change, and are they prepared? Would you
              choose to lose market share each year?
            </p>
          </div>
          <h3 className="mx-auto my-5 max-w-4xl text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Let us show you how we&apos;ve solved marketing.
          </h3>
        </div>

        <div className="relative mt-12 lg:mt-24 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8">
          <div className="relative">
            <h4 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
              Connected marketing infrastructure
            </h4>
            <p className="mt-3 text-lg text-gray-500 dark:text-gray-300">
              We upgrade your tech to allow us to create powerful marketing
              automation and to help you make data-informed decisions.
            </p>

            <dl className="mt-10 space-y-10">
              {dataFeatures.map((item) => (
                <div key={item.id} className="relative">
                  <dt>
                    <div className="absolute flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white dark:bg-indigo-600">
                      <item.icon className="h-8 w-8" aria-hidden="true" />
                    </div>
                    <p className="ml-16 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                      {item.name}
                    </p>
                  </dt>
                  <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                    {item.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative -mx-4 mt-10 lg:mt-0" aria-hidden="true">
            <svg
              className="absolute left-1/2 -translate-x-1/2 translate-y-16 transform lg:hidden"
              width={784}
              height={404}
              fill="none"
              viewBox="0 0 784 404"
            >
              <defs>
                <pattern
                  id="ca9667ae-9f92-4be7-abcb-9e3d727f2941"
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
                    className="text-gray-100 dark:text-zinc-800"
                    fill="currentColor"
                  />
                </pattern>
              </defs>
              <rect
                width={784}
                height={404}
                fill="url(#ca9667ae-9f92-4be7-abcb-9e3d727f2941)"
              />
            </svg>
            <Image
              className="relative mx-auto rounded"
              src={dashboard}
              alt="sample business intelligence dashboard"
            />
          </div>
        </div>

        <svg
          className="absolute right-full hidden translate-x-1/2 translate-y-12 transform lg:block"
          width={404}
          height={784}
          fill="none"
          viewBox="0 0 404 784"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="64e643ad-2176-4f86-b3d7-f2c5da3b6a6d"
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
                className="text-gray-100 dark:text-zinc-800"
                fill="currentColor"
              />
            </pattern>
          </defs>
          <rect
            width={404}
            height={784}
            fill="url(#64e643ad-2176-4f86-b3d7-f2c5da3b6a6d)"
          />
        </svg>

        <div className="relative mt-12 sm:mt-16 lg:mt-24">
          <div className="lg:grid lg:grid-flow-row-dense lg:grid-cols-2 lg:items-center lg:gap-8">
            <div className="pl-5 lg:col-start-2">
              <h4 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
                Data-driven marketing and automation
              </h4>
              <p className="mt-3 text-lg text-gray-500 dark:text-gray-300">
                Connect at the right place, at the perfect time to get the
                order.
              </p>

              <dl className="mt-10 space-y-10">
                {communicationFeatures.map((item) => (
                  <div key={item.id} className="relative">
                    <dt>
                      <div className="absolute flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white dark:bg-indigo-600">
                        <item.icon className="h-8 w-8" aria-hidden="true" />
                      </div>
                      <p className="ml-16 text-lg font-medium leading-6 text-gray-900 dark:text-white">
                        {item.name}
                      </p>
                    </dt>
                    <dd className="mt-2 ml-16 text-base text-gray-500 dark:text-gray-400">
                      {item.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative -mx-4 mt-10 lg:col-start-1 lg:mt-0">
              <svg
                className="absolute left-1/2 -translate-x-1/2 translate-y-16 transform lg:hidden"
                width={784}
                height={404}
                fill="none"
                viewBox="0 0 784 404"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    id="e80155a9-dfde-425a-b5ea-1f6fadd20131"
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
                      className="text-gray-100 dark:text-zinc-800"
                      fill="currentColor"
                    />
                  </pattern>
                </defs>
                <rect
                  width={784}
                  height={404}
                  fill="url(#e80155a9-dfde-425a-b5ea-1f6fadd20131)"
                />
              </svg>
              <div className="relative mx-auto">
                <Image
                  className="relative mx-auto rounded"
                  src={email}
                  alt="person in front of whiteboard planning marketing automation"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
