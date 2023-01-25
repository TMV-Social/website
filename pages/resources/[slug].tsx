import ErrorPage from 'next/error'
import { useRouter } from 'next/router'
import { ArticleJsonLd, NextSeo } from 'next-seo'

import BlogLayout from '../../components/blog/blog-layout'
import Header from '../../components/blog/header'
import MoreStories from '../../components/blog/more-stories'
import PostBody from '../../components/blog/post-body'
import PostHeader from '../../components/blog/post-header'
import PostTitle from '../../components/blog/post-title'
import SectionSeparator from '../../components/blog/section-separator'
import Container from '../../components/container'
import { postQuery, postSlugsQuery, settingsQuery } from '../../lib/queries'
import { urlForImage, usePreviewSubscription } from '../../lib/sanity'
import { getClient, overlayDrafts } from '../../lib/sanity.server'
import { PostProps } from '../../types'

interface Props {
  data: { post: PostProps; morePosts: any }
  preview: any
  blogSettings: any
}

export default function Post(props: Props) {
  const { data: initialData, preview, blogSettings } = props
  const router = useRouter()

  const slug = initialData?.post?.slug
  const { data } = usePreviewSubscription(postQuery, {
    params: { slug },
    initialData: initialData,
    enabled: preview && !!slug,
  })
  const { post, morePosts } = data || {}
  const { title = 'Blog.' } = blogSettings || {}

  if (!router.isFallback && !slug) {
    return <ErrorPage statusCode={404} />
  }

  return (
    <BlogLayout preview={preview}>
      <Container>
        <Header />
        {router.isFallback ? (
          <PostTitle>Loading…</PostTitle>
        ) : (
          <>
            <article>
              <NextSeo
                title={post.title}
                description={post.excerpt}
                canonical={`https://www.tmvsocial.com/resources/${post.slug}`}
                openGraph={{
                  title: `${post.title}`,
                  description: `${post.excerpt}`,
                  url: `https://www.tmvsocial.com/resources/${post.slug}`,
                  type: 'article',
                  article: {
                    publishedTime: `${post.date}`,
                    modifiedTime: `${post.date}`,
                  },
                  images: [
                    {
                      url: `${urlForImage(post.coverImage)
                        .width(1200)
                        .height(627)
                        .fit('crop')
                        .url()}`,
                      width: 1200,
                      height: 627,
                      alt: `Photo of ${post.title}`,
                      type: 'image/webp',
                    },
                  ],
                }}
              />
              <ArticleJsonLd
                url={`https://www.tmvsocial.com/resources/${post.slug}`}
                title={post.title}
                images={[
                  `${urlForImage(post.coverImage)
                    .width(1200)
                    .height(627)
                    .fit('crop')
                    .url()}`,
                ]}
                datePublished={post.date}
                dateModified={post.date}
                authorName={post.author}
                publisherName="TMV Social"
                description={post.excerpt}
              />

              <PostHeader
                title={post.title}
                coverImage={post.coverImage}
                date={post.date}
                author={post.author}
                excerpt={post.excerpt}
              />
              <PostBody content={post.content} />
            </article>
            <SectionSeparator />
            {morePosts.length > 0 && <MoreStories posts={morePosts} />}
          </>
        )}
      </Container>
    </BlogLayout>
  )
}

export async function getStaticProps({ params, preview = false }) {
  const { post, morePosts } = await getClient(preview).fetch(postQuery, {
    slug: params.slug,
  })
  const blogSettings = await getClient(preview).fetch(settingsQuery)

  return {
    props: {
      preview,
      data: {
        post,
        morePosts: overlayDrafts(morePosts),
      },
      blogSettings,
    },
    // If webhooks isn't setup then attempt to re-generate in 1 minute intervals
    revalidate: process.env.SANITY_REVALIDATE_SECRET ? undefined : 60,
  }
}

export async function getStaticPaths() {
  const paths = await getClient(false).fetch(postSlugsQuery)
  return {
    paths: paths.map((slug: String) => ({ params: { slug } })),
    fallback: true,
  }
}
