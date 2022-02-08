import Avatar from '../components/avatar';
import Date from '../components/date';
import CoverImage from '../components/cover-image';
import PostTitle from '../components/post-title';

export default function PostHeader({title, mainImage, publishedAt, author}) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="mb-4 md:mb-12 sm:mx-0 shadow-md">
        <CoverImage title={title} image={mainImage} />
      </div>
      <div className="max-w-2xl mx-auto mb-6">
        <div className="flex flex-wrap flex-row place-items-center">
          <Avatar image={author?.image} name={author?.name} />
          <div className="dark:text-slate-400">{author?.name}</div>
          <div className="dark:text-slate-400 before:content-['・']">
            <Date dateString={publishedAt} />
          </div>
        </div>
      </div>
    </>
  );
}
