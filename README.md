# The Solar Installer's Handbook

An interactive, book-style field guide that takes a beginner solar PV installer toward professional: safety, electrical theory, NEC 690/705, string sizing, grounding, interconnection, batteries, commissioning and certification.

## Open it
Open `index.html` in any browser. No server or internet connection is required (fonts load from Google Fonts when online).

## Sections
- **Handbook**: 18 illustrated chapters with quizzes, calculators and glossary pop-ups
- **Keystone Steps**: the 10-step install sequence with checklists, gates and image guides
- **Refresher**: unlimited practice problems with 5-step worked solutions
- **Sun & Energy**: sun angle, irradiance, heat and kWh estimator with every formula shown
- **Reference**: glossary, formula sheet, NEC quick reference, training directory, sources

## Add or change content
1. Edit or add Markdown in `content/chapters/` or `content/reference/`, and glossary terms in `content/glossary/*.json`
2. Add images to `images/`
3. Run `npm install` once, then `node tools/build.js`
4. Reload `index.html`

See **AUTHORING.md** for the full syntax: callouts, figures, quizzes, calculator widgets and glossary terms.

Progress, checklists and scores are saved in your browser (localStorage) only.

*This handbook supplements hands-on training under qualified supervision. It does not replace it. Always follow the NEC edition your AHJ has adopted and the manufacturer's instructions.*

## Install it on your phone

Live site: https://shunpoooo.github.io/solar-installer-handbook/

- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap **⋮**, then **Install app** (or **Add to Home screen**).

It opens full-screen with its own icon and works offline. `node tools/build.js` also regenerates `sw.js`
(the offline file list), so new content is cached and installed phones update on the next launch after a push.

## Scientific calculator

Tap the round calculator button (bottom-right, on every page). It handles sin/cos/tan and inverses (DEG/RAD),
ln, log, powers, roots, n!, %, π, e, Ans and E-notation, keeps a history, and can be dragged on desktop or
minimized on phones. Tap an answer box first, then **Insert** drops the result straight into it.
