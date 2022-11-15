import Head from 'next/head'
import Image from 'next/image'
import { LocalBusinessJsonLd, NextSeo } from 'next-seo'

import Footer from '../components/footer'
import Form from '../components/form'
import Testimony from '../components/sections/Testimonies'

export default function Contact() {
  return (
    <>
      <Head>
        <meta property="og:type" content="business.business" key="type" />
        <meta
          property="business:contact_data:street_address"
          content="5400 Coal Chute Rd"
          key="street_address"
        />
        <meta
          property="business:contact_data:locality"
          content="Kearney"
          key="locality"
        />
        <meta
          property="business:contact_data:region"
          content="NE"
          key="region"
        />
        <meta
          property="business:contact_data:postal_code"
          content="68847"
          key="postal_code"
        />
        <meta
          property="business:contact_data:country_name"
          content="United States"
          key="country_name"
        />
      </Head>
      <NextSeo
        title="Contact US"
        description="TMV is here to help. Contact sales or tech support via phone or email. Fill out the discovery form for a call-back to start a project."
        canonical="https://www.tmvsocial.com/contact"
        openGraph={{
          url: 'https://www.tmvsocial.com/contact',
          title: 'Contact US',
          description:
            'We are here to help. Contact sales and tech support via phone or email. Fill out the discovery form for a call-back to start a project.',
          images: [
            {
              url: '/headway-5QgIuuBxKwM-unsplash.jpg',
              width: 1200,
              height: 800,
              alt: 'image of a person gesturing infront of computer',
              type: 'image/jpg',
            },
            { url: '/campaign-creators-8F4EX4Nw1yY-unsplash.jpg' },
            { url: '/kaleidico-26MJGnCM0Wc-unsplash.jpg' },
          ],
        }}
      />
      <LocalBusinessJsonLd
        type="LocalBusiness"
        id="https://tmvsocial.com/"
        name="TMV Social"
        description="MarTech and Full Stack Web Developers"
        url="https://www.tmvsocial.com/contact"
        telephone="+13082242800"
        priceRange="$$$$$"
        address={{
          streetAddress: '5400 Coal Chute Rd',
          addressLocality: 'Kearney',
          addressRegion: 'NE',
          postalCode: '68847',
          addressCountry: 'US',
        }}
        geo={{
          latitude: '40.699604',
          longitude: '-99.010313',
        }}
        images={[
          '/headway-5QgIuuBxKwM-unsplash.jpg',
          '/campaign-creators-8F4EX4Nw1yY-unsplash.jpg',
          '/kaleidico-26MJGnCM0Wc-unsplash.jpg',
        ]}
        sameAs={[
          'https://www.facebook.com/TMVSocial',
          'https://www.instagram.com/codywtucker/',
          'https://www.linkedin.com/company/tmv-social',
          'https://twitter.com/tmvsocial',
          'https://www.pinterest.com/TMV_Social',
          'https://www.youtube.com/channel/UCtxV71Em_Bu9YYTVap-N_vA',
          'https://maps.google.com/?cid=11293463233304598960',
        ]}
        openingHours={[
          {
            opens: '09:00',
            closes: '17:00',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          },
        ]}
        rating={{
          ratingValue: '5',
          ratingCount: '2',
        }}
        review={[
          {
            author: 'Mariah Brunz',
            datePublished: '2020-05-04',
            name: 'Digital Marketing Services',
            reviewBody:
              'TMV has an extremely detail-oriented support system for digital marketing services. I love bouncing ideas and going to them for the most updated analytics and marketing tools. I have been highly impressed by their business setup.',
            reviewRating: {
              bestRating: '5',
              worstRating: '1',
              reviewAspect: 'Services',
              ratingValue: '5',
            },
          },
          {
            author: 'Victor Jenkins',
            datePublished: '2020-06-15',
            name: 'Digital Marketers',
            reviewBody:
              'There was none of the smarmy, unprofessional conduct we as digital marketers often exhibit. I found them engaging, knowledgeable, and open to suggestions before giving me advice.',
            reviewRating: {
              bestRating: '5',
              worstRating: '1',
              reviewAspect: 'Services',
              ratingValue: '5',
            },
          },
        ]}
        areaServed={[
          {
            geoMidpoint: {
              latitude: '40.699604',
              longitude: '-99.010313',
            },
            geoRadius: '160934',
          },
        ]}
      />
      <>
        <div className="relative dark:bg-zinc-900">
          <div className="lg:absolute lg:inset-0">
            <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
              <Image
                className="h-56 w-full object-cover lg:absolute lg:h-full"
                src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1567&q=80"
                alt="Image of office"
                width={1567}
                height={1175}
                priority
                placeholder="blur"
                blurDataURL="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=10&q=80"
              />
            </div>
          </div>
          <div className="relative py-16 px-4 sm:py-24 sm:px-6 lg:mx-auto lg:grid lg:max-w-7xl lg:grid-cols-2 lg:px-8 lg:py-32">
            <div className="lg:pr-8">
              <div className="mx-auto max-w-md sm:max-w-lg lg:mx-0">
                <h1 className="text-3xl font-extrabold tracking-tight dark:text-white sm:text-4xl">
                  Let&apos;s work together
                </h1>
                <p className="mt-4 text-lg text-gray-500 dark:text-gray-400 sm:mt-3">
                  We&apos;d love to hear from you! Send us a message using the
                  form, or email us.
                </p>
                <Form />
                <hr className="border-accent-2 mt-16 dark:border-zinc-700" />
              </div>
            </div>
          </div>
        </div>
        <div className="bg-indigo-700">
          <div className="mx-auto max-w-7xl py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
            <div className="divide-y-2 divide-gray-200">
              <div className="lg:grid lg:grid-cols-3 lg:gap-8">
                <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                  Get in touch
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:col-span-2 lg:mt-0">
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl md:font-extrabold">
                      Sales Questions
                    </h3>
                    <dl className="mt-2 text-base text-gray-300">
                      <div>
                        <dt className="sr-only">Email</dt>
                        <dd>info@tmvsocial.com</dd>
                      </div>
                      <div className="mt-1">
                        <dt className="sr-only">Phone number</dt>
                        <dd>
                          <a href="tel:13082242800">+1 (308) 224 2800</a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-2xl md:font-extrabold">
                      Technical Support
                    </h3>
                    <dl className="mt-2 text-base text-gray-300">
                      <div>
                        <dt className="sr-only">Email</dt>
                        <dd>support@tmvsocial.com</dd>
                      </div>
                      <div className="mt-1">
                        <dt className="sr-only">Phone number</dt>
                        <dd>
                          <a href="tel:13082242800">+1 (308) 224 2800</a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
              <div className="mt-16 pt-16 lg:grid lg:grid-cols-3 lg:gap-8">
                <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                  Locations
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 lg:col-span-2 lg:mt-0">
                  <div>
                    <h3 className="text-lg font-medium leading-6 text-white">
                      Nebraksa
                    </h3>
                    <div className="mt-2 text-base text-gray-300">
                      <p>5400 Coal Chute Rd</p>
                      <p className="mt-1">Kearney, NE 68847</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Testimony />
        <Footer />
      </>
    </>
  )
}
