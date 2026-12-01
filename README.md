# Portfolio (React + Vite)

A black-and-white glassmorphism portfolio with scroll-driven text, a pinned image-card gallery,
a progressive bottom blur, custom cursor, 3D tilt and more. React 18 + Vite 5, no other dependencies.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the build locally
```

## Edit your content

| What | Where |
| --- | --- |
| Skills, publications, projects, achievements, milestones, gallery, nav, roles | `src/data/config.js` |
| Name, about text, experience, final year project, quote, contact, footer | `src/data/site.js` |
| Colors (`--accent`, `--bg`, ...) and all styling | `src/styles.css` (variables at the top, in `:root`) |
| Photos, logos, CV, background video | `public/assets/` (see `public/assets/README.txt`) |

Any missing image shows a labelled placeholder, so you can add real files gradually.

## Structure

```
src/
  App.jsx                 page order + global effect hooks
  components/             one file per section (Hero, About, Skills, ... Gallery, Footer)
    SmartImg.jsx          <img> with placeholder fallback
    SplitText.jsx         headings that reveal word by word
    ScrollWords.jsx       text that lights up word by word on scroll
    Carousel.jsx          drag / arrows / dots carousel
  hooks/
    useReveal.js          fade-in on first view
    usePointerFx.js       glass spotlight, 3D tilt, magnetic buttons, custom cursor
    useScrollFx.js        progress bar, parallax, text effects, tagline fill, band skew
  data/                   all editable content
```

## Deploy

`vite.config.js` uses `base: './'`, so the build works on any static host.
For GitHub Pages, push to a repo's `main` branch, then set Settings -> Pages -> Source to "GitHub Actions";
`.github/workflows/deploy.yml` builds and publishes automatically.

Reduced-motion users get the effects switched off automatically.
