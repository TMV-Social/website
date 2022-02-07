import Image from 'next/image';
import {urlForImage} from '../lib/sanity';

export default function Avatar({name, image}) {
  return (
    <div>
      <div className="w-6 h-6 relative mr-2">
        <Image
          src={urlForImage(image).height(24).width(24).fit('crop').url()}
          layout="fill"
          placeholder="blur"
          blurDataURL={urlForImage(image).height(10).width(10).url()}
          className="rounded-full"
          alt={name}
        />
      </div>
      <div className="dark:text-gray-300">{name}</div>
    </div>
  );
}
