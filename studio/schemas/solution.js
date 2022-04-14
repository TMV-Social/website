export default {
  name: 'solution',
  title: 'Solutions',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'content',
      type: 'array',
      title: 'Page sections',
      of: [{type: 'hero'}, {type: 'featureSection'}, {type: 'cta'}],
    },
  ],
};
