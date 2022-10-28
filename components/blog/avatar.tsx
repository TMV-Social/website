import Image from 'next/image'

import { urlForImage } from '../../lib/sanity'
import { AuthorProps } from '../../types'

export default function Avatar(props: AuthorProps) {
  const { name, picture } = props
  return (
    <div className="flex place-items-center">
      <div className="relative mr-2 h-6 w-6">
        <Image
          src={urlForImage(picture).height(24).width(24).fit('crop').url()}
          className="rounded-full"
          height={24}
          width={24}
          alt={name}
        />
      </div>
      <div className="dark:text-gray-300">{name}</div>
    </div>
  )
}
