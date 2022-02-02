import Image from 'next/image';
import {urlForImage} from '../lib/sanity';

export default function Avatar({name, image}) {
  return (
    <div className="flex items-center">
      <div className="w-12 h-12 relative mr-4">
        <Image
          src={urlForImage(image).height(96).width(96).fit('crop').url()}
          layout="fill"
          placeholder="blur"
          blurDataURL={urlForImage(image).height(10).width(10).url()}
          className="rounded-full"
          alt={name}
        />
      </div>
      <div className="dark:text-gray-300 text-xl font-bold">{name}</div>
    </div>
  );
}
