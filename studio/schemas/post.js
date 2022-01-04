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
      name: 'content',
      title: 'Content',
      type: 'portableText',
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'string',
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
        source: 'title',
        maxLength: 200,
        isUnique: isUniqueAcrossAllDocuments,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
      },
    },
    {
      name: 'author',
      title: 'Author',
      type: 'reference',
      to: {type: 'author'},
      fieldset: 'detail',
    },
    {
      name: 'categories',
      title: 'Categories',
      type: 'reference',
      to: {type: 'category'},
      fieldset: 'detail',
    },
    {
      name: 'mainImage',
      title: 'Main Image',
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
