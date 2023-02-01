import { defineType } from 'sanity'

export default defineType({
  name: 'faq',
  title: 'Faq',
  type: 'object',
  fields: [
    {
      name: 'heading',
      title: 'Heading',
      type: 'string',
    },
    {
      name: 'faqItem',
      title: 'FAQs',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'faqItem' }],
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
