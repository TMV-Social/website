import Head from 'next/head';
import Container from '../../components/container';
import HeroPost from '../../components/hero-post';
import Intro from '../../components/intro';
import BlogLayout from '../../components/blog-layout';
import {indexQuery} from '../../lib/queries';
import {getClient, overlayDrafts} from '../../lib/sanity.server';
import dynamic from 'next/dynamic';

const MoreStories = dynamic(() => import('../../components/more-stories'));

export default function Index({allPosts, preview}) {
  const heroPost = allPosts[0];
  const morePosts = allPosts.slice(1);
  return (
    <>
      <BlogLayout preview={preview}>
        <Head>
          <title>Blog | TMV Social </title>
        </Head>
        <Container>
          <Intro />
          {heroPost && (
            <HeroPost
              title={heroPost.title}
              mainImage={heroPost.mainImage}
              publishedAt={heroPost.publishedAt}
              author={heroPost.author}
              slug={heroPost.slug}
              excerpt={heroPost.excerpt}
            />
          )}
          {morePosts.length > 0 && <MoreStories posts={morePosts} />}
        </Container>
      </BlogLayout>
    </>
  );
}

export async function getStaticProps({preview = false}) {
  const allPosts = overlayDrafts(await getClient(preview).fetch(indexQuery));
  return {
    props: {allPosts, preview},
    revalidate: 30,
  };
}
