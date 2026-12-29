# Ayaan Masarrat — Portfolio

Personal site for Ayaan Masarrat. React 18, Vite 5, React Router, and Framer Motion.

## Local run

```bash
npm install
npm run dev
```

The dev server listens on [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm install
npm run build
npm run preview
```

## Resume PDF

The public download is the public resume at `public/resume.pdf`. Download buttons stay wired to `/resume.pdf`. The editable sanitized source is `resume/public-resume.html`.

## GitHub Pages

Target: [https://ayaanmasarrat.github.io](https://ayaanmasarrat.github.io)

This is a user site, so Vite `base` is `/`. `public/404.html` restores client routes after a hard refresh on `/about`, `/experience`, `/projects`, and `/contact`. `.github/workflows/pages.yml` builds `dist` and deploys it.

The owner will create the repo, commit, push, and enable GitHub Pages.
