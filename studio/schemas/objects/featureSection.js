import featureItem from './featureItem';

export default {
  name: 'featureSection',
  title: 'Features',
  type: 'object',
  fields: [
    {
      name: 'features',
      title: 'Features',
      type: 'array',
      of: [{type: 'featureItem'}],
    },
  ],
};
