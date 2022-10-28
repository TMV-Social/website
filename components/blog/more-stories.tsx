import { PostProps } from '../../types'
import PostPreview from './post-preview'

export default function MoreStories({ posts }: { posts: PostProps[] }) {
  return (
    <section>
      <h2 className="mb-8 text-6xl font-bold leading-tight tracking-tighter dark:text-gray-100 md:text-7xl">
        More Stories
      </h2>
      <div className="mb-32 grid grid-cols-1 gap-20 md:grid-cols-2 md:gap-32 lg:gap-32">
        {posts.map((post) => (
          <PostPreview
            key={post.slug}
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            slug={post.slug}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  )
}
