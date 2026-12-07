# Design

> Source of truth for typography, color, layout, and reusable service-page patterns.
> Read this before touching the UI in future sessions.

## Aesthetic Direction

Dark technical infrastructure: deep navy background, precise line-art imagery, compact B2B service layouts, cyan system accents, and a restrained warm CTA accent.

## Dials

- DESIGN_VARIANCE: 6 / 10
- MOTION_INTENSITY: 4 / 10
- VISUAL_DENSITY: 6 / 10

## Type Stack

- Display and body: `Plus Jakarta Sans`
- Arabic display and body: `Cairo`
- Technical labels: `DM Mono`
- Use tight letter spacing only for large display headings and mono service labels.

## Color Tokens

Use the existing CSS RGB tokens in `app.css`:

```css
--gulf: 5, 22, 87;
--venice: 8, 78, 158;
--curious: 23, 139, 198;
--amber: 219, 147, 31;
--error-coral: 244, 123, 100 (dark) / 182, 30, 0 (light);
--dark: 11, 18, 32;
--white: 255, 255, 255;
```

Keep page backgrounds on `rgb(var(--dark))`. Use cyan/blue for technical line work and amber for primary CTAs.

In light mode, primary CTA buttons use the existing deep coral token for stronger contrast and brand consistency; amber remains the dark-mode CTA color and a restrained non-button accent.

## Layout

- Global page typography helpers:
  - `site-breadcrumb`
  - `site-hero-title`
  - `site-hero-tagline`
  - `site-hero-intro`
  - `site-page-title`
  - `site-page-tagline`
  - `site-page-intro`
  - `site-heading-small`
  - `site-heading-medium`
  - `site-heading-large`
- Service pages use `services-page`, `services-section`, `services-hero-section`, `services-hero-main`, `services-trust-row`, and `services-final-cta`.
- Use `services-hero-main` to wrap the breadcrumb and hero grid; keep the trust row as a fixed sibling band so the complete desktop hero fills one viewport below the navbar.
- Reusable service patterns:
  - `services-split-section`
  - `services-split-copy`
  - `services-feature-list-grid`
  - `services-feature-list-item`
  - `services-logo-card-grid`
  - `services-logo-card`
  - `services-check-list`
  - `services-icon-strip-grid`
  - `services-icon-strip-card`
- Mobile service sections collapse to one column below `900px`.

### Responsive composition contracts

- Keep the existing palette, typefaces, content, and RTL ordering. Let titles,
  buttons, and labels wrap; never use `nowrap` to force a split layout to fit.
- Homepage heroes and service heroes grow with their content. Homepage actions
  remain in flow, including short landscape screens; viewport height is a minimum,
  not a clipping boundary. Use dynamic viewport units.
- Why Choose SSS uses a maximum 1440px frame. At 1200px and below, move the proof
  below the intro and remove the intro's 38ch measure. Proof containers of 680px
  or less use full-width rows with horizontal dividers; wider containers use two
  columns with logical inline dividers that follow RTL.
- Statistics use four equal tracks, switching to two below 700px. Their content
  is capped at 1440px inside the full-width band.
- Service process diagrams use a readable icon-and-copy sequence through 1180px,
  without horizontal connector rails. Larger screens retain the desktop rail.
- Bab Al Bahrain reserves separate grid cells for model and copy, stacking below
  960px. Sticky storytelling requires at least 960×760, no reduced-motion
  preference, and a measured fit below the navbar. Otherwise it uses normal flow
  and assembles while the model enters view. Statistics stay outside the pin.
- Small hardware/security benefit grids stack below 560px instead of shrinking
  headings into cramped icon columns. Verification controls use compact sizing
  when the contact form provides less than 300px.
- Reveal observers trigger on entry, not a fraction of potentially tall content.
  Reduced motion completes typewriters and the model and stops the logo marquee.

## Bans

- No purple-to-blue gradients.
- No generic centered hero layout for service pages.
- No decorative blobs or orbs.
- No emojis.
- No `h-screen`; use `100dvh` patterns.

## Last Updated

2026-11-01 by Codex: added the Lumion product pair as a second standard partner-product section, retaining the shared divider, heading, card, and responsive-grid treatment.

2026-11-01 by Codex: placed Lumion products before the About section and added the standard centered product-section introduction.

2026-11-01 by Codex: Adobe, Autodesk, and Bentley retain their dark title artwork in both themes; light mode applies the shared muted dark-blue filter instead of swapping logo assets.

2026-11-01 by Codex: added the Buy Bentley route, using dedicated Buy Bentley title artwork that follows the shared Bentley title treatment.

2026-11-01 by Codex: replaced the Buy Bentley local product grid with the supplied Impartner showcase embed, allowing its managed title and catalogue layout to render in the shared section frame.

2026-11-01 by Codex: tightened the large-desktop partner hero-to-first-divider rhythm while retaining the established spacing on smaller viewports.

2026-09-30 by Codex: the final odd cybersecurity solution card spans the final tablet row and is centered at the same width as the preceding two-column cards.

2026-09-30 by Codex: the cybersecurity “Security That Works Together” benefits retain their two-column, three-row grid through compact tablet widths, with compact type and logical dividers for English and Arabic.

2026-09-30 by Codex: the AEC software tablet process list now shrink-wraps to its visible icon-and-copy column before centering; the content itself remains start-aligned.

2026-09-30 by Codex: on portrait tablets, the AEC software rationale section centers its architectural illustration and heading while preserving the left/right aligned explanatory copy and benefit grid.

2026-09-30 by Codex: updated portrait-tablet product/service heroes to match the supplied reference: centered artwork above left/RTL-aligned copy, a 32–44px art-to-copy gap, and a three-column trust band inside the opening viewport. This supersedes the earlier separate trust-band and wider-gap tablet treatment; taller content remains in normal flow.

2026-09-30 by Codex: the hardware "One Supplier. Zero Hassle." benefits use two columns and three rows on portrait tablets (641–1180px), with RTL-aware column dividers.

2026-09-30 by Codex: portrait-tablet product/service heroes (641–1180px) center the artwork and copy as one stack with a bounded gap, reserve space below the actions, and grow for longer content. Decorative typewriter cursors are off by default across the site.

2026-09-29 by Codex: consolidated responsive proof, stats, process and scan modes; removed the compact-tablet exception; hardened content wrapping, short-height heroes, bilingual forms, and reduced motion. These contracts supersede historical device-specific notes below.

2026-08-13 by Codex: standardised homepage client pills to explicit shared heights rather than minimum heights, keeping every logo row visually even at desktop and compact-tablet breakpoints.
2026-08-12 by Codex: established a compact-tablet homepage treatment for the iPad Mini portrait viewport: full-width rationale copy, a two-by-two proof grid, one-row statistics, and a responsive Bab Al Bahrain canvas. Its sticky frame begins beneath the fixed navbar and uses the usable viewport height; the animation now reserves its own grid frame, with the 3D model sized and centred inside WebGL instead of being CSS-scaled into the copy below. Compact-tablet product and service heroes fill the usable viewport as a balanced breadcrumb, lowered-artwork, vertically-centred-copy, and bottom-anchored trust-banner composition; the AEC rationale uses full-measure line art above a centred editorial lead, and shared process diagrams use page-specific text measures so the visible icon/text unit is centred precisely beneath the section heading, with readable single-line left-aligned details and icons sized to match the complete text stack; compact-tablet process rails are intentionally omitted.
2026-07-16 by Codex: added `services-hero-main` as the shared mobile hero wrapper for service pages.
2026-07-19 by Codex: added the About page pattern using dark Bahrain line-art hero, story metrics, values strip, team cards, and final CTA.
2026-07-19 by Codex: added the Contact page pattern with shared site breadcrumb/title styling, Bahrain line-art hero, dark map panel, email form, and contact action rows.
2026-07-14 by Codex: added reusable IT & Hardware service-page pattern.
2026-07-22 by Codex: added the Cybersecurity & Surveillance service page using shared service hero, benefit, maintenance, industry, and final CTA patterns.
2026-07-22 by Codex: added the authorised cybersecurity supplier grid using the shared service logo-card pattern.
2026-07-22 by Codex: strengthened the cybersecurity page rhythm with wider section spacing and subtle cyan section dividers.
2026-07-22 by Codex: corrected the shared desktop service hero so its content and trust banner occupy one viewport below the navbar.
2026-07-22 by Codex: restored the cybersecurity assessment widget alongside the six core ongoing-support points.
2026-07-23 by Codex: standardised desktop service and product heroes with top-aligned copy, equal breadcrumb spacing, and a shared inset below the trust banner.
2026-07-23 by Codex: aligned the hardware industry cards with the shared image-led pattern used by cybersecurity and 3D scanning.
2026-07-23 by Codex: aligned the AEC software industry cards with the shared image-led service-page pattern.
2026-07-23 by Codex: added the Digital Solutions & AI page using the shared service hero, trust, logo-card, process, industry, and final CTA patterns.
2026-07-23 by Codex: restored native technology-logo colours on Digital Solutions & AI and aligned its industries with the shared image-banner pattern.
2026-07-23 by Codex: refined Digital Solutions & AI with balanced solution cards and a content-height-driven custom-software artwork layout.
2026-07-23 by Codex: removed Digital Solutions section separators and replaced its split benefit-row borders with one continuous grid divider.
2026-07-25 by Codex: added the Privacy Policy as a restrained editorial legal page with a sticky contents rail, shared site typography, and the existing dark technical palette.
2026-07-25 by Codex: added the Terms of Use using the shared legal-page layout and a shorter website-access and liability structure.
2026-07-25 by Codex: replaced the compact footer with a responsive information footer containing only live solution, company, contact, social and legal links.
2026-07-26 by Codex: moved the home-page reality-capture copy into the Bab Al Bahrain scroll animation and retained the former standalone scanning animation as commented-out code.
2026-07-26 by Codex: reordered the homepage into partner, services, rationale, statistics, featured capability, clients and CTA sections; added the two-by-two Why Choose SSS reason grid.
2026-07-26 by Codex: refined Why Choose SSS into an asymmetric split section with a compact narrative column and a larger adjacent reason grid on the standard page background.
2026-07-26 by Codex: incorporated the existing statistics banner into Why Choose SSS so the rationale, reasons and proof points form one viewport-scale homepage section.
2026-07-26 by Codex: added a post-client technology-partners section with four category panels, nested responsive logo grids, monochrome default logos, and native-colour category hover and focus states.
2026-07-26 by Codex: added a persisted dark/light appearance control beside the navbar language selector, retaining dark mode as the default and translating the established navy technical system into a restrained cool-light theme.
2026-07-28 by Codex: refined light mode with consistent breadcrumbs and form surfaces, stronger service-card icon framing, accessible warm labels and buttons, and theme-specific partner logo assets.
2026-07-28 by Codex: connected homepage service cards and document CTAs to their live destinations, and aligned the hardware supplier grid with the current partner offering.
2026-07-28 by Codex: added a persisted English/Arabic language system, complete Modern Standard Arabic site copy, RTL layout support, Arabic form and legal content, and exact English restoration.
2026-07-28 by Codex: refined Arabic mode with dedicated brand artwork, left-positioned desktop navigation, fixed physical ordering for the reality-capture feature, and a two-line Arabic final CTA.
2026-07-28 by Codex: standardised homepage secondary title lines on solid `#555a63`, enforced single theme-specific partner logos, and added reliable deep-link scrolling to the GPR capability.
2026-07-28 by Codex: aligned the site information architecture by placing software licensing, IT hardware, and cybersecurity under canonical `/products/` routes while retaining scanning and digital solutions under `/services/`.
2026-07-28 by Codex: enforced exact preferred route matching, removed unreleased legacy aliases and trailing-slash duplicates, and added a bilingual shared-system 404 page for unknown addresses.
2026-07-28 by Codex: introduced a central bilingual route registry with crawlable `/ar/` page equivalents, URL-derived language state, page-for-page language switching, localized internal links, and Arabic-aware navigation states.
2026-07-28 by Codex: added centralized bilingual route metadata with unique descriptions, self-referencing canonicals, `en-BH`/`ar-BH`/`x-default` alternates, Open Graph and Twitter tags, stable public brand assets, and `noindex` handling for 404 pages.
2026-07-29 by Codex: added build-time prerendering for all 20 canonical English and Arabic routes plus a static `404.html`, with route-specific metadata and crawlable localized page content in every generated HTML response.
2026-07-29 by Codex: added build-generated XML sitemap and robots discovery files, plus bilingual homepage `WebSite` and `Organization` JSON-LD that connects Salahuddin Softtech Solutions with the SSS, Salahuddin Softtech, and Salahuddin brand names.
2026-07-29 by Codex: added localized `BreadcrumbList` JSON-LD to every non-home English and Arabic route, using only live canonical pages in each breadcrumb trail.
2026-07-29 by Codex: completed the bilingual on-page SEO audit without visual changes; retained the valid one-`h1` heading outlines, verified intentional image alternatives and sitewide internal-link coverage, and replaced broken capability fragments with the live company-profile document.
2026-07-29 by Codex: added non-visual image-performance safeguards across the bilingual site: high-priority eager service heroes, lazy asynchronous below-fold imagery, low-priority near-fold partner logos, and intrinsic dimensions for layout-affecting raster assets.
2026-07-29 by Codex: made the homepage reality-capture feature responsive by replacing its mobile viewport-length sticky overlap with a bounded animated visual, readable stacked feature rows, and a full-width mobile CTA while preserving the desktop animation.
2026-07-29 by Codex: refined the mobile homepage hero with matched responsive tagline sizing, increased copy-to-action spacing, copy-width action buttons, and viewport-safe bottom anchoring.
2026-07-29 by Codex: refined the mobile homepage proof sections with a two-by-four client grid, a dedicated technology-title tagline line, and physically left-aligned partner logos.
2026-07-29 by Codex: centered and enlarged the mobile reality-capture scene, preserving full-model framing while delaying its damped transformation until the complete feature copy and CTA enter view.
2026-07-29 by Codex: restored desktop-style scroll-telling on phones by pinning the complete reality-capture composition across a dedicated mobile scroll runway and releasing the page only after the model assembly completes.
2026-08-02 by Codex: refined the 3D scanning mobile page with two-by-two data and GPR grids plus centered, left-aligned deliverable groups while preserving tablet and desktop layouts.
2026-08-02 by Codex: retained two-column Digital Solutions deliverable and technology grids on mobile, producing a two-by-three deliverables layout without changing tablet or desktop.
2026-08-02 by Codex: set the About page mobile metrics to a two-by-two grid and centered the complete final CTA composition while preserving larger breakpoints.
2026-08-02 by Codex: integrated the contact form with a same-origin Resend endpoint and a theme-aware Cloudflare Turnstile control while preserving the existing contact-page layout.
2026-08-03 by Codex: aligned prerendered files with the canonical extensionless routes so Cloudflare Pages serves internal navigation without trailing-slash hydration failures.
2026-08-03 by Codex: made contact submission resilient to delayed Turnstile loading, added bilingual inline field validation and explicit required/optional labels, and standardised optional phone input on international format without a country selector.
2026-08-03 by Codex: refined contact-form data quality with a server-enforced 20–4,000 character message range, live counter, neutral required markers, italic optional labels, and equal-height paired fields.
2026-08-03 by Codex: replaced free-form phone entry with an English-only, Bahrain-first international dial-code selector across language modes and separated the message label from its limit and live counter in both themes.
2026-08-03 by Codex: standardised contact-form validation states on an accessible semantic coral treatment, using a brighter tint on navy and the deeper brand coral on light surfaces.
2026-08-03 by Codex: made the light-mode navbar fully opaque while retaining the established cool-light navigation palette.
2026-08-04 by Codex: switched the light-theme navbar and footer to the native colour logo assets, including the dedicated Arabic colour artwork, while preserving the white logo variants in dark mode.
2026-08-04 by Codex: changed shared light-theme amber CTA buttons to the deep coral token while preserving amber CTAs in dark mode and amber non-button accents in both themes.
2026-08-04 by Codex: rebalanced the homepage hero for short mobile browser viewports with stronger title hierarchy, lighter supporting copy, a centered content region between the navbar and fixed actions, and browser-toolbar-aware spacing while preserving taller mobile, tablet, and desktop layouts.
2026-08-11 by Codex: capped shared desktop service and product hero height at 820px, retaining viewport fill on shorter screens while preventing oversized vertical gaps on tall monitors.
2026-08-11 by Codex: constrained desktop service-process rails to 1240px and based their connector geometry on the rail, keeping laptop and large-monitor process banners visually consistent.
2026-08-11 by Codex: increased the English homepage hero's white focal title line to a 110px maximum on wide desktops, restoring visual balance against the larger canvas.
2026-08-11 by Codex: reduced only the cyan English homepage hero framing lines across laptop viewports, keeping the white focal title and large-monitor/mobile rules intact.
2026-08-11 by Codex: reduced the shared service/product hero vertical runway to 660px only on wide desktop screens, tightening the hero-to-trust-banner rhythm without changing laptop layouts.
2026-08-11 by Codex: separated the homepage statistics surface from its data grid so only the values and dividers adopt the shared 1440px content measure on wide monitors, while the blue band remains full-bleed; use `space-between` to distribute the four wide-monitor statistic groups within that frame.
2026-08-11 by Codex: applied the wide-monitor homepage proof layout only from 2000 CSS pixels, preserving the established laptop layout while standardising the reason-card lead sizing and spacing on genuinely large monitors.
2026-08-11 by Codex: matched the wide-monitor reason-card descriptions to the shared 13px lead size for a consistent proof-grid text scale.
2026-08-11 by Codex: positioned the three wide-monitor statistics dividers independently at the midpoint between their adjacent groups, and tightened the final proof-card copy to retain a two-line description.
2026-08-11 by Codex: restored the original laptop statistics grid and divider selector behavior; the independent statistics frame and midpoint dividers are now limited to the large-monitor breakpoint.
2026-08-12 by Codex: added a responsive IT & Hardware VR supply panel beneath the supplier overview, using mirrored technical artwork, shared service styling, dedicated light-theme treatment, and RTL-aware Arabic layout rules.
2026-08-12 by Codex: standardised subtle midpoint cyan dividers and the Cybersecurity page's full section spacing rhythm across adjacent product and service sections.
2026-10-15 by Codex: added the Adobe partner page using the established service-page hero, technical product-card grid, and responsive quote-form rhythm.
2026-11-01 by Codex: capped partner-page desktop heroes at 580px to retain a modest lower runway before the first divider, and set their hero copy to a fluid 65ch readable measure across viewports; tablet and phone spacing remains unchanged.
