import Avatar from '../components/avatar';
import Date from '../components/date';
import CoverImage from '../components/cover-image';
import Link from 'next/link';

export default function HeroPost({title, mainImage, publishedAt, excerpt, author, slug}) {
  return (
    <section>
      <div className="mb-8 md:mb-16">
        <CoverImage slug={slug} title={title} image={mainImage} />
      </div>
      <div className="md:grid md:grid-cols-2 md:col-gap-16 lg:col-gap-8 mb-20 md:mb-28">
        <div>
          <h3 className="dark:text-white mb-4 mr-4 text-4xl lg:text-6xl leading-tight font-semibold">
            <Link href={`/${slug}`}>
              <a className="hover:underline">{title}</a>
            </Link>
          </h3>
          <div className="dark:text-gray-400 mb-4 md:mb-0 text-md">
            {/* <Avatar name={author?.name} image={author?.image} /> */}
            <Date dateString={publishedAt} />
          </div>
        </div>
        <div>
          <p className="dark:text-slate-500 text-lg leading-relaxed mb-4">{excerpt}</p>
        </div>
      </div>
    </section>
  );
}
