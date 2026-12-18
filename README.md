# TMV Social

Static Astro site for [www.tmvsocial.com](https://www.tmvsocial.com), based on the playbook Astro template. Content and images live in the repository. Building the site requires no Sanity account or network access to the CMS.

## Development

Enter the playbook development shell with `nix develop`, then run:

```sh
npm ci
npm run dev
```

Run `npm run lint`, `npm run typecheck` and `npm run build` before publishing. Serve `dist/` as a static site. Set `PUBLIC_GA_ID` at build time to enable Google Analytics; the existing Vercel `NEXT_PUBLIC_GA_ID` variable is accepted as a fallback. Vercel Analytics is included in the layout and the Ortto tracker runs only in production builds.

## Editing content

The schemas in `src/content.config.ts` validate MDX frontmatter.

- `src/content/articles/`: one article per file. The filename becomes `/articles/<slug>`. Keep existing filenames to preserve links. The newest article by `date` leads the articles page.
- `src/content/faq/`: the homepage uses `question` and `category` from frontmatter and renders the answer from the body.
- `src/content/policies/privacy.mdx`: the privacy notice at `/privacy`.
- `src/content/library/`: author profiles, reviews, pain points, solutions, settings and both Sanity homepage versions. Articles reference their author here. The two imported homepage compositions are editorial source material; change the public homepage in `src/pages/index.astro` and `src/components/home/`.
- `public/media/`: all 18 original Sanity images, including unreferenced assets. Use `/media/<filename>` in content.

The initial migration used the public `production` dataset of Sanity project `1ewemh6j`: 28 content documents and 18 image assets. MDX is now the source of truth. Changes go live after a rebuild and deployment.

The homepage links directly to `info@tmvsocial.com` for email inquiries.
