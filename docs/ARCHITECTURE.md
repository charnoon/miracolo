# MIRACOLO — Premium Headless E‑Commerce Architecture

**Version:** 1.0  
**Last Updated:** March 2025  
**Status:** Architecture Specification — Build-Ready

---

## 1. Brand & UX Interpretation

### Brand Essence

Miracolo is positioned as a luxury cigar house that feels **Italianate**, **literary**, **ritualistic** and **editorial** — not a generic tobacco retailer.

**Core qualities to embody:**
- **Italianate** — Subtle Mediterranean warmth, artisan lineage, Italian typography and naming
- **Cultivated** — Informed without being didactic; assumes a refined audience
- **Ritualistic** — Smoking framed as ceremony, moment, occasion — never casual consumption
- **Elegant** — Restraint, whitespace, fine lines, considered typography
- **Literary** — Story-driven, excerpt-like copy, philosophical undertone
- **Sensual but restrained** — Texture, aroma, tactility suggested; never explicit or loud
- **Heritage-aware** — History informs present; legacy without dust or nostalgia overload
- **Premium and editorial** — Closer to Monocle, The Gentlewoman, Loewe than to generic cigar shops

### Visual Vocabulary

| Element | Direction |
|--------|-----------|
| **Background** | Off-white (#F8F6F2), parchment (#F5F2EB), warm cream — never pure white |
| **Dividers** | 1px gold (#C9A962) or warm bronze lines; thin, elegant, never heavy |
| **Typography** | Refined serifs for headings (Cormorant Garamond, Playfair, or similar); clean sans for UI (optional: lightweight serif for body) |
| **Wordmarks** | Oversized, cinematic; hero treatments with ample negative space |
| **Imagery** | Large, cinematic, 16:9 or cinematic crops; editorial photography; subtle film grain or soft focus for atmosphere |
| **Rhythm** | Spacious vertical scrolling; editorial pacing; sections breathe |
| **Product grids** | Catalogue-style; two-column on desktop; thin borders; restrained metadata |

### UX Principles

1. **Slow over fast** — Transitions are deliberate; scroll feels measured
2. **Whitespace as luxury** — Empty space is intentional, not wasted
3. **Commerce woven into narrative** — Shop entry points feel natural, not transactional
4. **Minimal chrome** — Navigation and UI recede; content leads
5. **Tactile suggestion** — Hover states subtle; interactions feel physical
6. **Trust through craft** — Process, origin, compliance visible without feeling legalistic

---

## 2. Full Sitemap

### Recommended Structure

```
/                           → Home
/verify-age                 → Age verification gate (entry)
/shop                       → Shop index / All products
/shop/[collection]          → Collection (e.g. /shop/chapter-i)
/product/[handle]           → Product detail
/history                    → Brand history
/journal                    → Journal index
/journal/[slug]             → Journal article
/philosophy                 → About / brand philosophy
/craft                      → Process / making
/stockists                  → Stockist directory
/gifting                    → Gift bundles & notes
/contact                    → Contact / enquiries
/search                     → Search results
/account                    → Account dashboard (Shopify)
/account/login              → Sign in
/account/register           → Register
/cart                       → Cart
/checkout                   → Shopify-hosted checkout redirect
/faq                        → FAQ
/policies/shipping-returns  → Shipping & returns
/policies/terms             → Terms & conditions
/policies/privacy           → Privacy policy
/accessibility              → Accessibility statement
/cookie-preferences         → Cookie consent management
/404                        → 404 error page
```

### Page Naming Recommendations

| Original | Recommended | Rationale |
|----------|-------------|-----------|
| News | **Journal** | More literary, editorial; aligns with brand |
| Shop | **Catalogue** or keep **Shop** | "Catalogue" is elegant; "Shop" is clear commercially — recommend **Shop** for clarity with subtle "Catalogue" treatment in design |
| About | **Philosophy** | More conceptual, less corporate |
| History | **History** | Keep — clear, dignified |
| Craft | **Craft** or **Making** | Keep "Craft" — concise, premium |

### Merged / Consolidated Recommendations

- **Philosophy** subsumes "About" — single page for brand world, sensibility, values
- **History** can include: Timeline, Founder story, Chapter archive — as sections, not separate pages
- **Journal** subsumes News, Notes, Announcements — one editorial stream with categories/tags
- **Contact** can split by intent: Wholesale, Press, General — via tabs or form branches, not separate routes

---

## 2.1 Navigation System

### Primary Navigation (Desktop)

**Structure:** Flat, minimal — 4–6 links maximum.

| Link | Route | Notes |
|------|-------|-------|
| Shop | `/shop` | Entry to catalogue |
| History | `/history` | Brand story |
| Journal | `/journal` | Editorial |
| Craft | `/craft` | Process |
| Philosophy | `/philosophy` | Brand world |

**Recommendation:** History, Journal, Craft and Shop sit **equally** at the same level. No hierarchy; each is a distinct entry point. Philosophy can sit alongside or be slightly secondary (e.g. under About or in footer).

**Alternative lean structure:** Shop | History | Journal | Philosophy (Craft nested under Philosophy or as footer link).

### Secondary / Utility Links (Header)

- **Cart** — Icon + item count; always visible
- **Search** — Icon; opens overlay
- **Account** — Icon or "Account" text; links to `/account`

No account/login in primary nav; keep header sparse.

### Mega Menu

**Recommendation:** **Not appropriate** for this brand. Would introduce clutter. Use simple horizontal nav; collections surface on `/shop` via tabs/pills or within the shop page itself.

### Shop Collections Surfacing

- **Option A:** Horizontal tabs/pills below shop header — "All" | "Chapter I" | "Chapter II" | "Format" etc.
- **Option B:** Dropdown on "Shop" — single level only; lists 4–6 collections
- **Option C:** No collection nav in header; user discovers collections on `/shop` or via featured chapters on homepage

**Recommendation:** Option A — tabs on shop page keep header clean and put collection discovery in context.

### Footer Navigation

| Column | Links |
|--------|-------|
| **Discover** | Shop, History, Journal, Craft, Philosophy |
| **Support** | Contact, FAQ, Stockists, Gifting |
| **Legal** | Shipping & Returns, Terms, Privacy, Accessibility |
| **Newsletter** | Sign-up form (centred or in dedicated band) |

Optional: subtle brand statement or single line above or within footer.

### Mobile Menu

**Structure:** Full-screen overlay or slide-in drawer.

- Same links as primary nav
- Stack vertically, generous spacing
- Cart, Search, Account at top or bottom
- Footer links in collapsed accordion or secondary list
- Close affordance clear; backdrop dimmed

**Experience:** Slow reveal (300–400ms); no animation gymnastics. Serif headings for main links; optional gold underline on active.

---

## 2.2 Footer Architecture

### Information Hierarchy

1. **Primary:** Newsletter sign-up — elevated, centred or full-width band; minimal fields (email only for luxury simplicity)
2. **Secondary:** Navigation columns — Discover, Support
3. **Tertiary:** Legal links — small type, low contrast
4. **Quaternary:** Social links — minimal icons; optional "Follow" label
5. **Accent:** Brand statement — one line max; e.g. "Crafted with intention" or manifesto fragment

### Layout (Desktop)

```
┌─────────────────────────────────────────────────────────────┐
│  [Newsletter sign-up — centred, max-w-md]                   │
│  "Join our world" or similar — single line                  │
└─────────────────────────────────────────────────────────────┘
┌──────────────┬──────────────┬──────────────┬──────────────┐
│ Discover     │ Support      │ Legal        │              │
│ Shop         │ Contact      │ Shipping     │ [Socials]    │
│ History      │ FAQ          │ Terms        │              │
│ Journal      │ Stockists    │ Privacy      │              │
│ Craft        │ Gifting      │ Accessibility│              │
│ Philosophy   │              │ Cookie prefs │              │
└──────────────┴──────────────┴──────────────┴──────────────┘
                    MIRACOLO — [statement line]
```

### Layout (Mobile)

- Newsletter first (full width)
- Accordion for nav columns (optional) or stacked list
- Legal as compact list
- Social icons inline
- Statement at bottom

### Content Recommendations

- **Newsletter CTA:** "Join our world" / "Notes from the house" / "Stay informed" — avoid "Get 10% off"
- **Contact:** Email only, or link to /contact; no phone unless essential
- **Social:** Only channels that fit the brand (Instagram, perhaps); no clutter

---

## 3. Page-by-Page Architecture

### 3.1 Home

**Purpose:** Slow introduction to Miracolo; commerce entry points woven into narrative.

**Section order (top to bottom):**

| # | Section | Purpose | Content | Layout | Mobile |
|---|---------|---------|---------|--------|--------|
| 0 | Age gate | Legal compliance | Birth date entry, geo-aware | Full-screen modal / page | Same |
| 1 | Hero | Brand entry | Oversized wordmark, minimal nav | Full viewport, centred | Centred, scaled |
| 2 | Cinematic visual | Immersion | Full-width image/video | 100vw, 60–70vh | Same, crop to centre |
| 3 | Manifesto line | Brand statement | Single sentence or short paragraph | Centred, max-w-2xl | Same |
| 4 | Featured product | Commerce entry | One hero product + image | Split: image 60% / copy 40% | Stack, image first |
| 5 | Editorial block | Storytelling | Image + text module | Alternating split | Stack |
| 6 | History teaser | Depth | Excerpt + image, link to /history | Split or full-width | Stack |
| 7 | Chapter teaser | Collection narrative | Featured chapter + products | Horizontal scroll or grid | Horizontal scroll |
| 8 | Shop teaser | CTA | "Explore the catalogue" + 2–4 products | Grid, thin dividers | 2-column grid |
| 9 | Journal teaser | Editorial | 2–3 latest articles | Card grid | Stack |
| 10 | Stockist / Contact | Practical | Brief CTA, link to stockists + contact | Single row or split | Stack |
| 11 | Newsletter | Retention | Sign-up form | Centred, minimal | Same |
| 12 | Footer | Navigation, legal | Nav columns, links, subtle statement | Multi-column | Stack, accordion optional |

**Motion notes:**
- Hero: Fade-in wordmark, optional subtle parallax on scroll
- Sections: Staggered fade or slide-up on viewport entry (Intersection Observer)
- Transitions: 300–400ms ease-out; no bouncy or playful motion

### Homepage Section Specifications (Detailed)

| Section | Purpose | Content | Layout | Mobile | Motion |
|---------|---------|---------|--------|--------|--------|
| **Hero** | Brand entry; quiet authority | Oversized MIRACOLO wordmark, minimal nav (4–5 links), cart/search icons | Full viewport; wordmark centred; nav top-right or spread | Wordmark scales; nav collapses to hamburger | Fade-in wordmark 600ms; nav subtle fade |
| **Announcement** (optional) | Shipping, limited release, etc. | Single line; dismissible | Thin band below nav; gold border bottom | Same | Slide down on load; dismiss slides up |
| **Cinematic** | Immersion; world-building | Full-width image or video; no overlay text | 100vw × 60–70vh; object-fit cover | Same; centre crop preserves focal point | Optional Ken Burns or static |
| **Manifesto** | Brand statement | One sentence or short paragraph | Centred; max-w-2xl; generous padding | Same | Fade-up on scroll into view |
| **Featured product** | Commerce entry without pressure | Hero product image, title, short descriptor, price, "View" CTA | Split: image 60% / copy 40%; thin gold divider | Stack; image full-width first | Image subtle zoom on load; CTA hover gold underline |
| **Editorial block** | Storytelling rhythm | Image + text; alternating sides | 50/50 split; reverse on alternate | Stack; image first | Fade-up per block |
| **History teaser** | Depth; link to /history | Excerpt (2–3 sentences), archival image, "Read our history" | Split or full-width with centred text | Stack | — |
| **Chapter teaser** | Collection narrative | Featured chapter image, title, 2–4 products, "Explore Chapter" | Horizontal scroll or 2-col grid | Horizontal scroll; snap points | — |
| **Shop teaser** | CTA to catalogue | "Explore the catalogue"; 2–4 product cards; thin dividers | Grid with gold dividers; editorial spacing | 2-col grid | Product cards: image transition on hover |
| **Journal teaser** | Editorial credibility | 2–3 latest articles; image, title, excerpt | Card grid; restrained | Stack or 2-col | — |
| **Stockist / Contact** | Practical next step | "Find a stockist" + "Get in touch"; minimal | Single row or split | Stack | — |
| **Newsletter** | Retention | Email field; "Join our world" CTA | Centred; max-w-md | Same | — |

---

### 3.2 Shop

**Purpose:** Calm, catalogue-style browsing; strong imagery, minimal filters.

**Structure:**
- Intro header with optional collection tabs/pills
- Product grid (two columns desktop)
- Filter bar (horizontal or drawer)
- Pagination or "Load more"

**Filtering approach:**
- **Desktop:** Horizontal filter bar below header (recommended over persistent sidebar — keeps layout calm)
- **Mobile:** Drawer (slide from bottom); avoid persistent sidebar on small screens
- **Luxury principle:** Few filters — Collection, Format/Vitola, Strength, perhaps Chapter — avoid overwhelming

**Collection landing logic:** `/shop` shows all products; `/shop/[collection]` filters by collection handle. Collection pages include CollectionHero (image, title, description) then product grid. Featured collection can be pinned on `/shop` index.

**Product card content:**
- Primary image
- Product title
- Short descriptor (one line)
- Price
- Optional: Strength indicator, Format badge

**Hover:** Subtle image transition (slight scale or second image), thin gold border reveal.

**Collection landing:** Each collection can have hero image, title, short description, then product grid.

---

### 3.3 Product Detail Page (PDP)

**Purpose:** Rich, informative, sensual; trust-building and compliant.

**Sections (order):**

| # | Section | Content | Layout |
|---|---------|---------|--------|
| 1 | Gallery | Large images, optional video | 50% width, sticky on desktop |
| 2 | Purchase module | Title, descriptor, price, variant, qty, ATC | 50% width, sticky on desktop |
| 3 | Trust bar | Age notice, shipping note | Below purchase |
| 4 | Accordion | Blend notes, origin, ritual, storage | Collapsible |
| 5 | Story section | Chapter, narrative, philosophy | Full-width or split |
| 6 | Related products | 2–4 items | Horizontal scroll or grid |
| 7 | Recently viewed | Optional | Horizontal scroll |

**Sticky purchase:** Yes on desktop (right 50%); on mobile, fixed bottom bar after scroll or inline.

**Imagery ratios:** Primary product imagery 4:5 or 1:1; lifestyle/editorial 16:9. Consistent ratio per product. Support multiple images; first image hero, rest in gallery. Optional video in gallery.

**Purchase module fields:** Title • Short descriptor (metafield) • Price • Variant selector (format/vitola if applicable) • Quantity • Add to cart • Shipping/availability note (e.g. "Ships within 5 days")

**Accordion content (from metafields):** Tasting / aroma notes • Body / strength indicator • Vitola / size • Origin • Wrapper / binder / filler • Burn time • Ritual / serving suggestion • Storage advice • Chapter / release name

**Trust & compliance:** Age-gated footnote below ATC; shipping note; no health claims. Gifting option: gift wrap toggle or link to /gifting if available.

**Quick add:** Not recommended on shop grid for luxury; full PDP preferred. If used, minimal: image, title, price, ATC only.

---

### 3.4 History

**Purpose:** Editorial, immersive; not corporate.

**Sections:**
- Hero with archival or atmospheric image
- Founder / house origin
- Philosophy statement
- Timeline (vertical or horizontal)
- Chapter archive
- Geography / place
- Craft legacy
- Quote blocks, pull quotes
- Full-width media inserts

**Tone:** Essay-like, excerpt-driven, image-led.

---

### 3.5 Journal

**Purpose:** Editorial stream; launch news, essays, collaborations, ritual content.

**Index:**
- Hero or simple header
- Article grid (2–3 columns desktop)
- Category/tag filter (minimal)
- Pagination

**Article template:**
- Hero image
- Title, date, category
- Standfirst
- Body (rich text)
- Pull quotes
- Full-width media
- Related reading
- Optional commerce tie-in (tasteful)

**Naming:** **Journal** recommended over News/Notes.

---

### 3.6 Philosophy, Craft, Stockists, Gifting, Contact, FAQ

**Philosophy:** Brand positioning, sensibility, values; image + text modules.

**Craft:** Tobacco origin, making process, quality; process imagery, captions.

**Stockists:** List + optional map; region filter; hospitality/lounge partners.

**Gifting:** Gift bundles, notes, occasion framing; premium packaging story.

**Contact:** Refined form; optional splits (Wholesale, Press, General).

**FAQ:** Accordion; shipping, storage, age, returns, care.

---

### 3.7 Search, Account, Cart

**Search:** Overlay or dedicated page; results grouped: Products, Collections, Articles. Predictive suggestions.

**Account:** Shopify Customer Account API; orders, addresses, profile. Minimal wrapper.

**Cart:** Clean line items; gift wrap/note option; shipping estimate; age reminder before checkout.

---

### 3.8 Legal & Utility

**Policies:** Clean template; `/policies/shipping-returns`, `/terms`, `/privacy`.

**Accessibility:** Statement page; commitment to WCAG.

**Cookie preferences:** Minimal banner; link to preferences page.

**404:** Elegant error state; suggested links, search.

---

## 4. Core Templates

| Template | Route pattern | Key sections |
|----------|---------------|--------------|
| Home | `/` | Hero, cinematic, manifesto, featured product, editorial, history teaser, chapter, shop, journal, stockist, newsletter, footer |
| Shop | `/shop`, `/shop/[collection]` | Header, collection nav, filter bar, product grid, pagination |
| Product | `/product/[handle]` | Gallery, purchase, trust, accordion, story, related, recently viewed |
| History | `/history` | Hero, origin, philosophy, timeline, chapter archive, geography |
| Journal Index | `/journal` | Header, article grid, filters |
| Journal Article | `/journal/[slug]` | Hero, standfirst, body, media, related |
| Philosophy | `/philosophy` | Hero, statement, values, imagery |
| Craft | `/craft` | Hero, process steps, quality, imagery |
| Stockists | `/stockists` | Header, list, map, filters |
| Gifting | `/gifting` | Hero, bundles, notes, packaging |
| Contact | `/contact` | Header, form, split by intent |
| FAQ | `/faq` | Header, accordion |
| Search | `/search` | Results layout |
| Cart | `/cart` | Line items, totals, CTA |
| Policy | `/policies/[slug]` | Title, body, last updated |
| 404 | 404 | Message, links, search |

---

## 5. Reusable Component System

### Global Components

| Component | Role | Props | Content source | Responsive |
|-----------|------|-------|----------------|------------|
| `Header` | Top nav, logo, cart, search | `transparent`, `sticky` | Config + Shopify cart | Sticky; hamburger on mobile |
| `MobileMenu` | Full-screen or slide nav | — | Same as Header | Mobile only |
| `Footer` | Nav columns, newsletter, legal | — | Config + CMS | Stack on mobile |
| `NewsletterForm` | Sign-up | `variant` | Form action | Inline |
| `AnnouncementBar` | Banner (optional) | `dismissible`, `message` | CMS/config | Full-width, minimal |
| `AgeGate` | Entry modal | `onVerify` | Config | Full-screen |

### Commerce Components

| Component | Role | Props | Content source |
|-----------|------|-------|----------------|
| `ProductCard` | Product thumbnail + meta | `product`, `variant` | Shopify |
| `ProductGrid` | Grid of ProductCards | `products`, `columns` | Shopify |
| `CollectionHero` | Collection header | `collection`, `image` | Shopify |
| `FilterBar` | Filters + sort | `filters`, `sortOptions`, `onChange` | Shopify collections |
| `SortDropdown` | Sort selector | `options`, `value`, `onChange` | — |
| `QuantitySelector` | +/- qty | `min`, `max`, `value`, `onChange` | — |
| `AddToCartButton` | ATC CTA | `variantId`, `disabled`, `loading` | — |
| `StickyCartSummary` | Cart preview (optional) | `itemCount` | Shopify cart |
| `RelatedProducts` | Carousel or grid | `productIds` | Shopify |
| `VariantSelector` | Size/format picker | `variants`, `selected`, `onSelect` | Shopify |
| `PriceBlock` | Price display | `price`, `compareAtPrice` | Shopify |

### Editorial Components

| Component | Role | Props | Content source |
|-----------|------|-------|----------------|
| `HeroMediaBlock` | Full-width image/video | `media`, `aspectRatio` | CMS/Shopify |
| `SplitImageText` | Image + text | `image`, `content`, `reverse` | CMS |
| `FullWidthImage` | Cinematic image | `image`, `caption` | CMS |
| `QuoteBlock` | Pull quote | `quote`, `attribution` | CMS |
| `TimelineModule` | Timeline items | `items[]` | CMS |
| `ChapterTeaser` | Chapter/collection promo | `chapter`, `products` | Shopify + CMS |
| `JournalCards` | Article preview grid | `articles[]` | CMS |
| `MarqueeWordmark` | Scrolling wordmark | `text` | Config |
| `BrandStatementBand` | Manifesto line | `text` | CMS |

### Utility Components

| Component | Role | Props |
|-----------|------|-------|
| `Breadcrumbs` | Nav path | `items[]` |
| `SearchOverlay` | Search UI | `open`, `onClose`, `onSearch` |
| `Pagination` | Page nav | `current`, `total`, `onPage` |
| `Accordion` | Collapsible | `items[]`, `allowMultiple` |
| `FormField` | Input wrapper | `label`, `error`, `...inputProps` |
| `EmptyState` | No results | `title`, `message`, `action` |
| `NotFoundState` | 404 | `message` |

---

## 6. Shopify Data Model Mapping

### Products

| Storefront need | Shopify field | Notes |
|-----------------|---------------|-------|
| Handle | `product.handle` | URL slug |
| Title | `product.title` | |
| Description | `product.descriptionHtml` | Rich text |
| Short descriptor | **Metafield** `short_descriptor` (single line) | One-line teaser |
| Price | `variant.price` | |
| Images | `product.images` | Primary + gallery |
| Variants | `product.variants` | Format, size |
| Tags | `product.tags` | For filtering |

### Metafields for Luxury Cigar Products

| Namespace | Key | Type | Use |
|-----------|-----|------|-----|
| `custom` | `short_descriptor` | Single line text | One-line product teaser |
| `custom` | `aroma_notes` | Multi-line text | Tasting/aroma notes |
| `custom` | `body_strength` | Single line text | Mild / Medium / Full |
| `custom` | `vitola` | Single line text | Format name |
| `custom` | `wrapper` | Single line text | Wrapper tobacco |
| `custom` | `binder` | Single line text | Binder |
| `custom` | `filler` | Multi-line text | Filler blend |
| `custom` | `origin` | Single line text | Country/region |
| `custom` | `chapter` | Single line text | Chapter/release name |
| `custom` | `release_season` | Single line text | Seasonal identifier |
| `custom` | `ritual_notes` | Multi-line text | Serving/smoking suggestion |
| `custom` | `storage_advice` | Multi-line text | Care instructions |
| `custom` | `burn_time` | Single line text | Approx. smoking time |
| `custom` | `availability_note` | Single line text | Limited, etc. |

### Collections

- Map to **Chapters** or standard collections
- Use `collection.description` for editorial intro
- Use `collection.image` for hero
- Tag collections: `chapter`, `featured`, etc.

### Metaobjects (if needed)

- **Chapter** — Name, description, image, release date, product refs
- **Stockist** — Name, address, region, type (retail/lounge)
- **Journal Article** — Prefer CMS; if Shopify, use Online Store > Blog

### Recommended Products

- Use Shopify `productRecommendations` API
- Or metafield `custom.related_products` (product refs)

### Bundles / Gift Sets

- Products with multiple variants, or
- "Bundle" product type with line item properties for components

---

## 7. Recommended Content Model (CMS-Managed Sections)

### CMS (Sanity) Ownership

| Content type | CMS | Shopify | Rationale |
|--------------|-----|---------|-----------|
| Homepage sections | ✓ | — | Flexible, non-product narrative |
| History timeline | ✓ | — | Editorial |
| Journal articles | ✓ | — | Full editorial control |
| Philosophy, Craft copy | ✓ | — | Long-form |
| Stockists | ✓ | — | Structured list |
| FAQs | ✓ | — | Easily editable |
| Brand statements, quotes | ✓ | — | Campaign-style |
| Seasonal chapters (narrative) | ✓ | — | Story + link to Shopify collection |
| Navigation labels | ✓ | — | A/B, renaming |
| Policies (optional) | ✓ or Shopify | — | CMS if full control desired |

### Shopify Ownership

| Content | Rationale |
|---------|-----------|
| Products, variants, prices | Commerce core |
| Collections | Product grouping |
| Cart, checkout | Transactional |
| Customer account | Identity, orders |

### Sanity Schema Suggestions (future)

- `homeSection` — Type discriminator for hero, manifesto, featured product, etc.
- `journalArticle` — Title, slug, hero, standfirst, body, category, publishedAt
- `historyTimelineItem` — Year, title, description, image
- `stockist` — Name, address, region, type
- `faqItem` — Question, answer
- `quoteBlock` — Quote, attribution
- `brandStatement` — Text, variant
- `chapter` — Name, description, image, `shopifyCollectionRef`

---

## 8. Customer Journey & Purchase Flow

### Journey Stages

1. **Entry** — Age gate → Home
2. **Discovery** — Home editorial → Shop / History / Journal
3. **Consideration** — Product browsing, PDP, blend notes, story
4. **Decision** — Add to cart, gift option
5. **Checkout** — Cart → Shopify Checkout (hosted)
6. **Post-purchase** — Confirmation, email, account

### Flow Diagram (simplified)

```
Age Gate → Home
    ├── Shop → Product → Cart → Checkout (Shopify)
    ├── Journal → Article (optional product link)
    ├── History / Philosophy / Craft (brand building)
    ├── Gifting → Bundles → Cart
    └── Stockists / Contact (offline discovery)
```

### Critical UX Moments

- Age gate: Elegant, non-hostile; single step where possible
- PDP: Sticky purchase; accordion for detailed specs
- Cart: Clear line items; age reminder before checkout
- Checkout: Seamless handoff to Shopify; no style mismatch

---

## 9. Legal & Compliance UX

### Age Gate

- **Behaviour:** Full-screen gate before any content; no bypass. Route `/verify-age` or modal on first visit.
- **Entry:** Birth date (day, month, year) + optional country dropdown. Single step; no multi-page wizard.
- **Storage:** Session/localStorage flag; session timeout (e.g. 24h). Cookie + sessionStorage for reliability.
- **Elegance:** Minimal form; gold accents; serif typography; "Enter" not "Submit". No aggressive warning imagery.
- **Geo:** Consider geo-blocking or messaging for restricted regions (legal review required). UX pattern: detect country; show "Not available in your region" with graceful exit, no product access.

### Age Messaging Placement

| Location | Message |
|----------|---------|
| Age gate | "To enter, please confirm you are of legal age in your country." |
| PDP | Small footnote: "For adults of legal smoking age only." |
| Cart | "By proceeding you confirm you meet age requirements." |
| Footer | Link to age policy |

### Product Disclaimers

- Footer of PDP: Age restriction, health disclaimer (template only; legal to define)
- No health claims; factual product info only

### Geo-Sensitivity

- **UX only:** Detect country; show appropriate shipping/availability messaging
- **Legal:** Consult lawyer for geo-restrictions, duties, advertising rules

### Checkout

- Age confirmation checkbox or inline notice before redirect to Shopify Checkout
- Shopify can enforce age at payment in some regions (app-dependent)

### Design Principle

Compliance elements: small, clear, non-intrusive. No large warning banners; footnote style. Gold divider or subtle line above legal text; never red or alarm colours.

### Shipping & Product Visibility

- **UX only:** If certain regions cannot receive tobacco, show clear messaging at cart/checkout. Do not hide products entirely unless legally required.
- **Restrictions:** Display "Shipping restrictions may apply" in footer or cart. Actual rules defined by legal.
- **Product visibility:** Avoid geo-blocking product pages unless mandated; block purchase at checkout if needed.

---

## 10. Technical Folder Structure

```
miracolo/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home
│   ├── verify-age/
│   │   └── page.tsx
│   ├── shop/
│   │   ├── page.tsx
│   │   └── [collection]/
│   │       └── page.tsx
│   ├── product/
│   │   └── [handle]/
│   │       └── page.tsx
│   ├── history/
│   │   └── page.tsx
│   ├── journal/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── philosophy/
│   │   └── page.tsx
│   ├── craft/
│   │   └── page.tsx
│   ├── stockists/
│   │   └── page.tsx
│   ├── gifting/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── search/
│   │   └── page.tsx
│   ├── account/
│   │   └── [[...slug]]/
│   │       └── page.tsx        # Shopify Account
│   ├── cart/
│   │   └── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   ├── policies/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── accessibility/
│   │   └── page.tsx
│   ├── cookie-preferences/
│   │   └── page.tsx
│   └── not-found.tsx
├── components/
│   ├── global/
│   │   ├── Header.tsx
│   │   ├── MobileMenu.tsx
│   │   ├── Footer.tsx
│   │   ├── NewsletterForm.tsx
│   │   ├── AnnouncementBar.tsx
│   │   └── AgeGate.tsx
│   ├── commerce/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── CollectionHero.tsx
│   │   ├── FilterBar.tsx
│   │   ├── VariantSelector.tsx
│   │   ├── AddToCartButton.tsx
│   │   └── ...
│   ├── editorial/
│   │   ├── HeroMediaBlock.tsx
│   │   ├── SplitImageText.tsx
│   │   ├── QuoteBlock.tsx
│   │   ├── TimelineModule.tsx
│   │   └── ...
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Accordion.tsx
│   │   ├── FormField.tsx
│   │   └── ...
│   └── layouts/
│       ├── HomeSections.tsx
│       ├── ShopLayout.tsx
│       └── ...
├── lib/
│   ├── shopify/
│   │   ├── client.ts
│   │   ├── queries.ts
│   │   ├── mutations.ts
│   │   └── fragments.ts
│   ├── cms/                    # Future Sanity
│   │   ├── client.ts
│   │   └── queries.ts
│   ├── cart/
│   │   └── store.ts            # Cart state (context/store)
│   └── utils/
│       ├── format.ts
│       └── validation.ts
├── types/
│   ├── shopify.ts
│   ├── cms.ts
│   └── index.ts
├── hooks/
│   ├── useCart.ts
│   ├── useProduct.ts
│   └── useAgeGate.ts
├── styles/
│   └── globals.css
├── content/                    # Static/CMS content config
│   ├── navigation.ts
│   ├── footer.ts
│   └── config.ts
├── public/
│   └── ...
└── docs/
    └── ARCHITECTURE.md
```

### Responsibilities

| Folder | Purpose |
|--------|---------|
| `app/` | Routes, pages, layouts |
| `components/` | Reusable UI; server/client split by need |
| `lib/shopify/` | Storefront API client, queries, mutations |
| `lib/cms/` | Sanity (or other) client when added |
| `lib/cart/` | Cart state, persistence |
| `types/` | shared TypeScript types |
| `hooks/` | Client-side logic |
| `content/` | Static nav, footer, config |

---

## 11. Design System Direction

### Typography

| Role | Family | Size (desktop) | Weight |
|------|--------|----------------|--------|
| Display / Hero | Serif | 4rem–6rem | Light / Regular |
| H1 | Serif | 2.5rem–3rem | Regular |
| H2 | Serif | 2rem–2.5rem | Regular |
| H3 | Serif | 1.25rem–1.5rem | Regular / Medium |
| Body | Serif or Sans | 1rem | Regular |
| UI / Caption | Sans or Serif | 0.75rem–0.875rem | Regular |

**Suggested families:** Cormorant Garamond, Playfair Display, or similar for headings; optional lighter serif for body.

### Spacing

- Base unit: 4px or 8px
- Section gaps: 6rem–8rem vertical
- Component gaps: 2rem–3rem
- Generous padding on containers: max-w-7xl, mx-auto

### Grid

- 12-column; gutters 24–32px
- Two-column product grid: 1fr 1fr with thin divider

### Colour Palette

| Token | Value | Use |
|-------|-------|-----|
| `background` | #F8F6F2 | Page background |
| `background-alt` | #F5F2EB | Parchment |
| `gold` | #C9A962 | Dividers, accents |
| `gold-muted` | #B8A050 | Hover states |
| `text` | #1A1A1A | Primary |
| `text-muted` | #5C5C5C | Secondary |
| `border` | 1px solid rgba(201,169,98,0.3) | Dividers |

### Borders / Dividers

- 1px solid gold (or rgba gold)
- No heavy borders; fine lines only

### Buttons

- Primary: Filled gold or dark; no gradient
- Secondary: Outline gold
- Ghost: Text only, subtle hover
- No rounded pills; slight radius (2–4px) or square

### Icons

- Line icons; 1–1.5px stroke
- Minimal set; no decorative clutter

### Images

- Consistent aspect ratios per context
- Subtle fade or scale on hover
- No heavy filters; natural tone

### Motion

- Duration: 300–400ms
- Easing: ease-out
- Reduce motion: `prefers-reduced-motion` support

---

## 12. Responsive Behaviour

### Breakpoints

| Name | Min width |
|------|-----------|
| sm | 640px |
| md | 768px |
| lg | 1024px |
| xl | 1280px |
| 2xl | 1536px |

### Key Behaviours

| Template | Mobile | Tablet | Desktop |
|----------|--------|--------|---------|
| Home | Stack sections; centred nav; single column | Same, larger type | Full layout |
| Shop | 2-col grid or list; filter drawer | 2-col; filter bar | 2-col catalogue |
| PDP | Gallery full-width; purchase inline or sticky bottom | Same | Split 50/50, sticky |
| Journal | Single col | 2-col | 2–3 col |
| Nav | Hamburger, full-screen menu | Same | Horizontal, minimal |

### Mobile Principles

- Touch targets min 44px
- No horizontal scroll (except intentional carousels)
- Editorial images: centre crop, preserve focal point
- Cart/checkout: Large CTAs, minimal steps

---

## 13. Technical Recommendations

### SEO & Metadata

- **Metadata:** Per-page via Next.js `generateMetadata`; title, description, canonical.
- **Open Graph:** `og:title`, `og:description`, `og:image`, `og:type`, `og:url`. Product: use primary image; Journal: use hero. Template: 1200×630 for OG images.
- **Twitter:** `twitter:card` summary_large_image; reuse OG values.
- **Structured data:** Product schema (price, availability); Organization; optional BreadcrumbList.
- **Sitemap:** `/sitemap.xml`; include products, collections, journal, static pages. Dynamic generation via Next.js.

### Performance & Image Handling

- **Next.js Image:** All imagery via `next/image`; automatic optimisation, srcset, lazy load.
- **Shopify images:** Use `cdn.shopify.com` URLs with `width`/`height` transform params; pass through Next Image or direct CDN.
- **Aspect ratios:** Define `sizes` for responsive; product 4:5/1:1; hero 16:9; editorial variable.
- **Below fold:** `loading="lazy"`; Intersection Observer for custom lazy sections.

### Accessibility

- Semantic HTML
- Focus management (modals, menu)
- Colour contrast WCAG AA
- `prefers-reduced-motion` support

### Analytics

- GTM or Vercel Analytics
- Events: page_view, add_to_cart, begin_checkout
- Privacy-respecting; cookie consent before non-essential

### Cookie Banner

- Minimal; link to `/cookie-preferences`
- Essential cookies only by default

---

## 14. Suggested Routes (Final)

```
/                           Home
/verify-age                 Age gate (if not passed)
/shop                       Shop index
/shop/[collection]          Collection
/product/[handle]           Product
/history                    History
/journal                    Journal index
/journal/[slug]             Article
/philosophy                 Philosophy
/craft                      Craft
/stockists                  Stockists
/gifting                    Gifting
/contact                    Contact
/search                     Search
/account                    Account (Shopify)
/account/[[...slug]]        Account sub-routes
/cart                       Cart
/faq                        FAQ
/policies/[slug]            Policies (shipping, terms, privacy)
/accessibility              Accessibility
/cookie-preferences         Cookie prefs
```

Checkout: Redirect to `https://[store].myshopify.com/checkout` or custom domain checkout.

---

## 15. Build Phases

### Phase 1: Foundation (Week 1–2)

- Next.js 14+, TypeScript, Tailwind
- Shopify Storefront API client, env config
- Base layout, fonts, design tokens
- Age gate (client component)
- **Deliverables:** Repo, config, age gate, design tokens

### Phase 2: Global Layout & Nav (Week 2–3)

- Header, Footer, MobileMenu
- Navigation config
- Cart provider/context
- **Deliverables:** Working shell with nav

### Phase 3: Homepage (Week 3–4)

- Home sections (hardcoded or config)
- Hero, cinematic, manifesto
- Featured product (Shopify)
- Editorial blocks
- Journal teaser (static or CMS)
- **Deliverables:** Full homepage

### Phase 4: Shop & Collections (Week 4–5)

- Shop page, collection pages
- ProductGrid, ProductCard
- FilterBar, SortDropdown
- CollectionHero
- **Deliverables:** Browse experience

### Phase 5: Product Detail (Week 5–6)

- PDP template
- Gallery, VariantSelector, ATC
- Accordion for specs
- Related products
- **Deliverables:** Full PDP

### Phase 6: Editorial Pages (Week 6–7)

- History, Philosophy, Craft
- Journal index + article
- Stockists, Gifting, Contact
- FAQ
- **Deliverables:** All editorial routes

### Phase 7: Cart, Account, Search (Week 7–8)

- Cart page
- Account (Shopify Customer API)
- Search overlay/page
- **Deliverables:** Commerce completion

### Phase 8: Compliance, QA, Polish (Week 8–9)

- Policy pages
- Cookie preferences
- 404, Accessibility
- QA, perf, a11y
- **Deliverables:** Launch-ready

---

## 16. UX & Content Recommendations

### Elevation Ideas

1. **Manifesto as a living line** — Rotate a single sentence on the homepage; link to philosophy.
2. **Chapter narrative** — Each collection tells a short story; not just "Shop by format".
3. **Ritual content** — Journal pieces on pairing, occasion, atmosphere.
4. **Origin storytelling** — Tobacco origin, geography; map or visual.
5. **Limited drops** — "Chapter" framing for seasonal releases; scarcity without hype.
6. **Gift as occasion** — Occasion-based bundles (anniversary, appreciation, discovery).
7. **Whisper-quiet CTAs** — "Explore" over "Shop now"; "Enter" over "Submit".
8. **Quote blocks** — Founder or literary quotes; serif, centred.
9. **Sound (optional)** — Ambient background on key pages; toggle off.
10. **Newsletter as journal** — Preview of journal style; not "Get 10% off".

---

## 17. Recommended MVP vs Future Expansion

### MVP (Launch)

| Area | Include |
|------|---------|
| **Core pages** | Home, Shop, Collections, PDP, Cart, Checkout redirect |
| **Editorial** | History, Philosophy, Craft (can be concise) |
| **Journal** | Index + article template (even with 2–3 articles) |
| **Utility** | Contact, FAQ, Search (basic), Stockists (list) |
| **Legal** | Age gate, policies (shipping, terms, privacy), 404 |
| **Account** | Shopify Customer Account integration |
| **Components** | All commerce + core editorial |
| **Content** | Hardcoded or JSON for homepage; Shopify for products |

### Future Expansion

| Area | Add later |
|------|-----------|
| **CMS** | Sanity for homepage, journal, stockists, FAQs |
| **Gifting** | Gift bundles, notes, packaging |
| **Members/Concierge** | Lounge access, members area |
| **Chapters** | Full chapter metaobject, seasonal campaigns |
| **Localisation** | i18n for Italian, etc. |
| **Predictive search** | Algolia or Shopify Search |
| **Animations** | Micro-interactions, scroll-driven |
| **Blog/newsletter** | Deeper journal, email sequencing |
| **Stockist map** | Interactive map |

---

*End of architecture document. Build from here.*
