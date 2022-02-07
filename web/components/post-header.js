import Avatar from '../components/avatar';
import Date from '../components/date';
import CoverImage from '../components/cover-image';
import PostTitle from '../components/post-title';

export default function PostHeader({title, mainImage, publishedAt, author}) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="mb-8 md:mb-16 sm:mx-0 shadow-md">
        <CoverImage title={title} image={mainImage} />
      </div>
      <div className="max-w-2xl mx-auto pb-8">
        <div className="flex flex-wrap flex-row place-items-center">
          <Avatar image={author?.image} name={author?.name} />
          <div className="dark:text-gray-300">{author?.name}</div>
          <div className="dark:text-gray-300 before:content-['・']">
            <Date dateString={publishedAt} />
          </div>
        </div>
      </div>
    </>
  );
}
