import {isUniqueAcrossAllDocuments} from '../lib/isUniqueAcrossAllDocuments';

export default {
  name: 'post',
  title: 'Post',
  type: 'document',
  fieldsets: [
    {
      name: 'detail',
      title: 'Post Details',
      options: {
        columns: 2, // Defines a grid for the fields and how many columns it should have
      },
    },
  ],
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'body',
      title: 'Body',
      type: 'portableText',
    },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      fieldset: 'detail',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      required: 'true',
      fieldset: 'detail',
      options: {
        source: 'name',
        maxLength: 200,
        isUnique: isUniqueAcrossAllDocuments,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
      },
    },
    {
      name: 'author',
      title: 'Author',
      type: 'array',
      fieldset: 'detail',
      of: [{type: 'reference', to: {type: 'author'}}],
    },
    {
      name: 'categories',
      title: 'Categories',
      type: 'array',
      fieldset: 'detail',
      of: [{type: 'reference', to: {type: 'category'}}],
    },
    {
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection;
      return Object.assign({}, selection, {
        subtitle: author && `by ${author}`,
      });
    },
  },
};
