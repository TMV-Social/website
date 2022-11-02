import { defineType } from 'sanity'
import { CommentIcon } from '@sanity/icons'

export default defineType({
  name: 'faqItem',
  title: 'FAQ',
  icon: CommentIcon,
  type: 'document',
  fields: [
    {
      name: 'question',
      title: 'Question',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'answer',
      title: 'Answer',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'faqCategory.name',
    },
  },
})
