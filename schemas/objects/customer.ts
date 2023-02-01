import { defineType } from 'sanity'

export default defineType({
  name: 'customer',
  title: 'Customer',
  type: 'object',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'figure',
    },
  ],
})
