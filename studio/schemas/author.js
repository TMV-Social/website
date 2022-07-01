import {isUniqueAcrossAllDocuments} from '../lib/isUniqueAcrossAllDocuments';
import portableText from './objects/portableText';

export default {
  name: 'author',
  title: 'Author',
  type: 'document',
  fieldsets: [
    {
      name: 'links',
      title: 'Links',
      options: {collapsible: true},
    },
  ],
  fields: [
    {
      name: 'name',
      title: "Author's Name",
      type: 'string',
      required: 'true',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      required: 'true',
      description: 'firstname-lastname.',
      options: {
        source: 'name',
        maxLength: 200,
        isUnique: isUniqueAcrossAllDocuments,
        slugify: (input) => input.toLowerCase().replace(/\s+/g, '-').slice(0, 200),
      },
    },
    {
      name: 'bio',
      title: 'Bio',
      type: 'simplePortableText',
    },
    {
      title: "Author's URL",
      name: 'url',
      type: 'url',
      description: 'https://example.com/',
      fieldset: 'links',
      validation: (Rule) =>
        Rule.uri({
          scheme: ['http', 'https', 'mailto', 'tel'],
        }),
    },
    {
      title: 'Twitter',
      name: 'twitter',
      type: 'string',
      description: '@Twitter',
      fieldset: 'links',
    },
    {
      title: 'Instagram',
      name: 'instagram',
      type: 'string',
      description: '@Instagram',
      fieldset: 'links',
    },
    {
      title: 'Facebook',
      name: 'facebook',
      type: 'string',
      description: 'Profile or page name.',
      fieldset: 'links',
    },
    {
      name: 'image',
      title: "Author's Image",
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'altText',
          title: 'Alternative Text',
          description: 'Important for SEO and Accessibility.',
          type: 'string',
        },
      ],
    },
  ],
};
