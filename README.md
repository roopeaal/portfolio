# Roope Aaltonen · ICT Engineering portfolio

[roopeaaltonen.fi](https://roopeaaltonen.fi/) is a static Next.js App Router site. A router, switch, PC and phone open four views within the same network diagram. Users can drag devices on desktop, tap them on mobile or open them with Enter or Space. Escape closes the active view. Without JavaScript, the home page provides the profile, projects, CV and contact links in plain HTML.

The [home page](https://roopeaaltonen.fi/?panel=about) uses light tabs and retains each panel's original colors, including the dark backgrounds in About Me, Tech Stack and Awards Cabinet. The same content and interactions are available in four saved designs.

| Version | Home page | Windows |
| --- | --- | --- |
| [Previous design](https://roopeaaltonen.fi/studio/light/?panel=about) | Light | Gray tabs, original panel colors |
| [All light](https://roopeaaltonen.fi/studio/windows/?panel=about) | Light | Light tabs and content |
| [Dark home](https://roopeaaltonen.fi/studio/) | Dark | Gray tabs, original panel colors |
| [Original](https://roopeaaltonen.fi/studio/original/) | Original | Gray tabs, original panel colors |

All routes share `app/portfolio.tsx`. The studio layout keeps the comparison pages out of the search index. The default and all-light routes load `app/studio/windows/frame.css`. Only the all-light preview imports `light-content.css`. Use query-relative panel links so that opening a project in another tab preserves the chosen design.

## Development

Use Node.js 24 to match GitHub Actions. Install from the lockfile with `npm ci`, then run `npm run dev`. For a production preview, run the following commands.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

The preview serves the static `out/` directory on [localhost](http://127.0.0.1:3000/). In a second terminal, run `npx playwright install chromium` followed by `npm test`. Use `BROWSER_CHANNEL=chrome npm test` with an existing Chrome installation, or set `BASE_URL` to test a different deployment. Tests intercept form submissions without sending email.

## Maintenance

- Edit the About Me biography and shared contact details in `content/profile.ts`. Check the public one-page CV in `public/cv.pdf` when those details change.
- The [LinkedIn panel](https://roopeaaltonen.fi/?panel=home) renders the headline and location in `content/profile.ts` with `public/linkedin-cover.jpg` and `public/linkedin-portrait.jpg`. It links to the live profile and has no automatic sync. After a profile update, refresh the small PC image in `public/monitor-preview.jpg` from the portfolio card and update its cache key in `components/topology-hero.tsx`. Capture the topology again for the sharing preview and the portfolio project images.
- Add a project to `content/projects.ts`. Keep existing slugs stable. Place the image in `public/portfolio/` and set its entry in `PROJECT_CARD_MEDIA` in `components/portfolio-panel-content.tsx`. Optional demo links belong in `PROJECT_HERO_ACTIONS`. Check the [overview](https://roopeaaltonen.fi/?panel=projects) and a [direct link](https://roopeaaltonen.fi/?panel=projects&project=keepitgreen).
- The topology and pointer handling are in `components/topology-hero.tsx`. The window and keyboard behaviour are in `components/packet-window.tsx`. The URL state lives in `hooks/use-portfolio-panel-state.ts`. The routes `/about/`, `/projects/` and `/contact/` open the matching view.
- [Tech Stack](https://roopeaaltonen.fi/?panel=about&section=stack) pairs each skill with a project slug or a certificate in `components/about-tech-stack/skills.ts`. Check click, drag, shuffle, list mode and keyboard interaction. Reduced motion opens the index directly. With WebGL disabled the spheres use CSS shading and the same physics.
- [Awards Cabinet](https://roopeaaltonen.fi/?panel=about&section=awards) uses the IDs in `components/about-awards-cabinet.tsx` to match badges and PDFs in `public/certifications/`. Verify the recipient and title of each public Credly link before adding a new entry.
- [Contact Me](https://roopeaaltonen.fi/?panel=contact) submits through FormSubmit. A successful response must contain a positive success flag. Browser tests do not establish email delivery.
- Keep the 1200 × 630 site preview at `public/portfolio-preview.png`, domain in `public/CNAME` and metadata in `app/layout.tsx` in sync.

## Publishing

A push to `main` triggers [GitHub Actions](https://github.com/roopeaal/portfolio/actions/workflows/deploy.yml). The workflow installs locked dependencies, runs lint and type checks, builds the static site and deploys `out/` to GitHub Pages. Check the deployment and repeat the browser tests against the live domain. To roll back a release, revert the corresponding Git commit and push the revert to main.

[Original implementation report in Finnish, 7 May 2026](docs/portfolio-academic-report.md)
