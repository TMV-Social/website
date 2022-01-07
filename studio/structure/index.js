import S from '@sanity/desk-tool/structure-builder';
// eslint-disable-next-line no-unused-vars
import {FiCalendar, FiDatabase, FiFeather, FiUsers} from 'react-icons/fi';

import {workflowListItems} from './workflow';
import {deskStructure} from './deskStructure';

const listItems = [
  // {schema: 'workflow.metadata', title: 'Metadata', icon: FiDatabase},
  {schema: 'project', title: 'Projects', icon: FiFeather},
];

const docTypeListItems = listItems.map(({schema, title, icon}) =>
  S.documentTypeListItem(schema).icon(icon).title(title)
);

export default () =>
  S.list()
    .title('Content')
    .items([...deskStructure, S.divider(), ...workflowListItems, ...docTypeListItems]);
