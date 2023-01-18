/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */
import { PortableText } from '@portabletext/react'

export default function PostBody({ content }) {
  return (
    <div
      className={
        'prose prose-zinc mx-auto max-w-3xl prose-a:text-blue-600 hover:prose-a:text-blue-500 prose-img:rounded-md dark:prose-invert md:prose-lg lg:prose-xl'
      }
    >
      <PortableText value={content} />
    </div>
  )
}
