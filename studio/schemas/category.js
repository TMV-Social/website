import {isUniqueAcrossAllDocuments} from '../lib/isUniqueAcrossAllDocuments';

export default {
  name: 'category',
  title: 'Category',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      required: 'true',
      options: {
        source: 'title',
        maxLength: 200,
        isUnique: isUniqueAcrossAllDocuments,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
      },
    },
    {
      name: 'description',
      title: 'Description',
      type: 'text',
    },
  ],
};
