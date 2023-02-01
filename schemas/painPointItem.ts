import { defineType } from 'sanity'

export default defineType({
  name: 'painPointItem',
  title: 'Pain Point',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'simpleRichText',
    },
    {
      name: 'connection',
      title: 'Connection',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'solutionItem' }, { type: 'faqItem' }],
        },
      ],
    },
  ],
})
