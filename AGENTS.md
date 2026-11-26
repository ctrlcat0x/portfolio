# Portfolio

This Next.js App Router site is Sahil Rana's design engineering portfolio. Run
`bun run dev` locally, `bun run lint` to check changes, and `bun run build`
to verify production routes.

- Project entries live in `src/components/portfolio/projects.ts`. Writing lives
  in `src/posts`. The sitemap derives those routes from their content sources.
- Use `pageMetadata` from `src/lib/site.ts` for public pages. Keep canonical
  URLs free of filter parameters. Set `SITE_URL` before building for a different
  production origin.
- Keep essential project and service descriptions available as HTML when adding
  interactive artwork.
