import { defineType } from 'sanity'

export default defineType({
  name: 'solutionItem',
  title: 'Solution',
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
  ],
})
