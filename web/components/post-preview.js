import Date from '../components/date';
import CoverImage from './cover-image';
import Link from 'next/link';
import Avatar from '../components/avatar';

export default function PostPreview({title, mainImage, publishedAt, slug, author}) {
  return (
    <Link href={`/${slug}`}>
      <a aria-label={title}>
        <div className="dark:bg-gradient-to-tr from-black via-zinc-800 to-zinc-900 rounded-md pb-6 shadow hover:shadow-xl">
          <div className="mb-3">
            <CoverImage title={title} image={mainImage} />
          </div>
          <h3 className="dark:text-white text-2xl mx-4 mb-2 leading-tight font-semibold">
            {title}
          </h3>
          <div className="flex flex-wrap flex-row place-items-center mx-4">
            <Avatar image={author?.image} name={author?.name} />
            <div className="dark:text-gray-300">{author?.name}</div>
            <div className="dark:text-gray-300 before:content-['・']">
              <Date dateString={publishedAt} />
            </div>
          </div>
        </div>
      </a>
    </Link>
  );
}
