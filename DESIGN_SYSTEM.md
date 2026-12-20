# Keshav Projects — Design System

**Status:** Proposed design specification for the existing React application. This document does not apply additional UI changes.

## Product identity

Keshav Projects serves two related but distinct roles: marketing its own real estate projects and brokering projects or individual properties owned by third parties. The experience should make the source of each listing unmistakable, communicate verified facts without overclaiming, and help a customer take a clear next step.

**Brand attributes:** grounded, local, transparent, considered, welcoming, commercially confident.

**Design principle:** calm editorial property presentation, not a generic SaaS dashboard and not a high-pressure listing marketplace.

## Current implementation audit

The checked-in app is React 19 + TypeScript + Vite with React Router, Tailwind CSS v4, TanStack Query, Supabase JS, i18next, Lucide icons, Vitest and Testing Library. Public pages currently live together in `src/app/App.tsx`; shared public shell is in `src/components/Layout.tsx`; the stylesheet is `src/index.css`.

The current public shell is `PublicLayout`, which supplies one header, a main landmark and one footer. Home, projects, project details and contact use that shell themselves. About and gallery routes wrap their page content in it at route level. Keep this ownership convention explicit: **a route or page owns the public shell, never both**. The earlier nesting risk was `Gallery` inside `SimplePage` when both supplied `PublicLayout`; `SimplePage` is now content-only and the gallery route wraps exactly once.

Current prototype-specific constraints:

- `demoProjects` contains two sample listings, both explicitly demo data.
- The image URLs are generic Unsplash landscapes, not property-site photos. Keep the illustrative label visible and do not call them actual project photography.
- The existing `src/assets/hero.png` is a Vite scaffold illustration, not an appropriate property hero asset.
- Phone and WhatsApp numbers are now environment-configured; absent values should route people to the contact form rather than show a fictional number.
- Public admin links/screens are still a prototype. Keep admin shell visually distinct and do not imply authentication is production-ready.
- No separate screenshot/design reference files were present in the repository at inspection time.

## Visual direction

A premium Hyderabad real-estate identity rooted in land, documentation and direct human guidance. Use large genuine project imagery, confident navy typography, warm neutral space, restrained green for action and status, and gold only for fine emphasis. Prefer a small number of strong, carefully composed content sections over many generic feature cards.

Do not borrow a competitor's exact layout, imagery, copy, iconography or brand marks.

## Colour tokens

| Token             |       Hex | Use                                                 |
| ----------------- | --------: | --------------------------------------------------- |
| `brand.navy-950`  | `#10233F` | Admin navigation, dark CTA block, footer            |
| `brand.navy-900`  | `#163252` | Primary headings, public header text                |
| `brand.navy-700`  | `#284A67` | Secondary controls, subdued emphasis                |
| `brand.green-800` | `#176044` | Main CTA and confirmed positive action              |
| `brand.green-700` | `#207451` | Hover/focus state, links where contrast passes      |
| `brand.green-100` | `#E9F2EC` | Subtle green panel and neutral success status       |
| `brand.gold-600`  | `#A9823E` | Small accent, eyebrow rule, verified highlight only |
| `brand.gold-100`  | `#F5F0E4` | Occasional restrained highlight background          |
| `surface.white`   | `#FFFFFF` | Cards, nav, primary canvas                          |
| `surface.canvas`  | `#F6F7F5` | Main page background                                |
| `surface.subtle`  | `#EEF1EE` | Filter bars and quiet section alternation           |
| `text.primary`    | `#1B2735` | Body text on light surface                          |
| `text.secondary`  | `#596777` | Secondary body text; maintain readable contrast     |
| `border.default`  | `#DCE2DF` | Input/card dividers                                 |
| `status.warning`  | `#8A5A13` | Unverified/pending state with text label            |
| `status.error`    | `#A33B35` | Errors and destructive confirmation                 |

Use gold for less than a tenth of the visible interface. Never use colour alone to communicate status. Verify text contrast against WCAG 2.2 AA; target at least 4.5:1 for normal text and 3:1 for large text and meaningful controls.

## Typography

- Latin display and UI: **Manrope**, with system fallbacks.
- Telugu: **Noto Sans Telugu**, with `Nirmala UI`, then system fallbacks.
- Body font should be comfortable and neutral. Do not use condensed or overly geometric display fonts for long copy.
- Load fonts with a robust fallback; do not block content or canvas export while remote fonts load. For banner export, await `document.fonts.ready` and check for the Telugu family before rendering.

### Type scale (desktop / mobile)

| Role            |  Desktop |   Mobile | Weight / line-height           |
| --------------- | -------: | -------: | ------------------------------ |
| Hero display    | 56–64 px | 36–42 px | 600–700 / 1.04–1.12            |
| Page title      | 44–52 px | 34–40 px | 650–700 / 1.1                  |
| Section heading | 32–40 px | 27–32 px | 650 / 1.15                     |
| Card heading    | 20–24 px | 19–22 px | 650 / 1.25                     |
| Body lead       | 18–20 px | 17–18 px | 400–500 / 1.65                 |
| Body            |    16 px |    16 px | 400 / 1.6                      |
| Metadata        | 13–14 px | 13–14 px | 500 / 1.45                     |
| Eyebrow / label | 12–13 px | 12–13 px | 700 / 1.4; avoid long all-caps |

Avoid body copy below 15–16 px and interactive labels below 14 px. Ensure Telugu lines have generous line height and do not crop vowel signs or conjuncts.

## Layout, grid and spacing

- Base spacing unit: 4 px. Common rhythm: 8, 12, 16, 24, 32, 48, 64, 80 px.
- Public content max width: 1280 px; long-form text max width: 760–820 px.
- Desktop outer gutter: 32–48 px; tablet: 24 px; mobile: 16–20 px.
- 12-column desktop grid with 24 px gutters; tablet 8 columns; mobile 4 columns with 16 px gutters.
- Section padding: desktop 64–80 px vertical, mobile 40–52 px.
- Use alignment to establish rhythm; do not vertically center every section or leave large blank bands between content.
- Card radius 10–14 px; large hero/image surface 14–20 px. Border is subtle; shadows are low contrast and reserved for hover/elevation.
- Admin uses a denser 8 px-based rhythm and persistent navigation rather than public editorial spacing.

## Component standards

### Buttons and links

- Primary: solid professional green, white label, 46–50 px minimum height, 8 px radius.
- Secondary: white/neutral surface with navy label and visible border.
- WhatsApp: green with icon and explicit label; only use a `wa.me` URL when configured.
- Text link: navy/green with clear hover/focus and optional directional icon.
- Destructive: red, only in confirmation contexts.
- Minimum interactive target: 44×44 CSS px. Keep CTA labels action-oriented and unambiguous.
- Include loading, disabled, hover, active and keyboard-focus-visible states.

### Cards

- Listing card emphasizes image, title, locality, ownership/source badge, stage/status, price or “Enquire for price”, plot/property facts, detail CTA and optional WhatsApp CTA.
- Avoid excessive card nesting. A card should be one semantic article with one main detail link and separately operable actions.
- Use visible tags for `Own project` and `Brokerage`; separately show lifecycle stage such as `Upcoming`, `Ongoing`, `Completed`, or availability. Do not conflate ownership with project stage.

### Forms

- Labels stay visible above controls; placeholders supplement labels and never replace them.
- 46–50 px controls, clear focus outline, useful field-level errors and a summary on submit if needed.
- Use optional/required indicators, consent wording and submission feedback.
- On mobile, use one column and appropriate input types/input modes. Keep form actions within easy reach.

### Navigation

- Public navigation is concise: Projects, Properties (if individual listing inventory is enabled), About, Gallery, Contact; English-only with one highlighted enquiry action.
- Public navigation is concise: Projects, Properties (if individual listing inventory is enabled), About, Gallery, Contact; English-only with one highlighted enquiry action.
- Admin navigation is a separate application shell, not a public header with admin links added.
- Mobile menu must support Escape, focus visibility, outside dismissal where practical, and route selection close.

## Imagery

- Use actual project imagery supplied/verified by the owner for public project galleries and listing cards.
- Until then, use a neutral illustrated placeholder or clearly labelled stock/demo images. Never place generic landscape imagery in a layout that implies it is a real property site.
- Suggested aspect ratios: property hero 16:9 or 3:2; listing card 4:3; gallery 4:3 with a small 3:2/16:9 feature image; project logo/mark 1:1; brochure/document preview 3:4.
- `object-fit: cover` with owner-adjustable focal point. Do not crop away key site context. Use `object-position` per image when configured.
- Serve responsive sizes and modern formats where available; lazy-load below-fold media; eager-load only the primary hero. Provide descriptive alt text for informative images, empty alt for decorative backgrounds.
- State image provenance in admin media metadata: actual site photo, owner-provided render, licensed illustrative asset, or demo placeholder.

## Public site shell

- One global public header and one global public footer on each public route.
- Use one consistent ownership pattern: either route layout wraps page content, or page component uses `PublicLayout`; never mix wrappers on a single page.
- Header: wordmark, short nav, configured call/WhatsApp CTA. Public content is English-only. Sticky only if it does not reduce mobile viewport or obscure anchors.
- Header: wordmark, short nav, configured call/WhatsApp CTA. Public content is English-only. Sticky only if it does not reduce mobile viewport or obscure anchors.
- Footer: business identity, Hyderabad location only as configured, route shortcuts, contact links only when configured, legal/privacy links and copyright.
- Use semantic `header`, `nav`, `main`, `footer`, skip link and a single H1 per route.

## Admin experience

- Separate visual language: navy sidebar/rail, white or light-neutral workspace, restrained green action state. Avoid public-site hero treatment.
- Dashboard prioritizes next actions: new enquiries, follow-ups, projects by stage, media and recent activity. Use realistic empty states, not fabricated metrics.
- Project editor uses grouped sections, persistent draft/save state, publish checklist and an explicit public preview.
- Access, saving and errors should be visible. Never imply secure login until Supabase Auth and route authorization are actually active.

## Marketing Studio

- Dedicated workspace with top context bar (project, output format, save/export) and a clear canvas/editor split.
- Desktop: project/template/content controls in a left rail, center preview canvas with zoom/fit, optional right property panel for selected element/settings. Target canvas roughly 55–65% of working width.
- Mobile: compact project/template selection, full-width preview, controls below in collapsible groups; always keep preview/export reachable.
- Use actual project media first. AI-generated imagery, if later added, is optional illustrative background only; label it as AI-generated and never imply it depicts the actual property.
- Preview the correct output aspect ratio and safe areas. Provide editable text, language, contrast/overlay and image crop controls. Export must preserve Telugu glyphs and avoid clipped text.

## Motion and interaction

Keep motion functional and understated: 140–220 ms transitions, no parallax requirement, no autoplay background video, respect `prefers-reduced-motion`. Use motion for state feedback rather than decoration.
