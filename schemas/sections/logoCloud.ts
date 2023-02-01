import { defineType } from 'sanity'

export default defineType({
  name: 'logoCloud',
  title: 'Logo Cloud',
  type: 'object',
  fields: [
    {
      name: 'heading',
      title: 'Heading',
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
      name: 'image',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'figure' }],
        },
      ],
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
