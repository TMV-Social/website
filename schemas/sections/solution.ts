import { defineType } from 'sanity'

export default defineType({
  name: 'solution',
  title: 'Solution',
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
      name: 'solution',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'solutionItem' }],
        },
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
    },
  },
})
