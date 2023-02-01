import { LaunchIcon, LinkIcon } from '@sanity/icons'
import { defineType } from 'sanity'

export default defineType({
  name: 'simpleRichText',
  title: 'Text',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [],
      lists: [],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Emphasis', value: 'em' },
          { title: 'Underline', value: 'underline' },
        ],
        annotations: [
          //this is our external link object which we override from the default by defining it
          {
            name: 'link',
            type: 'object',
            title: 'External Link',
            icon: LaunchIcon,
            fields: [
              {
                name: 'href',
                type: 'url',
                validation: (Rule) =>
                  Rule.uri({
                    allowRelative: false,
                    scheme: ['http', 'https', 'mailto', 'tel'],
                  }),
              },
            ],
          },

          // this is our internal link object which is a reference to page documents
          {
            name: 'internalLink',
            type: 'object',
            title: 'Link internal page',
            icon: LinkIcon,
            fields: [
              {
                name: 'reference',
                type: 'reference',
                title: 'Reference',
                to: [{ type: 'page' }],
              },
            ],
          },
        ],
      },
    },
  ],
})
