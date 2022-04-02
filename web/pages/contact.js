import BlogLayout from '../components/blog-layout';
import {NextSeo} from 'next-seo';
import Form from '../components/form';
import Image from 'next/image';
import {MailIcon, PhoneIcon} from '@heroicons/react/outline';

export default function Contact() {
  return (
    <BlogLayout>
      <NextSeo
        title="Contact"
        description="This example uses more of the available config options."
        canonical="https://tmvsocial.com/contact"
        openGraph={{
          url: 'https://www.url.ie/a',
          title: 'Open Graph Title ',
          description: 'Open Graph Description',
          images: [
            {
              url: 'https://www.example.ie/og-image-01.jpg',
              width: 800,
              height: 600,
              alt: 'Og Image Alt',
              type: 'image/jpeg',
            },
            {
              url: 'https://www.example.ie/og-image-02.jpg',
              width: 900,
              height: 800,
              alt: 'Og Image Alt Second',
              type: 'image/jpeg',
            },
            {url: 'https://www.example.ie/og-image-03.jpg'},
            {url: 'https://www.example.ie/og-image-04.jpg'},
          ],
          site_name: 'SiteName',
        }}
        twitter={{
          handle: '@handle',
          site: '@site',
          cardType: 'summary_large_image',
        }}
      />
      <div className="dark:bg-zinc-900 relative">
        <div className="lg:absolute lg:inset-0">
          <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
            <Image
              className="h-56 w-full object-cover lg:absolute lg:h-full"
              src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1567&q=80"
              alt=""
              layout="raw"
              width={1567}
              height={1175}
              priority
            />
          </div>
        </div>
        <div className="relative py-16 px-4 sm:py-24 sm:px-6 lg:px-8 lg:max-w-7xl lg:mx-auto lg:py-32 lg:grid lg:grid-cols-2">
          <div className="lg:pr-8">
            <div className="max-w-md mx-auto sm:max-w-lg lg:mx-0">
              <h2 className="dark:text-white text-3xl font-extrabold tracking-tight sm:text-4xl">
                Let&apos;s work together
              </h2>
              <p className="mt-4 text-lg dark:text-gray-400 text-gray-500 sm:mt-3">
                We&apos;d love to hear from you! Send us a message using the form, or email us.
              </p>
              <Form />
              <hr className="dark:border-zinc-700 border-accent-2 mt-16" />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-indigo-700">
        <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-lg mx-auto md:max-w-none md:grid md:grid-cols-2 md:gap-8">
            <div>
              <h2 className="text-2xl font-extrabold sm:text-3xl text-white">Sales</h2>
              <div className="mt-3">
                <p className="text-lg text-gray-300">
                  Nullam risus blandit ac aliquam justo ipsum. Quam mauris volutpat massa dictumst
                  amet. Sapien tortor lacus arcu.
                </p>
              </div>
              <div className="mt-9">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <PhoneIcon className="h-6 w-6 text-gray-300" aria-hidden="true" />
                  </div>
                  <div className="ml-3 text-base text-gray-300">
                    <p>+1 (555) 123 4567</p>
                    <p className="mt-1">Mon-Fri 8am to 6pm PST</p>
                  </div>
                </div>
                <div className="mt-6 flex">
                  <div className="flex-shrink-0">
                    <MailIcon className="h-6 w-6 text-gray-300" aria-hidden="true" />
                  </div>
                  <div className="ml-3 text-base text-gray-300">
                    <p>info@tmvsocial.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12 sm:mt-16 md:mt-0">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Technical Support
              </h2>
              <div className="mt-3">
                <p className="text-lg text-gray-300">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni, repellat error
                  corporis doloribus similique, voluptatibus numquam quam, quae officiis facilis.
                </p>
              </div>
              <div className="mt-9">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <PhoneIcon className="h-6 w-6 text-gray-300" aria-hidden="true" />
                  </div>
                  <div className="ml-3 text-base text-gray-300">
                    <p>+1 (555) 123 4567</p>
                    <p className="mt-1">Mon-Fri 8am to 6pm PST</p>
                  </div>
                </div>
                <div className="mt-6 flex">
                  <div className="flex-shrink-0">
                    <MailIcon className="h-6 w-6 text-gray-300" aria-hidden="true" />
                  </div>
                  <div className="ml-3 text-base text-gray-300">
                    <p>support@tmvsocial.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BlogLayout>
  );
}
