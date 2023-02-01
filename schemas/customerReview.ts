import { defineType } from 'sanity'

export default defineType({
  name: 'customerReview',
  title: 'Customer Review',
  type: 'document',
  fields: [
    {
      name: 'content',
      title: 'Review Content',
      type: 'simpleRichText',
    },
    {
      name: 'customer',
      title: 'Customer',
      type: 'customer',
    },
  ],
  preview: {
    select: {
      title: 'customer.name',
      subtitle: 'content',
      media: 'customer.image',
    },
  },
})
