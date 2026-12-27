# REGLO landing page

Public website of REGLO, the QHSE platform. The application itself lives in a
separate repository.

## Stack

Next.js (App Router), TypeScript, Tailwind CSS v4, Motion, Hugeicons. Same versions,
icons and buttons as the application.

## Run it locally

```
npm install
cp .env.example .env.local
npm run dev
```

The site is served on http://localhost:3200.

| Command                | Description      |
| ---------------------- | ---------------- |
| `npm run lint`         | ESLint           |
| `npm run typecheck`    | TypeScript       |
| `npm run format:check` | Prettier         |
| `npm test`             | Unit tests       |
| `npm run build`        | Production build |

## Display font

Titles use FinalSix. The file is not committed until its licence is confirmed:
drop `FinalSix-Heavy.otf` in `public/fonts/final-six/`. Without it, titles fall
back to Outfit Black.

## Structure

```
src/app/                 page, 404, layout, share image, colour tokens (theme.css)
src/components/ui/       button, icon
src/components/layout/   header and mobile menu
src/components/hero/     hero section
src/components/intro/    opening of the home page (curtain, arrival of the hero)
src/components/motion/   entrances of the sections
src/components/blog/     articles and interviews
src/lib/                 links, QHSE domains
```

## Animations

Made with [Motion](https://motion.dev). Spread `reveal()` on a `motion` element
to make it come in when it gets on screen; `cascade()` on a parent and `item()`
on its children bring them in one by one. Server components import `motion` from
`motion/react-client`. These helpers set `data-motion`, so that `globals.css`
shows everything at once for visitors who ask for less motion.

The opening of the home page plays on the first visit and on a reload.

## Blog

Each post is served on `/blog/<slug>`. To add one, write its text in
`src/components/blog/content/`, then describe it in `posts.ts` (badge, title,
date, picture or YouTube video). The page and the sitemap follow.
The text stays plain HTML: the template animates it.

## Newsletter

The form of the footer asks Brevo to send a confirmation e-mail. The address
joins the list once the link of the e-mail is clicked, and Brevo then opens
`/newsletter/confirmation`. It needs the `BREVO_*` variables of `.env.example`,
in `.env.local` here and in `/srv/reglo-landing/.env` on the server.

The e-mail is `emails/newsletter-confirmation.html`, with the look of the e-mails
of the application. Brevo keeps its own copy: paste the file there again after a
change, with the tag `optin`.

## Deployment

Each push to `main` runs the **Deploy** workflow: checks, Docker image pushed to
GitHub Container Registry, then restart on the server (`/srv/reglo-landing`).
Caddy, shared with the application, sends `reglo.site` to the container: see
`deploy/Caddyfile`.

The GitHub environment `prod` holds the secrets `SSH_HOST`, `SSH_USER` and
`SSH_PRIVATE_KEY`. To go back to a previous version, run the workflow of the
last good commit again.
