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
