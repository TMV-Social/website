import { defineType } from 'sanity'

export default defineType({
  name: 'calendlyLink',
  title: 'Calendly Link',
  type: 'object',
  fields: [
    {
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
    },
    {
      name: 'Url',
      type: 'url',
      title: 'Calendly URL',
    },
  ],
})
