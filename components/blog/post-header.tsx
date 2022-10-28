import { PostProps } from '../../types'
import Avatar from './avatar'
import CoverImage from './cover-image'
import Date from './date'
import PostTitle from './post-title'

export default function PostHeader(props: PostProps) {
  const { title, coverImage, date, author, slug, excerpt } = props
  return (
    <section className="mb-8 grid-cols-2 items-center gap-10 lg:grid">
      <div className="mb-8">
        <CoverImage slug={slug} title={title} image={coverImage} priority />
      </div>
      <div className="flex flex-wrap items-center">
        <div>
          <div className="mb-4 mr-4 text-4xl font-semibold leading-tight dark:text-white lg:text-6xl">
            <PostTitle>{title}</PostTitle>
          </div>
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
