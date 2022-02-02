import Avatar from '../components/avatar';
import Date from '../components/date';
import CoverImage from './cover-image';
import Link from 'next/link';

export default function PostPreview({title, mainImage, publishedAt, excerpt, author, slug}) {
  return (
    <div>
      <div className="mb-5">
        <CoverImage slug={slug} title={title} image={mainImage} />
      </div>
      <h3 className="dark:text-white text-3xl mb-3 leading-snug font-semibold">
        <Link href={`/${slug}`}>
          <a className="hover:underline">{title}</a>
        </Link>
      </h3>
      <div className="dark:text-gray-400 text-lg mb-4">
        <Date dateString={publishedAt} />
      </div>
      <p className="dark:text-slate-200 text-lg leading-relaxed mb-4">{excerpt}</p>
    </div>
  );
}
