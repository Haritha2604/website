# Zalaris Website Structure (KT)

Purpose-built overview for onboarding engineers. Covers how the site is assembled, where content lives, and the usual extension points.

## Tech Stack & Conventions

- Next.js 15 with the **Pages Router** for the public site and a minimal **App Router** surface for sitemaps and Studio mounting.
- TypeScript everywhere; React 18; Tailwind CSS with custom utilities plus a small amount of scoped `style jsx` for bespoke effects.
- Sanity v4 as CMS (`next-sanity` client, presentation mode, preview tokens). Multi-locale setup for `en`, `de`, `pl`.
- Tooling: ESLint/Prettier, Vitest, Playwright (configs present), Husky + lint-staged, ISR by default (`lib/revalidate.ts`).

## Coding Standards (naming)

- General: Prefer lowerCamelCase for variables, params, and data objects across frontend code, API routes, and GROQ aliases; avoid ALL_CAPS or snake_case for these. Use PascalCase only for React components, schema/type names, and enums. Environment variables remain UPPER_SNAKE as required by Next/Sanity.
- Filenames: Favor kebab-case for pages/routes (e.g., `thank-you.tsx`) and lowerCamelCase where Next/Sanity expect it (`[...slug].tsx`, `sanity.client.ts`). Keep React components in PascalCase filenames in shared UI (e.g., `HeroBlock.tsx`, `BlockRenderer.tsx`). Avoid uppercase or snake_case filenames.
- Frontend React: Components stay PascalCase (`HeroBlock`, `ModularPageTemplate`), while hooks/state/handlers are lowerCamelCase (`useNavigation`, `searchParams`, `pageData`). Prop/type declarations use PascalCase interfaces/types; avoid uppercase variable names in JSX unless referring to a component.
- Backend/API logic: Handler functions export as defaults, but helpers and locals stay lowerCamelCase (`navigationQuery`, `requestUrl`, `client`). Request/response parameters should be short lowerCamelCase (`req`, `res`, `nextRequest`). Constants that mirror env keys can use uppercase, but computed values should stick to camelCase.
- GROQ and data layer: Field aliases and params use lowerCamelCase to match TypeScript shapes (`pageUrl`, `featuredWebcast`); fragments keep camelCase `*Fields` naming. Avoid uppercase names inside `select` projections and when defining reusable query snippets.

## High-Level Flow

1. Editors manage content in Sanity (navigation, landing pages, modular `dynamicPage` documents, resources, etc.).
2. Next static generation pulls data via `lib/sanity.client.ts` + GROQ snippets in `lib/queryFields.ts` / `lib/sanity.queries.ts`.
3. Layout components render CMS data; Tailwind theme (`tailwind.config.js`) supplies brand tokens and utility classes.
4. Preview/Draft: `/api/draft` enables draft mode; `_app.tsx` wraps pages with `PreviewProvider` and `VisualEditingProvider`, plus an “Exit draft mode” button.
5. Publishing: ISR revalidation window is driven by env (`NEXT_REVALIDATE_SECONDS` / `NEXT_PUBLIC_REVALIDATE_SECONDS`), with webhook-based invalidation at `pages/api/revalidate.ts`.

## Directory Map (what matters most)

- `pages/` – Core routes (home, thank-you pages, marketing landing pages) and **API routes** (`api/revalidate.ts`, draft endpoints, Zapier forwarder). The dynamic catch-all `pages/[...slug].tsx` renders CMS-driven modular pages.
- `app/` – App Router endpoints for XML (`sitemap.xml/route.ts`, `sitemap-index.xml/route.ts`) and Studio layout (`app/studio`). Uses `force-dynamic` to read `request.url` at runtime.
- `components/` – Shared UI (header/footer, CTA buttons, cards) plus the **ModularPage** system (`components/ModularPage/*`). `WideLayout` wraps the site chrome; `Seo` sets metadata.
- `components/ModularPage/blocks/` – React blocks that map 1:1 to Sanity block schemas (e.g., `ZalarisModelBlock.tsx`, `HeroBlock.tsx`). `BlockRenderer.tsx` switches on `_type`.
- `schemas/` – Sanity schema definitions. `schemas/blocks` defines modular blocks; `schemas/pages` and `schemas/resources` hold document types; `sanity.config.ts` stitches everything together (plugins, i18n, singleton restrictions).
- `lib/` – Data layer: Sanity client config (`sanity.api.ts`, `sanity.client.ts`), GROQ fragments/queries (`queryFields.ts`, `sanity.queries.ts`), domain logic (redirects, glossary client, types).
- `hooks/`, `utils/`, `templates/` – Helpers, small utilities, and page-specific UI fragments.
- `styles/` – Global Tailwind entry (`globals.css`) and generated CSS (`dist.css`); fonts live in `/fonts`.

## Routing & Navigation

- **Home**: `pages/index.tsx` fetches `landingPage` + navigation + Cision news (locale-aware).
- **CMS-driven pages**: `pages/[...slug].tsx` pulls `dynamicPage` by slug and locale, builds paths via `getDynamicPageSlugs`, and renders `ModularPageTemplate` -> `BlockRenderer`.
- **Static/special pages**: Misc marketing/utility routes (legal, thank-you, surveys) live under `pages/` in their own folders.
- **Middleware** (`middleware.ts`): Enforces host normalization, language-domain redirects (e.g., `/de` on `.com` → `.de`), and applies Sanity-managed redirects from `lib/redirects.ts` with a 10m cache.
- **next.config.mjs**: Sets i18n domains, image host allowlist, and global redirects (www → apex, consulting host → main site).
- **Sitemaps**: `app/sitemap-index.xml` lists locale sitemaps; `app/sitemap.xml` builds per-locale URLs (including Cision news) and skips `noindex` content.

## Sanity Content Model (what to know first)

- `dynamicPage` documents power modular pages. Key fields: `title`, `slug.current`, `language`, `seo`, and `builder` (array of blocks).
- Block schemas live in `schemas/blocks` and are registered via `dynamicPageBlocks` in `schemas/blocks/index.ts`. Common base fields come from `blocks/shared/baseFields` (e.g., `anchorId`, `className`, `includeAnimation`).
- Example: `schemas/blocks/zalarisModelBlock.ts` defines a themed card trio + hero image; the React counterpart is `components/ModularPage/blocks/ZalarisModelBlock.tsx`.
- Navigation menus come from `navigation_v2` documents (queried by locale in `getMenus`).

## Rendering Pipeline for Modular Pages

1. GROQ: `dynamicPageBySlugQuery` in `lib/sanity.queries.ts` pulls `dynamicPageFields` (fields assembled in `lib/queryFields.ts`).
2. Type safety: block shapes live in `lib/types.ts` (`DynamicPageType`, individual block types).
3. React: `components/ModularPage/ModularPageTemplate.tsx` wraps with `Seo`, `Head`, and `WideLayout`, then passes `builder` to `BlockRenderer.tsx`.
4. Blocks: each `_type` case in `BlockRenderer` renders a block component; blocks usually lean on Tailwind classes, with occasional inline styles/animations.

### Adding/Adjusting a Block

1. Schema: add or edit a block under `schemas/blocks`, then export via `dynamicPageBlocks`.
2. Data: extend GROQ fragments (`lib/queryFields.ts`) and expose via `lib/sanity.queries.ts`.
3. Types: add/update block interfaces in `lib/types.ts`.
4. UI: build the React block in `components/ModularPage/blocks` and register it in `BlockRenderer`.
5. Studio: ensure `sanity.config.ts` includes the block (covered when using `dynamicPageBlocks`). Re-run `npm run type-check` to catch mismatches.

## Layout, Styling, and Assets

- Global styles live in `styles/globals.css` (font reset + helper classes). Brand tokens, spacing, typography utilities, container widths, and animations are defined in `tailwind.config.js` (note `.mp-container`, `.mp-h{1..5}`, ripple/scroll animations).
- `WideLayout` (`components/WideLayout.tsx`) handles chrome: `Navbar2`, `Footer`, fixed CTA buttons, and a newsletter modal trigger.
- Images: `SanityImage` helper is used throughout; remote patterns are configured in `next.config.mjs`.

## Data Freshness, Preview, and SEO

- ISR: default interval from `lib/revalidate.ts` (10s locally, 300s elsewhere unless env overrides).
- Webhook revalidation: `pages/api/revalidate.ts` maps Sanity document types to paths to revalidate after content updates.
- Draft mode: `pages/api/draft` / `pages/api/disable-draft` toggle preview cookies; `_app.tsx` shows an exit button while in preview.
- SEO: `components/Seo` consumes `page.seo`; OpenGraph images come from per-page metadata (no custom OG API route). Middleware/domain rules keep canonical hosts clean.

## Localization

- Next i18n config with per-domain defaults (`zalaris.com`, `zalaris.de`, `zalaris.pl` and testing equivalents).
- Dynamic pages carry a `language` field; `getStaticPaths` sets `locale` per document. Middleware and sitemap routes respect locale domains.
- Google site verification meta is chosen per locale in `_document.tsx`.

## Developer Workflow (quick start)

- Install deps: `npm install`; run dev: `npm run dev`. Ensure `.env.local` includes Sanity project/dataset IDs, preview token, webhook secret, base URL, and revalidate seconds.
- Quality gates: `npm run lint`, `npm run type-check`, `npm run test` (Vitest), `npm run format`. Husky runs lint-staged + type-check on commit/push.
- When touching content models, keep `lib/types.ts`, `lib/queryFields.ts`, and `BlockRenderer` in sync to avoid runtime nulls on undefined fields.
- For redirects, add entries in Sanity (consumed via `lib/redirects.ts`) or update `next.config.mjs` for hard redirects; middleware cache is 10 minutes.

## Key Files (fast lookup)

- `pages/[...slug].tsx` – CMS-driven modular pages (ISR).
- `components/ModularPage/BlockRenderer.tsx` – Maps block `_type` to React components.
- `schemas/blocks/*.ts` – Sanity block schemas; mirrored components in `components/ModularPage/blocks/*.tsx`.
- `lib/sanity.client.ts` / `lib/sanity.queries.ts` / `lib/queryFields.ts` – Data fetching and GROQ fragments.
- `components/WideLayout.tsx`, `components/Head.tsx`, `components/Seo.tsx` – Chrome + metadata.
- `middleware.ts`, `next.config.mjs` – Host/locale handling and redirects.
- `app/sitemap.xml/route.ts`, `app/sitemap-index.xml/route.ts` – Runtime sitemap generation.
- `pages/api/revalidate.ts`, `pages/api/draft.ts`, `pages/api/disable-draft.ts` – ISR + preview controls.
