import Link from 'next/link'

import { PostProps } from '../../types'
import Avatar from './avatar'
import CoverImage from './cover-image'
import Date from './date'
import PostTitle from './post-title'

export default function HeroPost(props: PostProps) {
  const { title, coverImage, date, excerpt, author, slug } = props
  return (
    <section className="mb-20 grid-cols-2 items-center gap-10 md:mb-28 lg:grid">
      <div className="mb-8 shadow-md transition-shadow hover:shadow-medium dark:hover:shadow-zinc-800">
        <CoverImage slug={slug} title={title} image={coverImage} priority />
      </div>
      <div className="flex flex-wrap items-center">
        <div>
          <h3 className="mb-4 mr-4 text-4xl font-semibold leading-tight dark:text-white lg:text-6xl">
            <Link href={`/resources/${slug}`} className="hover:underline">
              <PostTitle>{title}</PostTitle>
            </Link>
          </h3>
          <div className="mb-4 flex flex-wrap gap-1">
            <Avatar name={author.name} picture={author.picture} />
            <div className="before:content-['・'] dark:text-gray-400">
              <Date dateString={date} />
            </div>
          </div>
        </div>
        <div>
          <p className="mb-4 text-lg leading-relaxed dark:text-gray-200">
            {excerpt}
          </p>
        </div>
      </div>
    </section>
  )
}
