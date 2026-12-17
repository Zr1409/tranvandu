# tranvandu.cv

Personal portfolio of **Trần Văn Đủ**, a Fullstack Developer working with Java Spring Boot and React.

The site is a single-page app built with **React 19**, **Vite 7** and **React Router 7**. It is bilingual (Vietnamese / English) and has a light and a dark colour mode.

## Features

- Home page with these sections: hero, profile, education and experience, skills, projects, certificates, work process, FAQ and contact.
- A detail page for each project: Logo & Brand, Full-stack and UX/UI.
- A tools hub with search and filters, which opens 15 browser-based tools.
- Vietnamese / English switch: every text is written as `{ vi, en }` and read with `t()`.
- Light and dark colour mode, saved in `localStorage`.
- A section dial on the right edge that shows the current section and jumps between sections.
- Smooth scrolling with Lenis. Animations stop when the visitor has turned on reduced motion.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, React Router 7 |
| Build | Vite 7, `@vitejs/plugin-react` |
| Scrolling | Lenis |
| Styling | Plain CSS (`src/styles/`) |
| Hosting | Vercel (`vercel.json`) |

## Getting started

You need Node.js 20.19+ or 22.12+ (required by Vite 7) and npm.

Install the dependencies:

```powershell
npm install
```

Start the dev server:

```powershell
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the Vite dev server on port 3000. |
| `npm run build` | Checks the tool files (`scripts/check-tools.mjs`), then builds the site into `dist/`. |
| `npm run preview` | Serves the `dist/` build on http://localhost:4173. |

## Routes

| Path | Page |
| --- | --- |
| `/` | Home page |
| `/projects` | Redirects to the projects section of the home page (`?category=ux-ui` opens one group) |
| `/projects/:slug` | Project detail |
| `/tools` | Tools hub |
| `/tools/:slug` | One tool, served by `public/pages/tool.html` |
| `/contact` | Contact |
| any other path | Not found |

## Project structure

```text
index.html                  Entry point of the React app
src/
  main.jsx, App.jsx         App start-up and routes
  i18n/LanguageContext.jsx  Language state and the t({ vi, en }) helper
  data/                     Site content: edit texts and projects here
    profile.js              Name, email, phone, GitHub / LinkedIn / Zalo links
    home.js                 Home page content: timeline, skills, certificates, process, FAQ
    navigation.js           Menus and section dial labels
    toolGroups.js           Tool groups and "coming soon" tools
    projects/
      logo.js               8 Logo & Brand projects
      fullstack.js          3 full-stack projects (DuLand, TalentHub, BookNest)
      uxui.js               7 UX/UI projects
      tools.js              15 tools
      index.js              Combines all projects and categories
  pages/                    One file per page
  sections/                 Home page sections
  components/
    layout/                 Header, footer, brand, section dial, progress line
    hero/                   Frontend / Backend / Database stack illustration
    process/                Work process ring
    projects/               Project cards and previews
    detail/                 Project detail blocks: identity, gallery, lightbox
    tools/                  Tool cards and icons
    ui/                     Shared buttons, chips and icons
  hooks/                    Scroll, reveal, process and clock effects
  lib/scroll.js             Smooth scrolling (Lenis)
  styles/
    site.css                Base styles
    fonts.css               Font faces
    app.css                 Additions and overrides
public/                     Static files, served as they are
  assets/images/            Logo, portrait, project images, certificates
  files/                    CV (PDF) and HackerRank certificates
  pages/tool.html           Shared page for every /tools/<slug> path
  pages/tools--*.html       10 tool interfaces loaded in an iframe
  assets/js/, assets/system/  Tool code, workers and path mapping
  tools/                    Photobooth frames and recognition models
scripts/check-tools.mjs     Fails the build when a tool file is missing
vite.config.js              Vite config; sends /tools/<slug> to the tool page in dev and preview
vercel.json                 Vercel build output and rewrites
```

## Editing content

All texts live in `src/data/`. Each text has a Vietnamese and an English version:

```js
{ vi: 'Liên hệ', en: 'Contact' }
```

To add a project:

1. Put the images in `public/assets/images/`.
2. Copy an existing entry in `src/data/projects/logo.js`, `fullstack.js` or `uxui.js`.
3. Change `id`, `slug`, `title`, `summary`, `description`, `tags`, `image` and the other fields.

The project then shows on the home page and gets its own page at `/projects/<slug>`.

## Tools

- 10 tools run in an iframe from `public/pages/tools--*.html`.
- 4 tools run inside the shared tool page: the prize wheel, the sale frame, the privacy blur and TikTok Studio.
- WebVault has an introduction page only.

The tool pages read the slug from the browser address. The server must therefore serve `/pages/tool.html` for `/tools/<slug>` without redirecting, and serve the files under it directly. `vite.config.js` does this in development and preview; `vercel.json` does it in production.

## Contact form

The contact form posts to `/api/contact` (`api/contact.js`), a Vercel function that sends the message from a Gmail account with [Nodemailer](https://nodemailer.com/). The visitor's address is set as Reply-To, so you can answer straight from Gmail. In `npm run dev`, Vite answers the same route.

Set these environment variables in **Vercel → Project → Settings → Environment Variables** (and in `.env.local` for local testing, see `.env.example`):

| Variable | Value |
| --- | --- |
| `GMAIL_USER` | The Gmail address that sends the mail |
| `GMAIL_APP_PASSWORD` | A 16-character [Google App Password](https://myaccount.google.com/apppasswords) (needs 2-Step Verification) |
| `CONTACT_TO` | Optional inbox for messages (defaults to `GMAIL_USER`) |

Redeploy after changing the variables.

## Deployment

The site deploys to Vercel with the settings in `vercel.json`:

- Build command: `npm run build`
- Output directory: `dist`
- Rewrites:
  - `/tools/:slug` goes to `/pages/tool.html`.
  - Every other path, except static folders (`assets/`, `static/`, `files/`, `pages/`), goes to `index.html`.

On another host, copy `dist/` as it is and set up the same two rewrites.

## License

All rights reserved. The content, images and brand work belong to Trần Văn Đủ.
