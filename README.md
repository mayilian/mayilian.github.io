# davidmayilian.com

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Writing a post

Add a Markdown file to `src/content/posts/`. The filename becomes the URL slug.

```md
---
title: My post
date: 2026-01-15
description: Optional one-line summary
draft: false
---
```

It is published at `/blog/<year>/<filename>/`.

## Local development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```
