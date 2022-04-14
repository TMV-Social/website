import Head from 'next/head';
import {useRouter} from 'next/router';
import ErrorPage from 'next/error';
import Container from '../../components/container';
import PostBody from '../../components/post-body';
import BlogHeader from '../../components/blog-header';
import PostHeader from '../../components/post-header';
import SectionSeparator from '../../components/section-separator';
import BlogLayout from '../../components/blog-layout';
import PostTitle from '../../components/post-title';
import {postQuery, postSlugsQuery} from '../../lib/queries';
import {urlForImage, usePreviewSubscription} from '../../lib/sanity';
import {sanityClient, getClient, overlayDrafts} from '../../lib/sanity.server';
import dynamic from 'next/dynamic';
import {NextSeo, ArticleJsonLd} from 'next-seo';

const MoreStories = dynamic(() => import('../../components/more-stories'));

export default function Post({data = {}, preview}) {
  const router = useRouter();

  const slug = data?.post?.slug;
  const {
    data: {post, morePosts},
  } = usePreviewSubscription(postQuery, {
    params: {slug},
    initialData: data,
    enabled: preview && slug,
  });

  if (!router.isFallback && !slug) {
    return <ErrorPage statusCode={404} />;
  }

  return (
    <BlogLayout preview={preview}>
      <Container>
        <BlogHeader />
        {router.isFallback ? (
          <PostTitle>Loading…</PostTitle>
        ) : (
          <>
            <article>
              <Head>
                <title>{post.title} | TMV Social</title>
                <NextSeo
                  title="Using More of Config"
                  description="This example uses more of the available config options."
                  canonical={post.title}
                  openGraph={{
                    url: 'https://www.url.ie/a',
                    title: 'Open Graph Title',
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
                  }}
                />
                <ArticleJsonLd
                  url="https://example.com/article"
                  title="Article headline"
                  images={[
                    'https://example.com/photos/1x1/photo.jpg',
                    'https://example.com/photos/4x3/photo.jpg',
                    'https://example.com/photos/16x9/photo.jpg',
                  ]}
                  datePublished="2015-02-05T08:00:00+08:00"
                  dateModified="2015-02-05T09:00:00+08:00"
                  authorName={['Jane Blogs', 'Mary Stone']}
                  publisherName="Gary Meehan"
                  publisherLogo="https://www.example.com/photos/logo.jpg"
                  description="This is a mighty good description of this article."
                />
                {post.mainImage && (
                  <meta
                    key="ogImage"
                    property="og:image"
                    content={urlForImage(post.mainImage)
                      .width(1200)
                      .height(627)
                      .fit('crop')
                      .url()}
                  />
                )}
              </Head>
              <PostHeader
                title={post.title}
                mainImage={post.mainImage}
                publishedAt={post.publishedAt}
                author={post.author}
              />
              <PostBody content={post.content} />
            </article>
            <SectionSeparator />
            {morePosts.length > 0 && <MoreStories posts={morePosts} />}
          </>
        )}
      </Container>
    </BlogLayout>
  );
}

export async function getStaticProps({params, preview = false}) {
  const {post, morePosts} = await getClient(preview).fetch(postQuery, {
    slug: params.slug,
  });

  return {
    props: {
      preview,
      data: {
        post,
        morePosts: overlayDrafts(morePosts),
      },
    },
    revalidate: 30,
  };
}

export async function getStaticPaths() {
  const paths = await sanityClient.fetch(postSlugsQuery);
  return {
    paths: paths.map((slug) => ({params: {slug}})),
    fallback: true,
  };
}
