# Portfolio: Bruel Tchiofouo Yemelo

Source for [tchiofoubruel-prog.github.io/Portfolio-Data-Analyst-](https://tchiofoubruel-prog.github.io/Portfolio-Data-Analyst-/), a static portfolio site covering background, experience, current independent research, and selected projects in applied economics and data science.

## Stack

Static HTML, CSS, and vanilla JavaScript. No build step, no framework, no dependencies to install. Bilingual (French and English), toggled client-side via `data-fr`/`data-en` attributes read by `js/main.js`.

## Structure

```
index.html      All page content and markup
css/styles.css   Styling
js/main.js       Language toggle, mobile navigation, scroll reveal, project filter, contact form
assets/img/      Images, favicon
robots.txt, sitemap.xml   SEO
```

## Run locally

No build tools required. Either open `index.html` directly in a browser, or serve the folder to avoid any `file://` path quirks:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy

The site is deployed via GitHub Pages, served directly from this repository's default branch with no build step. Any push to the default branch updates the live site within a few minutes.

## Contact form

GitHub Pages serves static files only, so there is no backend to receive form submissions. The contact form opens a pre-filled `mailto:` link to the address in `js/main.js`. A comment above `sendForm()` in that file has an optional Formspree integration if a real in-page submission is preferred later.

## License

Site content and copy are personal and not licensed for reuse. The underlying HTML/CSS/JS structure may be reused freely; if you build on it, a credit link back is appreciated but not required.
