export default {
  name: 'project',
  title: 'Projects',
  type: 'document',
  fieldsets: [
    {
      name: 'detail',
      title: 'Project Details',
      options: {
        columns: 2,
      },
    },
    {
      name: 'publishDetail',
      title: 'Publish Details',
      options: {
        columns: 2,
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
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      fieldset: 'publishDetail',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
    {
      name: 'publishedAt',
      title: 'Published at',
      type: 'datetime',
      fieldset: 'publishDetail',
    },
    {
      name: 'body',
      title: 'Body',
      type: 'portableText',
    },
    {
      name: 'startedAt',
      title: 'Started at',
      type: 'datetime',
      fieldset: 'detail',
    },
    {
      name: 'endedAt',
      title: 'Ended at',
      type: 'datetime',
      fieldset: 'detail',
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      rows: 5,
    },
    {
      name: 'mainImage',
      title: 'Main image',
      type: 'figure',
    },
    {
      name: 'categories',
      title: 'Categories',
      type: 'array',
      fieldset: 'detail',
      of: [{type: 'reference', to: {type: 'category'}}],
    },
    {
      name: 'relatedProjects',
      title: 'Related projects',
      type: 'array',
      fieldset: 'detail',
      of: [{type: 'reference', to: {type: 'project'}}],
    },
  ],
  preview: {
    select: {
      title: 'title',
      publishedAt: 'publishedAt',
      slug: 'slug',
      media: 'mainImage',
    },
  },
};
