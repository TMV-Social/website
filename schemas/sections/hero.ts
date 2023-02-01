import { defineType } from 'sanity'

export default defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  fields: [
    {
      name: 'heading',
      title: 'Heading',
      type: 'string',
    },
    {
      name: 'tagline',
      title: 'Tagline',
      type: 'string',
    },
    {
      name: 'content',
      type: 'simpleRichText',
    },
    {
      name: 'links',
      title: 'Links',
      type: 'array',
      of: [
        { type: 'internalLink' },
        { type: 'externalLink' },
        { type: 'calendlyLink' },
      ],
    },
    {
      name: 'figure',
      title: 'Figure',
      type: 'figure',
    },
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'tagline',
      media: 'figure',
    },
  },
})
