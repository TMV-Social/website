import Container from '../../components/container';
import HeroPost from '../../components/hero-post';
import Intro from '../../components/intro';
import BlogLayout from '../../components/blog-layout';
import {indexQuery} from '../../lib/queries';
import {getClient, overlayDrafts} from '../../lib/sanity.server';
import dynamic from 'next/dynamic';
import {NextSeo, ArticleJsonLd} from 'next-seo';

const MoreStories = dynamic(() => import('../../components/more-stories'));

export default function Index({allPosts, preview}) {
  const heroPost = allPosts[0];
  const morePosts = allPosts.slice(1);
  return (
    <>
      <NextSeo
        title="Blog"
        description="TMV's Blog on MarTech, development and culture."
        canonical="https://tmvsocial.com/blog"
        openGraph={{
          url: 'https://tmvsocial.com/blog',
          title: 'Blog',
          description: "TMV's Blog on MarTech, development and culture.",
          images: [
            {
              url: '/images/campaign-creators-8F4EX4Nw1yY-unsplash.jpg',
              width: 1200,
              height: 800,
              alt: 'image of a person infront of a whiteboard',
              type: 'image/jpg',
            },
          ],
        }}
      />
      <ArticleJsonLd
        type="Blog"
        url="https://tmvsocial.com/blog"
        title="Blog"
        images={['/images/campaign-creators-8F4EX4Nw1yY-unsplash.jpg']}
        authorName="Cody W Tucker"
        description="TMV's Blog on MarTech, development and culture."
        datePublished={heroPost.publishedAt}
      />
      <BlogLayout preview={preview}>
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
