# MoW — Portfolio

Portfolio of Diego Orellana (MoW) — product & UX/UI designer based in Guatemala City.

Static site: hand-written HTML, CSS, and vanilla JS. No build step.

```
.
├── index.html      # markup
├── styles.css      # "rate board" design system (dark theme)
├── script.js       # micro-interactions, case-study data & overlays
├── vercel.json
├── cv/
│   └── build_cv.py # generates assets/Diego-Orellana-CV.pdf (python3 + reportlab)
└── assets/         # case-study videos and posters, plus the CV PDF
```

## CV

`assets/Diego-Orellana-CV.pdf` is a one-page PDF with selectable text. To regenerate it after editing `cv/build_cv.py`:

```bash
pip install reportlab
python3 cv/build_cv.py
```

## Local preview

Any static server works, e.g.:

```bash
npx serve .
# or
python3 -m http.server 4173
```

Live: https://diegorellana-navy.vercel.app

## Deploys

The Vercel project `portfolio` is connected to this repository.

- Every push to a branch or pull request gets a private preview deployment.
- Merging into `main` publishes to production (https://diegorellana-navy.vercel.app).
