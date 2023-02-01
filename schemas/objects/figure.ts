import { defineType } from 'sanity'

export default defineType({
  name: 'figure',
  title: 'Figure',
  type: 'image',
  options: { hotspot: true },
  fields: [
    {
      name: 'caption',
      title: 'Caption',
      type: 'string',
      options: {
        isHighlighted: true, // <-- make this field easily accessible
      },
    },
  ],
})
