import { defineType } from 'sanity'

export default defineType({
  name: 'callToAction',
  title: 'Call to Action',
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
      validation: (Rule) => Rule.max(2).warning('Max of 2 links'),
      of: [
        { type: 'externalLink' },
        { type: 'internalLink' },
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
