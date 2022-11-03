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
      type: 'text',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['development', 'general', 'operation', 'pricing', 'sales'],
        layout: 'radio',
      },
    },
  ],
  preview: {
    select: {
      title: 'question',
      subtitle: 'category',
    },
  },
})
