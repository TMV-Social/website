import Image from 'next/image'

import mariahTestimonyPic from '/public/Mariah-Brunz2.jpg'
import victorTestimonyPic from '/public/Victor-Jenkins.jpg'

export default function Testimony() {
  return (
    <div className="bg-indigo-800">
      <div className="mx-auto max-w-7xl md:grid md:grid-cols-2 md:px-6 lg:px-8">
        <div className="py-12 px-4 sm:px-6 md:flex md:flex-col md:border-r md:border-indigo-900 md:py-16 md:pl-0 md:pr-10 lg:pr-16">
          <blockquote className="mt-6 md:flex md:flex-grow md:flex-col">
            <div className="relative text-lg font-medium text-white md:flex-grow">
              <svg
                className="absolute top-0 left-0 h-8 w-8 -translate-x-3 -translate-y-2 transform text-indigo-600"
                fill="currentColor"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="relative">
                TMV has a detail-oriented support system for marketing services.
                I love bouncing ideas and going to them for the most updated
                analytics and marketing tools. I have been highly impressed by
                their business setup.
              </p>
            </div>
            <div className="mt-8">
              <div className="flex items-start">
                <div className="inline-flex flex-shrink-0 rounded-full border-2 border-white">
                  <Image
                    className="h-12 w-12 rounded-full"
                    src={mariahTestimonyPic}
                    alt="Mariah Brunz founder at Farm Fresh Content"
                    placeholder="blur"
                    width={48}
                    height={48}
                  />
                </div>
                <div className="ml-4">
                  <div className="text-base font-medium text-white">
                    Mariah Brunz
                  </div>
                  <div className="text-base font-medium text-indigo-200">
                    Farm Fresh Content
                  </div>
                </div>
              </div>
            </div>
          </blockquote>
        </div>
        <div className="border-t-2 border-indigo-900 py-12 px-4 sm:px-6 md:border-t-0 md:border-l md:py-16 md:pr-0 md:pl-10 lg:pl-16">
          <blockquote className="mt-6 md:flex md:flex-grow md:flex-col">
            <div className="relative text-lg font-medium text-white md:flex-grow">
              <svg
                className="absolute top-0 left-0 h-8 w-8 -translate-x-3 -translate-y-2 transform text-indigo-600"
                fill="currentColor"
                viewBox="0 0 32 32"
              >
                <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
              </svg>
              <p className="relative">
                There was none of the smarmy, unprofessional conduct we as
                marketers often exhibit. I found them engaging, knowledgeable,
                and open to suggestions before giving me advice.
              </p>
            </div>
            <div className="mt-8">
              <div className="flex items-start">
                <div className="inline-flex flex-shrink-0 rounded-full border-2 border-white">
                  <Image
                    className="h-12 w-12 rounded-full"
                    src={victorTestimonyPic}
                    alt="Victor Jenkins founder of View Attitudes"
                    placeholder="blur"
                    width={48}
                    height={48}
                  />
                </div>
                <div className="ml-4">
                  <div className="text-base font-medium text-white">
                    Victor Jenkins
                  </div>
                  <div className="text-base font-medium text-indigo-200">
                    View Attitudes
                  </div>
                </div>
              </div>
            </div>
          </blockquote>
        </div>
      </div>
    </div>
  )
}
