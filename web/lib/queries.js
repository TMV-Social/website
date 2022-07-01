const postFields = `
  _id,
  name,
  title,
  publishedAt,
  excerpt,
  mainImage,
  "slug": slug.current,
  "author": author->{name, image, url},
`;

export const indexQuery = `
*[_type == "post"] | order(publishedAt desc, _updatedAt desc) {
  ${postFields}
}`;

export const postQuery = `
{
  "post": *[_type == "post" && slug.current == $slug] | order(_updatedAt desc) [0] {
    content,
    ${postFields}
  },
  "morePosts": *[_type == "post" && slug.current != $slug] | order(publishedAt desc, _updatedAt desc) [0...2] {
    content,
    ${postFields}
  }
}`;

export const postSlugsQuery = `
*[_type == "post" && defined(slug.current)][].slug.current
`;

export const postBySlugQuery = `
*[_type == "post" && slug.current == $slug][0] {
  ${postFields}
}
`;

// Site Settings query
export const siteSettingsQuery = `
  *[_id == "siteSettings"] {
    ...,
    logo {asset->{extension, url}},
    mainNavigation[] -> {
      ...,
      "title": page->title
    },
    footerNavigation[] -> {
      ...,
      "title": page->title
    }
  }[0]
  `;

// Frontpage - fetch the linked `frontpage` from the global configuration document.
export const pageFragment = `
...,
content[] {
  ...,
  cta {
    ...,
    route->
  },
  ctas[] {
    ...,
    route->
  }
}`;

export const frontPage = `
 *[_id == "siteSettings"][0]{
   frontpage -> {
     ${pageFragment}
   }
 }
`;

// Get the route document with one of the possible slugs for the given requested path
export const sanityRoute = `*[_type == "route" && slug.current in $possibleSlugs][0]{
    page-> {
      ${pageFragment}
    }
  }`;
