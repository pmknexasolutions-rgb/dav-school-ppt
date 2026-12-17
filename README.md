# DAV 360° Growth Strategy

PMK Nexa Solutions’ admissions and marketing proposal for DAV. The main page and Why DAV page use React, JavaScript and Vite.

## Run locally

Use Node.js 22.12+ or Node.js 24 with npm.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build and local preview, run the following commands.

```sh
npm run build
npm run preview
```

Publish the contents of `dist/` to a static web host. The relative base allows hosting under a repository subpath. Both `index.html` and `why.html` are built.

## Editing

- `src/App.jsx` manages navigation and scroll effects.
- `src/Overview.jsx` contains the hero, services, objectives and admissions.
- `src/Marketing.jsx` renders the calendar and Meta Ads previews.
- `src/Development.jsx` contains branch priorities, roadmap, team, survey and contact details.
- `src/WhyDav.jsx` contains the seven video concepts.
- `src/content.js` supplies calendar, ad and development content.
- `src/style.css` contains responsive styles and animations.
- `public/` holds the logo and illustrative images.

The survey play button opens the Rajam field survey recording in Google Drive. The WhatsApp flow and sponsored posts are demonstrations. The site does not send messages, collect contact details or run ads.
