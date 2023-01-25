import { ArticleJsonLd, NextSeo } from 'next-seo'

import BlogLayout from '../../components/blog/blog-layout'
import HeroPost from '../../components/blog/hero-post'
import Intro from '../../components/blog/intro'
import MoreStories from '../../components/blog/more-stories'
import Container from '../../components/container'
import { indexQuery, settingsQuery } from '../../lib/queries'
import { usePreviewSubscription } from '../../lib/sanity'
import { getClient, overlayDrafts } from '../../lib/sanity.server'

export default function Index({
  allPosts: initialAllPosts,
  preview,
  blogSettings,
}) {
  const { data: allPosts } = usePreviewSubscription(indexQuery, {
    initialData: initialAllPosts,
    enabled: preview,
  })
  const [heroPost, ...morePosts] = allPosts || []
  const { title = 'Blog.' } = blogSettings || {}

  return (
    <>
      <NextSeo
        title="Resources"
        description="TMV's Blog on MarTech, development and culture."
        canonical="https://www.tmvsocial.com/resources"
        openGraph={{
          url: 'https://www.tmvsocial.com/resources',
          title: 'Resources',
          description: "TMV's Blog on MarTech, development and culture.",
          images: [
            {
              url: '/images/campaign-creators-8F4EX4Nw1yY-unsplash.jpg',
              width: 1200,
              height: 800,
              alt: 'a person in front of a whiteboard',
              type: 'image/jpg',
            },
          ],
        }}
      />
      <ArticleJsonLd
        type="Blog"
        url="https://www.tmvsocial.com/resources"
        title="Resources"
        images={['/images/campaign-creators-8F4EX4Nw1yY-unsplash.jpg']}
        authorName="Cody W Tucker"
        description="TMV's Blog on MarTech, development and culture."
        datePublished={heroPost.date}
      />
      <BlogLayout preview={preview}>
        <Container>
          <Intro />
          {heroPost && (
            <HeroPost
              title={heroPost.title}
              coverImage={heroPost.coverImage}
              date={heroPost.date}
              author={heroPost.author}
              slug={heroPost.slug}
              excerpt={heroPost.excerpt}
            />
          )}
          {morePosts.length > 0 && <MoreStories posts={morePosts} />}
        </Container>
      </BlogLayout>
    </>
  )
}

export async function getStaticProps({ preview = false }) {
  /* check if the project id has been defined by fetching the vercel envs */
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    const allPosts = overlayDrafts(await getClient(preview).fetch(indexQuery))
    const blogSettings = await getClient(preview).fetch(settingsQuery)

    return {
      props: { allPosts, preview, blogSettings },
      // If webhooks isn't setup then attempt to re-generate in 1 minute intervals
      revalidate: process.env.SANITY_REVALIDATE_SECRET ? undefined : 60,
    }
  }

  /* when the client isn't set up */
  return {
    props: {},
    revalidate: undefined,
  }
}
