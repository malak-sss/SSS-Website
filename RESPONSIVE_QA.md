# Responsive layout validation — 2026-09-29

The existing SSS typography, colors, artwork, content, routes, and language/theme
systems are retained. No dependencies were added.

## Composition changes

- Homepage hero copy and actions participate in normal flow, so content can grow
  beyond a short viewport. Tall hero whitespace is bounded.
- Why Choose SSS uses a 1440px frame. The intro becomes full width when the outer
  grid stacks at 1200px. A container query turns proof cards into full-width rows
  below 680px of proof-grid space, before headings approach the divider.
- Statistics use four tracks, or two below 700px, with logical RTL dividers.
- Service titles, taglines, partner descriptions, callouts, and About metrics
  wrap within their tracks. Service process steps use an icon-and-copy list up
  to 1180px, with the desktop rail above that. Hardware/security benefits stack
  below 560px instead of reducing their headings to tiny text.
- Closed mobile navigation is hidden from keyboard navigation. The existing
  scrollable menu still accommodates expanded submenus on short screens.
- The legal contents rail has a viewport-safe scroll limit. Narrow contact
  forms select Turnstile's compact widget below 300px of available width.
- Tall-section reveals trigger on entry. Reduced motion completes typewriters
  and the model and stops the partner marquee. Typewriter completion callbacks
  are optional, and delayed deletion timers are cleaned up.

## Bab Al Bahrain composition

The model and copy now own separate grid cells. The WebGL camera frames the
complete rotating model according to its cell's aspect ratio; there are no CSS
translations placing the canvas underneath the copy.

The section is sticky on every viewport when motion is enabled. Its pin starts
when the full section reaches the navigation line, then its own scroll runway
drives the illustration from point cloud to the completed Bab Al Bahrain drawing.
The pin releases exactly as that progress reaches the completed state. Mobile
uses a shorter canvas row and compact feature descriptions to keep the model and
copy inside the viewport; desktop retains the two-column composition. Reduced
motion shows the completed model without the scroll-driven transformation.

## Browser coverage

Real headless Microsoft Edge, served by the Vite dev server. The main matrix
covered every canonical English and Arabic route in both dark and light themes:
20 routes × 22 widths × 2 themes = **880 configurations**.

Widths: **320, 360, 375, 390, 414, 480, 540, 600, 640, 667, 700, 744, 768, 820,
900, 1024, 1180, 1280, 1440, 1600, 1920, 2560**.

Additional boundary checks included 560/561, 640/641, 700/701, 767/768, 899/900/901,
959/960, 1180/1181, 1200/1201, 1599/1600, and 1999/2000. English and Arabic 404
pages were included in the boundary sweep. A 901px partner-description leak was
fixed and the affected homepage widths retested.

The behavioral suite checks 28 English/Arabic viewport cases, including:

| Purpose | Viewports |
| --- | --- |
| Short mobile / landscape | 320×480, 667×375 |
| Tall mobile | 390×1000 |
| Compact tablet portrait | 744×1133, 820×1180 |
| Tablet landscape | 1024×600, 1180×820 |
| Short desktop | 1440×500 |
| Desktop / ultrawide | 1920×1080, 2560×1080, 3440×900 |

Assertions cover document and element overflow, proof-divider clearance, navbar
collisions, scene/copy overlap, scene leakage, sticky copy staying within the
viewport, menu scrolling and visibility, theme switching, reduced motion, and
contact selectors. A separate 375px-height sweep covers home and legal routes.
Screenshots were reviewed for the home sections, all five product/service
families, About, Contact, legal content, English/RTL, and both themes. Affected
layouts were retested after corrections.

The Cloudflare challenge service did not finish loading in this browser
environment. Its responsive size-selection integration was tested with a local
API stub; live challenge completion and email delivery were not exercised.
No contact message was sent.

## Checks and reproduction

- `npm run build`: client build, SSR build, 20 localized prerenders, 404, sitemap,
  and robots generation pass. Vite still reports its large-JavaScript-chunk warning.
- `npm run test:contact`: contact-function security tests pass.
- `git diff --check`: passes.

Start `npm run dev -- --host 127.0.0.1`, then run the following with Playwright
available through the installed tool runtime / `NODE_PATH` (it is not added to
the project's dependencies):

```text
node tools/audit-responsive.mjs
node tools/check-responsive-behavior.mjs
```

The matrix supports `AUDIT_URL`, `AUDIT_PATHS` (comma-separated), `AUDIT_WIDTHS`,
`AUDIT_HEIGHT`, `AUDIT_THEMES`, and `AUDIT_OUT`. Both tools launch the installed
Edge browser. Local reports and screenshots are under `.responsive-audit/`,
which is intentionally gitignored.

## Files changed

- `.gitignore`
- `DESIGN.md`
- `RESPONSIVE_QA.md`
- `app.css`
- `src/pages/Home.jsx`
- `src/components/TurnstileWidget.jsx`
- `src/components/ui/architectural-scan-section.jsx`
- `src/components/ui/infinite-slider.jsx`
- `src/components/ui/typewriter-text.jsx`
- `tools/audit-responsive.mjs`
- `tools/check-responsive-behavior.mjs`
