import cn from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import {urlForImage} from '../lib/sanity';

export default function CoverImage({title, slug, image: source}) {
  const image = source ? (
    <Image
      layout="responsive"
      placeholder="blur"
      blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAQAAAAnOwc2AAAAEUlEQVR42mNk+M+AARiHsiAAcCIKAYwFoQ8AAAAASUVORK5CYII"
      width={960}
      height={480}
      alt={`Cover Image for ${title}`}
      src={urlForImage(source).height(1000).width(2000).url()}
      className={cn('shadow-small', {
        'hover:shadow-medium transition-shadow duration-200': slug,
      })}
    />
  ) : (
    <div style={{paddingTop: '50%', backgroundColor: '#ddd'}} />
  );

  return (
    <div className="sm:mx-0">
      {slug ? (
        <Link href={`/blog/${slug}`}>
          <a aria-label={title}>{image}</a>
        </Link>
      ) : (
        image
      )}
    </div>
  );
}
