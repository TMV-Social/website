# TMV Social's Website

Our website is a statically generated site that uses [Next.js][nextjs] for the frontend and [Sanity][sanity-homepage] to handle its content.

## Features

- A performant, static blog with editable posts, authors, and site settings
- A native and customizable authoring environment, accessible on `tmvsocial.com/studio`
- Real-time and collaborative content editing with fine-grained revision history
- Side-by-side instant content preview that works across your whole site
- Support for block content and the most advanced custom fields capability in the industry
- Webhook-triggered Incremental Static Revalidation; no need to wait for a rebuild to publish new content

## Table of Contents

- [Features](#features)
- [Table of Contents](#table-of-contents)
- [Important files and folders](#important-files-and-folders)
- [Dev Configuration](#dev-configuration)
  - [Step 1. Set up the project locally](#step-1-set-up-the-project-locally)
  - [Step 2. Run Next.js locally in development mode](#step-2-run-nextjs-locally-in-development-mode)
  - [Step 3. Deploy to production](#step-3-deploy-to-production)
- [Questions and Answers](#questions-and-answers)
  - [It doesn't work! Where can I get help?](#it-doesnt-work-where-can-i-get-help)
  - [How can I set up Incremental Static Revalidation?](#how-can-i-set-up-incremental-static-revalidation)


### Important files and folders

| File(s)                                     | Description                                      |
| ------------------------------------------- | ------------------------------------------------ |
| `sanity.config.ts`                          |  Config file for Sanity Studio                   |
| `sanity.cli.ts`                             |  Config file for Sanity CLI                      |
| `/pages/studio/[[...index]].tsx`            |  Where Sanity Studio is mounted                  |
| `/pages/api/revalidate.tsx`                 |  Serverless route for triggering ISR             |
| `/pages/api/preview.tsx`                    |  Serverless route for triggering Preview mode    |
| `/schemas`                                  |  Where Sanity Studio gets its content types from |
| `/lib/sanity.server.tsx`, `/lib/config.tsx` | Configuration for the Sanity Content Lake client |

## Dev Configuration

### Step 1. Set up the project locally

[Clone the TMV Website repository](https://github.com/TMV-Social/website) locally. Once cloned, run the following command from the project's root directory:

```bash
npx vercel link
```

Download the environment variables needed to connect Next.js and the Studio to your Sanity project:

```bash
npx vercel env pull
```

### Step 2. Run Next.js locally in development mode

```bash
npm install && npm run dev
```

When you run this development server, the changes you make in your frontend and studio configuration will be applied live using hot reloading.

The site should be up and running on [http://localhost:3000][localhost-3000]! You can create and edit content on [http://localhost:3000/studio][localhost-3000-studio].

### Step 3. Deploy to production

To deploy your changes to production you use `git`:

```bash
git add .
git commit
git push
```

Alternatively, you can deploy without a `git` hosting provider using the Vercel CLI:

```bash
npx vercel --prod
```

## Questions and Answers

### It doesn't work! Where can I get help?

In case of any issues or questions, you can post:

- [GitHub Discussions for Next.js][vercel-github]
- [Sanity's GitHub Discussions][sanity-github]
- [Sanity's Community Slack][sanity-community]

### How can I set up Incremental Static Revalidation?

Go to the serverless function code in `/pages/api/revalidate.ts`. In the code comments, you'll find instructions for how to set up [ISR][vercel-isr].

[`.env.local.example`]: .env.local.example
[nextjs]: https://github.com/vercel/next.js
[sanity-homepage]: https://www.sanity.io?utm_source=github.com&utm_medium=referral&utm_campaign=nextjs-v3vercelstarter
[sanity-community]: https://slack.sanity.io/
[sanity-github]: https://github.com/sanity-io/sanity/discussions
[localhost-3000]: http://localhost:3000
[localhost-3000-studio]: http://localhost:3000/studio
[vercel-isr]: https://nextjs.org/blog/next-12-1#on-demand-incremental-static-regeneration-beta
[vercel-github]: https://github.com/vercel/next.js/discussions
