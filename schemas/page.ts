import { defineType } from 'sanity'

export default defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
    },
    {
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        { type: 'hero' },
        { type: 'socialProof' },
        { type: 'callToAction' },
        { type: 'team' },
        { type: 'faq' },
        { type: 'story' },
        { type: 'painPoint' },
        { type: 'solution' },
        { type: 'logoCloud' },
      ],
    },
  ],
})
