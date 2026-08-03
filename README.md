# Portfolio V2 — Bruel Tchiofouo Yemelo

Rebuilt version of the portfolio at `Portfolio-Data-Analyst-`. This folder is
self-contained and ready to deploy to GitHub Pages as-is — see **Deploy** below.

## What changed vs. the original, and why

This rebuild followed a 4-phase process: read the entire original project,
compare it against the live deployed site, rebuild, then re-review the result
adversarially. The original site (`index.html`, 1 file, everything inline)
scored **41/100** in a prior detailed review — see the fixes below, grouped by
the same categories that review used.

**Local vs. deployed (Phase 2 finding):** the deployed site
(`tchiofoubruel-prog.github.io/Portfolio-Data-Analyst-`) and the local
`index.html` are byte-identical (same size, same content) — there is no
deployment drift. Every issue below is a source-level issue, not something
introduced by GitHub Pages. `portfolio_apple.html` (a second file at the root
of the local project) could not be read — it sits outside the git repo, is
not part of the deployed site, and has the exact same file size and
timestamp as `index.html`, which suggests it is an unpushed duplicate or
draft rather than a separate design. If it's something else, let me know and
I'll fold in whatever it contains.

### Critical fixes (the site was actively broken)
- **Profile photo**: the original hotlinked a LinkedIn CDN URL with a signed
  expiry timestamp that passed months ago — it returned HTTP 403. Replaced
  with a locally-hosted SVG initials avatar (`assets/img/profile-placeholder.svg`)
  that will never expire. **Action needed from you:** replace it with a real
  photo — see "Two things only you can finish" below.
- **Contact form**: the original always displayed "✓ Message envoyé" no
  matter what, without sending the data anywhere — GitHub Pages has no
  backend to receive it. This was a real deception, not just a bug. It now
  opens a pre-filled `mailto:` link to your real inbox, which actually
  works with zero setup. `js/main.js` has a commented-out Formspree
  integration if you'd rather keep visitors on-page (~5 min setup, see the
  comment above `sendForm()`).
- **Zero project-level proof**: all 8 projects linked either nowhere useful
  or to the generic GitHub profile. They now link to your actual
  `TCHIOFOUO-YEMELO-Bruel` repo (42 commits, real code) or
  `Research-Assistant-Sample-Codes`, whichever matches. That repo was your
  single strongest piece of technical evidence and it wasn't linked from the
  site at all.
- **Keyboard accessibility**: project cards were `<div onclick=...>` —
  invisible and inoperable to anyone navigating by keyboard or screen
  reader. They're now real `<a>` elements: focusable, operable with Enter,
  and readable by screen readers with a descriptive `aria-label`.

### Content fixes
- All 8 project write-ups were rewritten as short case studies (problem →
  method → result with a stated baseline → why it mattered), instead of a
  tech-list + one dense sentence + an unexplained number. Reordered by
  actual impact: the World Bank/IMF-facing DiD study and the CGIAR Monte
  Carlo study now lead, instead of being buried at slots 4 and 7 of 8.
- Fixed a real inconsistency: the hero stat tile said "3+" years of
  experience while the About section said "4 years" (and the hero
  paragraph's hidden French-language fallback also said "3 years" even
  though the visible text said "4"). Standardized to **4+ years**, which
  matches the sum of your listed roles.
- Fixed two broken sentences with a missing connector and a double space
  ("...5 000+ ménages  supervision de 15 enquêteurs..." and "...4
  territoires  production de 12 cartographies...").
- Fixed the leading space in the `<title>` tag and gave it real SEO value
  (name + role instead of just a name).

### Accessibility (WCAG) fixes
- Added a skip-to-content link, visible focus rings on every interactive
  element (there were none before), and `aria-pressed` on the language and
  filter toggle buttons.
- `<html lang>` now actually updates when you switch FR/EN — the original
  swapped all the visible text but left `lang="fr"` permanently in the
  markup, which is wrong for screen readers on the English version.
  `document.title` also now switches with the language.
- Form labels are now properly linked to their inputs via `for`/`id` (they
  weren't before), and validation errors are announced via `aria-live`.
  Skill/project/experience/publication titles are real `<h3>` elements
  instead of styled `<div>`s, so the page has one clean, navigable heading
  outline instead of headings-that-are-actually-divs.
- Respects `prefers-reduced-motion`: every animation and the smooth-scroll
  now switch off for visitors who've asked their OS to reduce motion —
  there was no such handling before.

### SEO fixes
- Real `<meta name="description">`, Open Graph + Twitter Card tags (with a
  generated social-preview image, `assets/img/og-card.png`), a canonical
  URL, a `Person` JSON-LD block, `robots.txt`, and `sitemap.xml`. None of
  this existed before — search engines and link previews (Slack, LinkedIn,
  WhatsApp) had nothing to work with.

### Engineering / structure fixes
- Split the single 1,284-line `index.html` into `index.html` + `css/styles.css`
  + `js/main.js` — separation of concerns, and a real basis for future
  iteration instead of one monolithic file.
- Added a small SVG favicon so the browser tab doesn't show a blank page icon.

## Two things only you can finish (I can't fabricate these for you)

1. **Your real photo.** Save it as `assets/img/profile.jpg` (any name is
   fine) and update the `<img src="...">` in the hero section of
   `index.html` — one line. Until you do, the site shows a clean initials
   placeholder instead of a broken image, so it's safe to deploy either way.
2. **Your CV, if you want a download button.** Save it as
   `assets/cv/CV_Bruel_Tchiofouo_Yemelo.pdf`, then uncomment the CV button
   in the hero (`<!-- CV download button ... -->` comment block in
   `index.html`, right after the "Me contacter" button). It's left
   commented out by default so the site never ships a link to a file that
   doesn't exist yet.

Everything else is done — no other manual step is required to deploy.

## Deploy to GitHub Pages

1. Replace the contents of your `Portfolio-Data-Analyst-` repo with the
   contents of this `Portfolio_V2` folder (keep the same repo — don't
   rename it unless you also update the URLs in `index.html`'s `<meta>`
   tags, `robots.txt`, and `sitemap.xml`).
2. Commit and push.
3. GitHub Pages will redeploy automatically from the same source it already
   uses — no settings changes needed.

## Optional next steps (not required to deploy)

- Set up a free Formspree form (formspree.io) so the contact form submits
  in-page instead of opening an email client — see the comment in
  `js/main.js`.
- Split the 8 projects across dedicated, documented repos instead of all
  pointing to the same umbrella repo — this was flagged as the single
  highest-leverage remaining fix in the prior review.
- Request 1–2 short testimonials from a CIRAD or MINEPAT supervisor.
- Buy a custom domain instead of the `github.io` subpath.
