# Keshav Projects — UI/UX Specification

**Status:** Proposed product and interface specification for the existing application. This is a design/architecture document only; it does not prescribe replacing the application or claim unimplemented backend behavior is live.

## 1. Scope and product model

Keshav Projects has two operating models:

1. **Own projects** — Keshav Projects is the project owner/developer.
2. **Brokerage** — the project or property belongs to a third-party owner/developer and is represented by Keshav Projects.

The public experience must separately communicate **source/ownership** and **lifecycle/availability**. A listing may be an own project or brokerage listing and may be upcoming, ongoing, completed, or an individual property for sale. Use badges and filters that expose both facts. Never imply ownership, authorization or exclusive representation unless recorded and verified.

The product has two experience surfaces:

- **Public website:** project discovery, property details, trust/transparency, and contact/site-visit conversion.
- **Private owner dashboard:** operational tools for projects, media, enquiries, settings and marketing. It must use a distinct layout and denser information architecture.

## 2. Existing application inspection

### Current stack and structure

- React + TypeScript + Vite; React Router is currently declared in one app component.
- Tailwind CSS v4 is integrated, with extensive custom CSS in `src/index.css`.
- TanStack Query, Supabase JS, React Hook Form, Zod, i18next, Lucide, QRCode, Vitest and Testing Library are installed.
- Public/admin route elements and feature code currently reside in `src/app/App.tsx`; public shell is `src/components/Layout.tsx`; sample projects are `src/data/demoProjects.ts`; contact configuration is `src/config/business.ts`.
- Existing route set includes `/`, `/projects`, `/projects/:slug`, `/about`, `/gallery`, `/contact`, legal pages and admin routes including login, dashboard, projects, media, marketing, leads and settings.

### Current findings and inconsistencies

- The public shell ownership was inconsistent: the page wrapper `SimplePage` had once contained a `PublicLayout`, while the gallery route also wrapped the page. That caused nested header/footer. The inspected current implementation has moved `SimplePage` to content-only and the route adds a single layout; maintain this rule for all future public routes.
- The current `Home`, `ProjectsPage`, `ProjectDetail` and `EnquiryPage` components supply their own public layout. About, gallery, legal pages and the public 404 are wrapped at route level. This works now but is easy to regress; select and document one pattern when route/layout modules are extracted.
- The application route file has public and admin components interleaved. This is acceptable for the prototype but should be separated into public routes/layout, admin routes/layout, and feature pages as implementation grows.
- Admin pages currently have a distinct shell, but authentication is prototype/UI-only and must not be presented as protected until Supabase Auth and authorization are connected.
- `demoProjects` has two illustrative projects. Their Unsplash images are generic landscapes, not verified project photography. Gallery and hero must continue to label them illustrative. The Vite starter illustration in `src/assets/hero.png` is not a real-estate asset.
- The live existing website communicates a project at Bharath Future City / Kadthal–Maisigandi and has contact numbers, project imagery and claims about approvals, documentation, price and appreciation. Those statements need owner/legal verification and current business confirmation before migration to this new site. Do not copy unverified claims into the new design.
- Business settings currently expose configurable phone/WhatsApp values through environment configuration. A future owner dashboard should hold editable settings securely, with environment values serving as local/default configuration only.
- No application design screenshots were found in the repository at inspection. The prior Vite starter illustration is not a suitable visual reference.

## 3. Reference research (inspiration only)

Reviewed public-facing structure and content patterns from:

- Existing business site: [keshavprojects.com](https://keshavprojects.com/)
- DLF: [dlf.in](https://www.dlf.in/)
- Godrej Properties: [godrejproperties.com](https://www.godrejproperties.com/)
- Magicbricks: [magicbricks.com](https://www.magicbricks.com/)

Relevant general patterns: prominent project discovery and site-visit CTA, editorial project photography, clear project detail pages, locality browsing, distinct informational/legal content, and disclosure that renderings/illustrative imagery are not actual photography. Keshav Projects should adapt these principles to an owner-operated local business, not replicate any reference site's layout, assets, prose or brand.

## 4. Brand and visual direction

Build a premium, trustworthy Indian real-estate identity: local, clear, considered, and approachable. Avoid loud “investment return” messaging, generic SaaS dashboards, and decorative claims. Primary surfaces are light neutral; navy anchors the brand; green marks action; gold is a small accent.

Use the token system in `DESIGN_SYSTEM.md`. Color should support text hierarchy and actions, not substitute for labels or verification disclosures.

### Brand voice

- Clear, helpful, factual, non-pushy.
- Prefer “Explore project details”, “Ask about availability”, and “Request a site visit”.
- Avoid guaranteed appreciation, urgency, legal/approval claims, precise distances or amenity claims without current owner evidence.
- Explicitly label third-party brokerage inventory and demo imagery.

## 5. Information architecture and navigation

### Public navigation

1. Projects
2. Properties (optional until individual inventory is available)
3. About
4. Gallery
5. Contact
6. English-only public website; no language switch

- Header: wordmark, short nav, configured call/WhatsApp CTA. Public content is English-only. Sticky only if it does not reduce mobile viewport or obscure anchors.

7. One high-priority configured contact action (WhatsApp, otherwise enquiry form; phone may appear when configured)

Avoid more than five primary text links on desktop. Put privacy, terms, sitemap, social and supplementary links in the footer.

### Project discovery filters

- Listing type: Projects / Individual properties.
- Relationship: Own project / Brokerage.
- Lifecycle: Upcoming / Ongoing / Completed.
- Availability: Available / Enquire / Sold out or unavailable, only if maintained and verified.
- Category, location and keyword search, based on actual project data.

Keep filters compact and usable on mobile as a filter drawer or stacked controls. Include an obvious clear/reset action and a no-results state.

## 6. Public page specifications

### 6.1 Homepage `/`

1. Single global header.
2. Hero: clear location-neutral or verified locality proposition; large actual project photo only when available; distinguish illustrative media; concise supporting copy; primary “Explore projects”; secondary WhatsApp/enquiry CTA.
3. Portfolio entry selector: own projects, brokerage projects, individual properties, only for inventory that exists.
4. Featured/current projects: 2–4 curated listings with ownership/source, stage, location, image, plot/property facts and detail CTA.
5. How Keshav Projects helps: concise process, not unverifiable awards/tenure statistics.
6. Project image preview: sourced from project media records, not arbitrary landscape assets.
7. Transparency section: documented facts, source, verification and illustrative image disclosures.
8. Prominent contact/site-visit CTA.
9. Single global footer.

The homepage should establish customer trust before listing multiple sections. Keep content within the shared max width, vary composition deliberately, and avoid stacking redundant feature-card grids.

### 6.2 Projects `/projects`

- Intro with page title and a one-sentence explanation.
- Search and filters as above.
- Result count where useful; loading skeleton only when fetching remote data; error with retry when remote request fails; intentional empty state when no listings exist; no fake “success” values.
- Listing card: image, project/property name, locality, source badge, lifecycle/status badge, plot/property size, price or “Enquire for price”, detail CTA and contextual enquiry/WhatsApp CTA.
- Use only saved owner-provided data. Hide unavailable optional facts rather than filling with invented text.
- Make whole-card navigation clear without nested interactive links. Keep contact action a separate control.

### 6.3 Project/property detail `/projects/:slug`

- Breadcrumb and one H1; gallery hero with captions/provenance.
- Name, location, source/owner relationship, lifecycle/status and project type.
- Sticky or clearly grouped enquiry panel on desktop, inline CTA block on mobile.
- Facts: plot/property sizes, price guidance, availability, map, landmarks, connectivity, amenities, approvals and registration only when supplied and verified.
- Mark third-party brokerage source and authorization details accurately.
- Documents use secure links if private; public brochure links only when explicitly intended.
- Project description, FAQ, location/map and related projects.
- Share/copy URL, call and WhatsApp actions with project-specific prefilled context. If phone or WhatsApp is not configured, route to contact form.
- Unknown slug renders a true not-found state rather than silently displaying the first demo project.

### 6.4 About `/about`

- Business introduction that does not fabricate founding date, company history, award, years of experience or sales record.
- Explain the two models: own developments and third-party brokerage, with clear source disclosure.
- Explain process: understand needs → provide available verified facts → arrange site visit → answer follow-up questions.
- Explain transparency standard and how to confirm project documentation.
- Local expertise section uses only owner-confirmed local coverage. Until confirmed, say the business is Hyderabad-based, as known, and avoid claiming special area knowledge.
- Contact/site-visit CTA and configured contact details.

### 6.5 Gallery `/gallery`

- Group media by project/property, with project name and locality.
- Each media item carries `actual photo`, `owner-provided render`, or `illustrative/demo` provenance. Demo/stock imagery must never be shown as a real site photo.
- Consistent 4:3 gallery tiles and one selected wide feature media item; keyboard-operable lightbox with caption, alt text, close button and Escape dismissal.
- Contextual “Explore project” and project-specific enquiry CTAs per group.
- If no real photos exist, show a designed empty/demo state instead of pretending stock scenes belong to a project.

### 6.6 Contact `/contact`

- Friendly introduction and clear response expectations only if business confirms them.
- Form: name, mobile, optional email, enquiry kind, project/property, message, optional site-visit date, consent.
- Inline validation, submit progress, success, failure/retry and anti-spam behavior.
- Show phone/address only when confirmed/configured. WhatsApp fallback may open a prefilled message, never use a made-up number.

## 7. Private owner dashboard

The admin is a different product surface, using its own `AdminLayout` and route guard. It must not inherit the public header/footer. Recommended desktop layout: 240–260 px navy sidebar, compact top toolbar, scrollable light-neutral workspace, content max-width appropriate to data tables. Mobile: compact header with accessible menu/drawer, single-column content and overflow-safe tables/cards.

### Admin navigation

- Overview
- Projects & properties
- Media library
- Marketing Studio
- Enquiries / site visits
- Business settings

### Dashboard overview

- Real aggregate counts only; no hardcoded metrics in a live-labelled dashboard.
- Follow-ups due, new enquiries, projects grouped by ownership/source and stage, quick actions and recent activity.
- Helpful empty state directs owner to create a project or connect data.

### Project management

- Project type: project or individual property.
- Source: own or brokerage; broker owner/agency and relationship evidence where relevant.
- Lifecycle and availability separately modeled.
- Draft/review/published/archive workflow with a publish checklist and confirmation.
- Grouped editor: basics, media, description/languages, location, plot/property facts, pricing, status, verified legal/approval information, documents, SEO.
- Media upload includes provenance and alt-text; cover selection, reorder, preview.
- Public preview should use same project page component/data contract.

### Leads and visits

- Table/list with search, filters, status, project, date, next follow-up and assigned owner (future-ready).
- Detail panel with consent, enquiry history, notes, phone/WhatsApp launch, status update and visit schedule.
- Exports and personal data access restricted to authorized owner roles.

## 8. Marketing Studio

A dedicated workbench, not an ordinary admin form and not a public route. Keep its header, navigation and editing state independent from the public site.

### Core workflow

1. Choose project/property from saved records.
2. Select content goal/template and target channel/aspect ratio.
3. Start with real project photographs; clearly mark any illustrative/AI image.
4. Edit language, headline, description, CTA and verified facts.
5. Preview all content in the output ratio and inspect safe areas.
6. Save draft, duplicate, export PNG and copy channel-specific caption/share URL.

### Layout

- Desktop: left rail for project/template/content controls (280–340 px); center canvas/preview gets the majority of available width; optional right inspector for selected element appearance and alignment.
- Tablet: collapsible side panels and more canvas width.
- Mobile: step-based or accordions (Project → Template → Content → Preview/Export); do not squeeze desktop three-column layout into narrow screens.
- Canvas controls: zoom/fit, background image/crop/focal point, overlay opacity, safe margins, logo, font sizes, text placement/alignment and export size.
- Preserve undo/redo where feasible and warn before navigating away from unsaved design.
- Accessibility: provide equivalent text controls for canvas settings; keyboard-accessible template selection; announce export success/failure.

AI-generated backgrounds are optional and future-facing. They must be labeled illustrative, must not be described as actual project photography, and may not invent project facts. The application must remain useful without any AI API.

## 9. Responsive breakpoints and behavior

Use content-driven breakpoints rather than device labels. Suggested starting points: 640 px, 768 px, 1024 px and 1280 px.

- **Wide desktop (≥1280):** editorial two-column hero, 12-column content grid, 2–3 project cards per row depending on card width.
- **Desktop/tablet (768–1279):** reduce gutters, hero may rebalance to 50/50; project grid 2 columns; admin sidebar remains but may narrow/collapse.
- **Mobile (<768):** single-column content, compact hero image, stacked CTA pair or horizontal pair when both fit, filter drawer/stack, project cards with readable image/facts, bottom actions only if they do not obscure page content, keyboard-safe menu/lightbox.
- Ensure no horizontal overflow at 320 CSS px, and test at common Android/iOS viewport widths.
- Telugu text expansion and larger font settings must not break buttons, nav or cards.

## 10. Shared design system requirements

Use `DESIGN_SYSTEM.md` as the token/component source. The key implementation constraints are:

- Navy/white/green with restrained gold.
- Manrope + Noto Sans Telugu fallbacks.
- 16 px minimum standard body text, 44 px minimum controls.
- 1280 px public max width, 16 px mobile gutters.
- Genuine project imagery or provenance-labelled illustration.
- One header/footer per public page and zero public shell around private admin routes.
- No invented phone/contact details, company history, project status, approvals, returns or pricing.

## 11. Accessibility and content safety

Target WCAG 2.2 AA:

- Semantic landmarks, skip link, heading order, one H1, descriptive page title and visible focus.
- Full keyboard support for menus, forms, filters, dialogs and lightbox; Escape closes modal/menu where appropriate; focus is restored after dialogs.
- Accessible names for icon-only buttons; labels for inputs; error text associated to controls; announce async status.
- Sufficient contrast, non-colour status cues, reduced-motion support, alt text and captions.
- Focus must not be hidden beneath sticky header or mobile CTA.
- Avoid autoplay media, flashing, and unnecessary transitions.
- Telugu content must use a shaping-capable font and be tested in real browser/device; do not rely on canvas fallback without font readiness.

## 12. Design QA and acceptance checklist

### Layout and routes

- Each public path renders exactly one `header.site-header` and one `footer.site-footer`.
- Admin pages render neither public header nor public footer and show the admin shell only.
- Direct navigation/reload works on all React Router routes in the configured hosting fallback.
- Unknown project slug returns a not-found page.

### Content and conversion

- Own/brokerage source and lifecycle stage are distinct and visible.
- Project-level image provenance and demo disclosure are accurate.
- WhatsApp/call actions use configured numbers only; absent configuration falls back to contact.
- Project detail copy/share links point to that project.
- No unverified business or legal claims appear as facts.

### Visual/responsive

- Check 1440, 1024, 768, 390 and 320 px widths.
- No overflow, clipped Telugu glyphs, cropped focus, inaccessible contrast or excessively narrow content.
- Project card and gallery aspect ratios align consistently.
- Public and admin visual systems are visibly distinct.

### Quality

- `npm run lint`
- `npm run typecheck`
- `npm run test`
- `npm run build`
- Component tests assert unique shell count on more than one public route, and assert absence of public shell in admin routes.
- Browser checks cover public home/projects/about/gallery/contact, admin login/dashboard/projects/marketing/leads and mobile navigation.

## 13. Proposed implementation sequence (after design approval)

1. Freeze tokens and shell ownership; document route layout contract.
2. Model project/property types for own vs brokerage and lifecycle independently.
3. Extract public pages and admin features from the monolithic app route file without changing working behavior.
4. Replace generic demo imagery with owner-provided property media or explicit illustrative placeholders.
5. Refine public homepage, search/filter/listing details, About and Gallery against this specification.
6. Refine admin shell and project editor; connect authentication and data only with configured Supabase.
7. Build Marketing Studio workbench around the project media and fact model.
8. Expand route, accessibility, responsive and interaction tests.

This specification is the design baseline; it is not evidence that the planned data, authentication, AI or production integration already exists.
