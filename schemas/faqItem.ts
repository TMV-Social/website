import { CommentIcon } from '@sanity/icons'
import { defineType } from 'sanity'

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
      type: 'simpleRichText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: ['consulting', 'development', 'marketing', 'pricing'],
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
