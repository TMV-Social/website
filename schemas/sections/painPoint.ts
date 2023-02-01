import { defineType } from 'sanity'

export default defineType({
  name: 'painPoint',
  title: 'Pain Point',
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
      name: 'painPoint',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'painPointItem' }],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'heading',
      subtitle: 'tagline',
    },
  },
})
