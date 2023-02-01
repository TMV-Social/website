import { defineType } from 'sanity'

export default defineType({
  name: 'externalLink',
  type: 'object',
  title: 'External Link',
  fields: [
    {
      name: 'linkText',
      title: 'Link Text',
      type: 'string',
    },
    {
      name: 'href',
      type: 'url',
      validation: (Rule) =>
        Rule.uri({
          allowRelative: false,
          scheme: ['http', 'https', 'mailto', 'tel'],
        }),
    },
  ],
})
