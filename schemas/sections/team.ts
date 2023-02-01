import { defineType } from 'sanity'

export default defineType({
  name: 'team',
  title: 'Team',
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
      name: 'teamMember',
      title: 'Team Member',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'author' }],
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
