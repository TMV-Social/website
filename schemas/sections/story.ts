import { defineType } from 'sanity'

export default defineType({
  name: 'story',
  title: 'Story',
  type: 'object',
  fields: [
    {
      name: 'heading',
      title: 'Heading',
      type: 'string',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'portableText',
    },
  ],
})
