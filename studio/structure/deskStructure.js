import S from '@sanity/desk-tool/structure-builder';

export const deskStructure = [
  S.listItem()
    .title('Settings')
    .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
  ...S.documentTypeListItems().filter(
    (listItem) =>
      !['project', 'siteSettings', 'post', 'category', 'author', 'guide'].includes(
        listItem.getId()
      )
  ),
  // Make a new list item
  S.listItem()
    // Give it a title
    .title('Blog')
    .child(
      // Make a list in the second pane called Portfolio
      S.list()
        .title('Blog')
        .items([
          // Add the first list item
          S.listItem()
            .title('Posts')
            // This automatically gives it properties from the project type
            .schemaType('post')
            // When you open this list item, list out the documents
            // of the type “project"
            .child(S.documentTypeList('post').title('Posts')),
          // Add a second list item
          S.listItem()
            .title('Guides')
            .schemaType('guide')
            // When you open this list item, list out the documents
            // of the type category"
            .child(S.documentTypeList('guide').title('Guides')),
          // 3rd Item
          S.listItem()
            .title('Categories')
            .schemaType('category')
            // When you open this list item, list out the documents
            // of the type category"
            .child(S.documentTypeList('category').title('Categories')),
          // 4th Item
          S.listItem()
            .title('Authors')
            .schemaType('author')
            // When you open this list item, list out the documents
            // of the type category"
            .child(S.documentTypeList('author').title('Authors')),
        ])
    ),
];
