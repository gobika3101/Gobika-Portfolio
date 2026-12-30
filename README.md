# Gobika P: Portfolio Website

Single-page portfolio in HTML, CSS and vanilla JavaScript. No build step.

## Run locally
Double-click `index.html`, or use VS Code **Live Server**.

## Add your photo
Save a square photo (at least 600x600) as `assets/images/profile.jpg`. It appears automatically in the hero. Until then, the initials "GP" are shown.

## Add project screenshots (optional)
Save PNGs (about 1280x720) in `assets/images/` named: `eams.png`, `ai-job-matcher.png`, `return-analyzer.png`, `scholarship-finder.png`, `medicare.png`. Until they exist, each card shows a coloured cover.

## Resume
Your resume is at `assets/resume/Gobika_P_Resume.pdf`. To update it, replace that file (keep the name).

## Add certifications
In `index.html`, find `<section id="certifications">` and duplicate any `<article class="cert">` card.

## Colors and fonts
All colors are variables at the top of `css/style.css`.

## Contact form
By default it opens the visitor's email app. For direct delivery, create a free form at https://formspree.io and paste the URL into `FORM_ENDPOINT` in `js/script.js`.

## Deploy (free)
GitHub Pages, Netlify (drag the folder to https://app.netlify.com/drop) or Vercel.
