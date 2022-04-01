import BlogLayout from '../components/blog-layout';
import {NextSeo} from 'next-seo';
import Form from '../components/form';
import Image from 'next/image';

export default function Contact() {
  return (
    <BlogLayout>
      <NextSeo
        title="Contact - TMV - Social"
        description="This example uses more of the available config options."
        canonical="https://www.canonical.ie/"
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
              layout="fill"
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
    </BlogLayout>
  );
}
