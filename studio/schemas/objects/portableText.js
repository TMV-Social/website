import ExternalLinkRenderer from '../components/ExternalLinkRenderer';
import {HiExternalLink} from 'react-icons/hi';
import {HiLink} from 'react-icons/hi';

export default {
  title: 'Portable Text',
  name: 'portableText',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [
        {title: 'Paragraph', value: 'normal'},
        {title: 'Heading', value: 'h2'},
        {title: 'Sub Heading', value: 'h3'},
        {title: 'Quote', value: 'blockquote'},
      ],
      marks: {
        annotations: [
          {
            name: 'internalLink',
            title: 'Internal Link',
            type: 'object',
            description: 'Locate a document you want to link to',
            blockEditor: {icon: HiLink},
            fields: [
              {
                name: 'reference',
                title: 'Reference',
                type: 'reference',
                to: [
                  {type: 'page'},
                  {type: 'route'},
                  {type: 'post'},
                  {type: 'project'},
                  {type: 'author'},
                ],
              },
            ],
          },
          {
            title: 'External Link',
            name: 'link',
            type: 'object',
            blockEditor: {icon: HiExternalLink, render: ExternalLinkRenderer},
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
                validation: (Rule) => Rule.uri({scheme: ['https', 'http', 'mailto', 'tel']}),
              },
              {
                name: 'blank',
                title: 'Open in new Window',
                type: 'boolean',
              },
            ],
          },
        ],
      },
    },
    {type: 'figure'},
    {type: 'embedHTML'},
  ],
};
