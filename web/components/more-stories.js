import PostPreview from '../components/post-preview';

export default function MoreStories({posts}) {
  return (
    <section>
      <h2 className="dark:text-gray-100 mb-8 text-6xl md:text-7xl font-bold tracking-tighter leading-tight">
        More Stories
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-32 gap-20 md:gap-32 mb-32">
        {posts.map((post) => (
          <PostPreview
            key={post.slug}
            title={post.title}
            mainImage={post.mainImage}
            publishedAt={post.publishedAt}
            author={post.author}
            slug={post.slug}
            excerpt={post.excerpt}
          />
        ))}
      </div>
    </section>
  );
}
