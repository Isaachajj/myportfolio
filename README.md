# Is hak Haji Juma, Cinematic Developer Portfolio

React + Vite (JavaScript) portfolio with plain CSS. Motion stack: GSAP + ScrollTrigger, Lenis smooth scroll,
Motion for React (component transitions), Three.js (lazy-loaded hero scene only) and CSS keyframes.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
npm run preview  # serve the production build
```

## Fill in your contact details (one file)
Open `src/data/profile.js` and set:
- `email`: your confirmed professional email
- `whatsapp`: digits only with country code, e.g. `255712345678`
- `linkedin`: only if you have a real profile URL (otherwise leave empty, the icon stays hidden)
- `siteUrl`: your deployed portfolio URL

Until `email` / `whatsapp` are set, the "WhatsApp me" / "Email me" buttons and contact cards show "to be added soon"
(they are not clickable) and the form explains that the channel is not available yet. Once set, the hero icons,
footer, big contact buttons, contact cards and form all start working automatically.

## Other editable content
- `src/data/projects.js`: client projects, screenshots, other-projects list (add `repo: 'https://github.com/...'` to enable a repository button)
- `src/data/skills.js`: skills, interests, services
- `src/assets/projects/`: real screenshots of your client sites (WebP)
- `src/assets/profile/portrait.webp`: your photo (unaltered)

## How the experience is built
- `components/Loader.jsx`: monogram draw + real 0-100% progress (fonts and portrait), curtain-lift exit
- `components/Hero.jsx` + `HeroScene.jsx`: staggered character reveal, 3D tilt portrait, floating tech chips, pointer spotlight,
  Three.js scene (only on capable desktop devices, DPR capped, pauses off-screen)
- `components/Cursor.jsx`: context-aware custom cursor (fine pointers only)
- `lib/scroll.js`: Lenis smooth scrolling wired to ScrollTrigger, anchor scrolling, scroll lock
- `lib/useGsap.js`: scoped GSAP contexts and shared scroll-reveal helpers

## Performance and accessibility
- `prefers-reduced-motion`: no loader, no smooth scroll, no cursor, no 3D, no scroll animations; all content visible immediately
- Touch devices and small screens skip the cursor, tilt, magnetic effects and the 3D scene
- Animations use transform / opacity / clip-path; the 3D chunk is lazy-loaded
- Keyboard: skip link, visible focus states, Escape closes the menu and the image viewer

## Deploy on Vercel
Push to GitHub, import the repo in Vercel. Framework preset: Vite. Build: `npm run build`, output: `dist`.
# myportfolio
