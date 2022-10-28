import Link from 'next/link'

import { PostProps } from '../../types'
import Avatar from './avatar'
import CoverImage from './cover-image'
import Date from './date'

export default function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
}: PostProps) {
  return (
    <div className="rounded-md from-zinc-900 to-slate-900 pb-6 shadow-small ring-2 ring-gray-100 transition-shadow duration-200 hover:shadow-medium dark:bg-gradient-to-r dark:ring-2 dark:ring-white/10 dark:hover:shadow-zinc-800">
      <div className="mb-3">
        <CoverImage
          slug={slug}
          title={title}
          image={coverImage}
          priority={false}
        />
      </div>
      <h3 className="mx-4 mb-4 text-2xl font-medium leading-tight dark:text-slate-50">
        <Link href={`/resources/${slug}`} className="hover:underline">
          {title}
        </Link>
      </h3>
      <div className="mx-4 flex flex-wrap gap-1">
        <Avatar name={author?.name} picture={author?.picture} />
        <div className="before:content-['・'] dark:text-gray-400">
          <Date dateString={date} />
        </div>
      </div>
      <div>
        <p className="mx-4 mt-4 text-lg leading-relaxed dark:text-gray-300">
          {excerpt}
        </p>
      </div>
    </div>
  )
}
