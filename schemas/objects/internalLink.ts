import { defineType } from 'sanity'

export default defineType({
  name: 'internalLink',
  type: 'object',
  title: 'Internal Link',
  fields: [
    {
      name: 'linkText',
      title: 'Link Text',
      type: 'string',
    },
    {
      name: 'reference',
      type: 'reference',
      title: 'Reference',
      to: [{ type: 'page' }],
    },
  ],
})
