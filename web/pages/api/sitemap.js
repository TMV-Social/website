import groq from 'groq';
import {sanityClient} from '../../lib/sanity.server';
import {slugToAbsUrl} from '../../lib/urls';

export default async function handler(req, res) {
  const {allRoutesSlugs, baseUrl} = await sanityClient.fetch(groq`{
    // Get the slug of all routes that should be in the sitemap
    "allRoutesSlugs": *[
      _type == "route" &&
      !(_id in path("drafts.**")) &&
      includeInSitemap != false &&
      disallowRobots != true
    ].slug.current,

    // And the base site URL 
    "baseUrl": *[_id == "siteSettings"][0].url,
  }`);

  const sitemap = `
  <?xml version=“1.0” encoding=“UTF-8” ?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${allRoutesSlugs
      .map(
        (slug) => `
    <url>
      <loc>${slugToAbsUrl(slug, baseUrl)}</loc>
    </url>
    `
      )
      .join('\n')}
  </urlset>`;

  res.status(200).send(sitemap);
}
