# Julio Mayaudon - Portfolio

Personal portfolio built with [Astro](https://astro.build), in English and Spanish. The first screen asks which profile
the visitor is looking for, and each profile has its own page, projects, experience and stack.

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:4321 (or double-click `start-portafolio.bat` on Windows).

Build and run the production server:

```bash
npm run build
npm start
```

## Pages

```
/                              Profile selector
/<profile>                     Profile page: about, what I do, how I work, experience, stack, contact
/<profile>/projects            All projects
/<profile>/projects/<project>  Case study
/<profile>/experience          Every job
/<profile>/stack               Tools, certifications and education
```

Profiles: `project-management`, `product` and `revops`. Spanish pages have the same addresses under `/es`.

The EN / ES button saves the choice in a cookie. Without one, browsers in Spanish go to `/es`.
Addresses from the previous version of the site redirect to the new ones (`astro.config.mjs`).

## Where things are

```
src/data/profiles.js    Profiles, project cards, jobs and intro texts
src/data/cases.js       Case studies, with their diagrams and galleries
src/data/stack.js       Tools per category, certifications
src/data/portrait.js    Portrait of the selector, as a grid of dots
src/lib/render.js       Builds the HTML of every page
src/scripts/            Selector animation, projects slider, menus and tabs
src/styles/global.css   Base style
src/styles/profiles.css Selector and profile pages
public/img/             Images
```

Every text is a pair: `['Español', 'English']`. A new entry in `cases.js` gets its page in the three profiles.

Screenshots of internal tools use fictional data. Never add real client data: this repository is public.

## Deploy

Railway builds the `Dockerfile` and deploys every push to `main`. The Astro Node adapter produces a self-contained
server (`dist/server/entry.mjs`) that reads `HOST` and `PORT`. No other environment variables are needed. If the domain
changes, update `site` in `astro.config.mjs`.
