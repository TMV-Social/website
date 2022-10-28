import { Disclosure } from '@headlessui/react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const faqs = [
  {
    questionName: 'What can we expect when working with TMV?',
    acceptedAnswerText:
      'First, we gather direction from business leaders and stakeholders, then meet with the marketing team. We address any roadblocks by providing training and developing technology. After completion, we provide ongoing support as needed.',
  },
  {
    questionName: 'How is pricing calculated? What is the payment structure?',
    acceptedAnswerText:
      'Projects we estimate will take over six weeks are quoted. We request a 60% milestone deposit before starting. We bill hourly for consulting, marketing work, and development. Ongoing support is retainer based.',
  },
  {
    questionName: 'Does TMV provide Fractional CMOs?',
    acceptedAnswerText:
      'Yes, our founder Cody Tucker offers a part-time Cheif Marketing Officer add-on. Currently, he is our only fractional CMO, and availability is limited.',
  },
  {
    questionName: "What if we don't have a marketing team?",
    acceptedAnswerText:
      'We specialize in building marketing teams. We will create the job descriptions, post them, run the interviews, and help you pick the best candidates.',
  },
  {
    questionName:
      "We don't want to hire a marketing team. Can we hire you to do the work?",
    acceptedAnswerText:
      'We are available for project-based engagements, campaign creation, web design, and marketing consulting. However, day-to-day marketing needs require an in-house or remote marketing team.',
  },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function FAQ() {
  return (
    <div id="faq" className="bg-gray-50 dark:bg-neutral-900">
      <div className="mx-auto max-w-7xl py-12 px-4 sm:py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl divide-y-2 divide-gray-200 dark:divide-gray-700">
          <h2 className="text-center text-3xl font-extrabold text-gray-900 dark:text-gray-50 sm:text-4xl">
            Frequently asked questions
          </h2>
          <dl className="mt-6 space-y-6 divide-y divide-gray-200 dark:divide-gray-700">
            {faqs.map((faq) => (
              <Disclosure as="div" key={faq.questionName} className="pt-6">
                {({ open }) => (
                  <>
                    <dt className="text-lg">
                      <Disclosure.Button className="flex w-full items-start justify-between text-left text-gray-400">
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {faq.questionName}
                        </span>
                        <span className="ml-6 flex h-7 items-center">
                          <ChevronDownIcon
                            className={classNames(
                              open ? '-rotate-180' : 'rotate-0',
                              'h-6 w-6 transform'
                            )}
                            aria-hidden="true"
                          />
                        </span>
                      </Disclosure.Button>
                    </dt>
                    <Disclosure.Panel as="dd" className="mt-2 pr-12">
                      <p className="text-base text-gray-500 dark:text-gray-400">
                        {faq.acceptedAnswerText}
                      </p>
                    </Disclosure.Panel>
                  </>
                )}
              </Disclosure>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
