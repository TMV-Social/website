# Decisions

## The site is Astro from the playbook template

The site moved off Next.js and Sanity to the playbook `astro` template, with MDX content in `src/content` and images in `public/media`.
The live site and Sanity contain different homepage versions. The public route preserves the live layout; both imported compositions remain available in the MDX library.

## Article URLs

The collection and public routes use `articles`. Vercel permanently redirects the former `/resources` paths to preserve inbound links.

## Tailwind v4 keeps the old theme values

Tailwind runs through `@tailwindcss/vite` with the forms, typography and aspect-ratio plugins declared in `src/styles/global.css`.
The custom spacing, tracking, line height, font sizes and shadows from the old Tailwind config are kept as `@theme` tokens there so the ported pages keep their layout.

## Node stays on one major version

`engines` in `package.json` names Node 24, the version the dev shell and checks run, and Vercel follows it over the dashboard.
An open range let Vercel move production to each new major version before anything had been tested on it. Raise it together with the dev shell.

## Vercel settings live in `vercel.json`

The Vercel project was created for Next.js.
`vercel.json` names the framework, build command and output directory so every branch and production build runs as Astro, whatever the dashboard says.

## Site URL and trailing slashes match the old addresses

`site` in `astro.config.mjs` is `https://www.tmvsocial.com`, and output uses `trailingSlash: 'never'` with `build.format: 'file'` so the addresses the Next.js site published stay the same.
`@astrojs/sitemap` generates the sitemap from the same URL.

## `systomic/prefer-temporal` is off

Node releases this project supports do not all ship `Temporal`, and Astro content collections return `Date`.
