# Design System

The visual language of the S & N Fragrance World storefront: principles, tokens,
components, motion and responsive rules. Tokens live in `src/styles/index.css` (Tailwind
CSS v4 `@theme`); components consume them through Tailwind utilities.

---

## 1. Brand direction

S & N is an affordable-luxury perfume-oil boutique. The design is **editorial and warm**:
near-black ink surfaces, champagne gold accents, soft ivory paper backgrounds, generous
whitespace, a high-contrast serif for display and a clean geometric sans for UI and body.
Photography of the real bottles, roses, mirrored stands and gift bags does the selling.

**Principles**

1. **Product first.** Real photographs, clear FCFA prices, bottle sizes visible without
   digging. The order action is always close by.
2. **Quiet luxury, not loud e-commerce.** Restrained animation, thin rules, wide tracking
   on small uppercase labels and no aggressive discount stickers, countdowns or modal
   pop-ups; the visitor offer is a slim dismissible bar and a calm section on `/offers`.
3. **Trust by clarity.** Plain wording about confirmation, delivery days, pickup-only and
   payment after confirmation.
4. **Mobile-first commerce.** Sticky order actions, thumb-friendly controls, overlays
   instead of cramped inline panels on small screens.
5. **One accent, used with intent.** Gold marks primary actions, active navigation,
   promotion, and focus states; the WhatsApp button uses a dedicated green.

---

## 2. Colour tokens

Declared in `@theme` in `src/styles/index.css`:

| Token | Hex | Role |
| --- | --- | --- |
| `ink` | `#16130f` | Primary text on light; dark header, footer, dark sections, primary button (`ink` variant) |
| `ink-2` | `#221d17` | Alternate dark section background (offers band) |
| `ink-3` | `#2f2820` | Hover state for ink buttons |
| `gold` | `#cfae74` | Primary accent on dark; announcement bar; focus ring on dark; gold button |
| `gold-soft` | `#e4cfa4` | Softer gold for text on dark (e.g. “Fragrance World” wordmark, prices on ink), gold hover |
| `gold-deep` | `#7d5d25` | Gold accent on light surfaces (eyebrows, focus ring on light, italic headings) for AA contrast |
| `ivory` | `#fbf8f2` | Page background; text on dark surfaces |
| `cream` | `#f4ede1` | Alternate light section background, image placeholders/cards |
| `sand` | `#e7dcc9` | Decorative/border tint on light surfaces |
| `taupe` | `#b3a48d` | Muted illustration fills (inactive mini bottle) |
| `body` | `#4a4238` | Body copy on light backgrounds |
| `muted` | `#675e52` | Secondary/meta copy on light backgrounds |
| `bronze` | `#9a5f27` | Warm accent available for detail highlights |
| `whatsapp` | `#1f7a4d` | WhatsApp action buttons |
| `whatsapp-dark` | `#186540` | WhatsApp button hover |
| `danger` | `#a3322a` | Validation error text |

**Usage guidance**

- Light sections: `bg-ivory` or `bg-cream`, text `text-ink`, body `text-body`, secondary
  `text-muted`, accent text and focus `gold-deep`.
- Dark sections (`bg-ink`, `bg-ink-2`): text `text-ivory`, secondary `text-ivory/60–75`,
  accent `text-gold` / `text-gold-soft`; borders `border-ivory/10–15`.
- Do not use `gold` for small text on light backgrounds — use `gold-deep` instead.
- Selection colour: `gold-soft` background with `ink` text.

---

## 3. Typography

| Role | Family | Weights loaded | Source |
| --- | --- | --- | --- |
| Display / headings / wordmark / prices in summaries | **Cormorant Garamond** (`font-serif`) | 400, 500, 600, 700, 500 italic, 600 italic — latin | `@fontsource/cormorant-garamond` imported in `src/main.tsx` |
| UI, body, labels, buttons | **Jost** (`font-sans`) | 300, 400, 500, 600 — latin | `@fontsource/jost` imported in `src/main.tsx` |
| Fallbacks | `'Times New Roman', Georgia, serif` / `ui-sans-serif, system-ui, …` | — | `@theme` |

Fonts are bundled by Vite as WOFF2 assets; there are **no runtime requests** to Google
Fonts or other third parties. Only latin subsets are included (site copy is English).

**Typical scale (Tailwind classes)**

| Element | Classes | Example |
| --- | --- | --- |
| Page hero `h1` | `font-serif text-5xl sm:text-6xl lg:text-7xl` (up to `lg:text-[80px]` on About) `font-medium leading-[1.02]` | Home “Wear your presence. Leave your impression.” |
| Section `h2` | `font-serif text-4xl sm:text-5xl font-medium leading-tight` | “A little luxury. A lot more value.” |
| Card title | `font-serif text-[22px] leading-tight` | Product names |
| Display price | `font-serif text-4xl tabular-nums` | Product detail total |
| Eyebrow | `text-[11px] font-medium uppercase tracking-[0.22em]–[0.24em]` in `gold-deep` (light) or `gold` (dark) | “COLLECTIONS”, “OUR STORY” |
| Body large | `text-[17px] leading-relaxed text-body` | Intro paragraphs |
| Body small / meta | `text-sm`, `text-[13px]`, `text-muted` | Card description, notes |
| Nav links | `text-[12px] font-medium uppercase tracking-[0.14em]` | Header nav |
| Buttons | `uppercase tracking-[0.16em] font-medium`, sizes `text-[11px]` / `text-xs` / `text-[13px]` | `buttonClass()` |

Italic serif in `gold` / `gold-deep` is the recurring emphasis device for a second line
of a heading (“A lot more value.”, “It's your signature.”).

---

## 4. Layout, spacing and breakpoints

- **Container:** `max-w-[1320px]` centred, with responsive horizontal padding
  `px-5 sm:px-6 lg:px-10` (20 → 24 → 40 px). A `.container-luxe` utility encodes the same
  values for cases that need a class.
- **Full-bleed moments:** the Home hero splits 50/50 on `lg` with the left column padding
  computed so its content aligns to the 1320 px grid while the photograph runs to the
  right edge (`lg:pl-[max(2.5rem,calc((100vw_-_1320px)/2_+_2.5rem))]`). About has a
  near-full-width image band (`aspect-[16/10]` → `sm:aspect-[21/9]`).
- **Section rhythm:** vertical padding typically `py-16 sm:py-20 lg:py-24 lg:py-28`;
  section headings to content `mt-10`–`mt-12`; alternating `bg-ivory`, `bg-cream` and
  `bg-ink` bands create rhythm without heavy containers.
- **Cards:** product cards have no border or shadow; they rely on a `bg-cream` image well
  (`aspect-[4/5]`), typography and spacing. Collections use image overlays. Editorial
  content uses thin rules (`border-ink/10–15`) instead of boxes.
- **Breakpoints (Tailwind defaults):** `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px.
  - `xl`: full desktop nav; below `xl` the hamburger menu is used.
  - `lg`: multi-column grids, hero split, desktop shop sidebar and offers right-half art;
    below `lg` layouts stack and the offers flyer sits inline under the heading.
  - `md`: mobile order bar hides (`md:hidden`), some grids expand to 2–3 columns.
  - Tested reference widths: **390×844** (mobile) and **1440×900** (desktop); no
    horizontal overflow from 320 px up (checked at 320/360/390/768/1024/1280/1440 px on
    the wholesale page).

---

## 5. Components

| Component | Visual specification | Notes |
| --- | --- | --- |
| **Button** (`buttonClass`) | Uppercase tracked label; heights `sm` 36 px, `md` 44 px, `lg` 52 px; horizontal padding 16/20/28 px; active `scale-[0.98]`; disabled 40% opacity; focus ring 2 px gold / gold-deep; subtle diagonal sheen sweeps across on hover (`.btn-shimmer`, pointer devices only). Variants: `gold` (gold bg, ink text), `ink` (ink bg, ivory text), `outline-light` (ivory/40 border on dark), `outline-dark` (ink/25 border on light), `whatsapp` (green bg, white text, message icon). | Shared by `<Button>`, `<Link>`, `<a>` and `WhatsAppLink`; defined in `src/lib/buttonStyles.ts`. |
| **Logo** | Line-art perfume bottle SVG (`viewBox 0 0 28 44`, 1.5 stroke) beside “S&N” in Cormorant (gold italic ampersand), “FRAGRANCE WORLD” in tracked Jost uppercase, optional italic tagline. Sizes `sm` (26 px wordmark, h-8 mark), `md` (32 px, h-10), `lg` (48 px, h-12); tones `light` (ivory/gold on dark) and `dark` (ink/gold-deep on light). A slow, low-opacity diagonal shine crosses the lockup every 9 s (`.logo-shine`). | Recreated from flyers; exposed as `role="img" aria-label="S & N Fragrance World"`; shine hidden under reduced motion. |
| **ProductCard** | Image (4:5 cream well, hover scale 1.05 over 500 ms with a soft diagonal light sheen) with audience badge (top-left, ivory/90, 10 px uppercase); serif product name; 2-line muted description; size chip radio group (10 ml preselected if available); price and “Add to order” button (flips to gold “Added” with check for 1.4 s); “View details” underline link. | `ProductThumb` falls back to `BottleArt`; sheen gated to hover-capable pointers. |
| **ProductThumb / BottleArt** | `ProductThumb` renders the mapped `productImage()` with object-cover, or the illustrated bottle. `BottleArt` draws an unbranded bottle/roll-on SVG tinted with the product's `tint` and scaled by size `scale`. | No third-party brand logos; clearly illustrative. |
| **SizeSelector** | Six-tile radio group (3 columns on mobile, 6 on `sm+`), each with a proportional mini bottle, `Nml` label and live price; selected tile ink border + ivory background + gold cap; unavailable sizes disabled at 35% opacity. | `role="radiogroup"`, buttons `role="radio" aria-checked`. |
| **QtyStepper** | − value + control, bordered `bg-ivory`; 44 px wide controls at `md`, 32 px at `sm`; value has `aria-live="polite"`; minus disabled at `min` (default 1), plus disabled at 99. | Buttons labelled “Decrease/Increase quantity”. |
| **CartDrawer** | Right-side overlay dialog on ink-tinted backdrop; line items with name, size/unit price, stepper, line total, remove; summary block with list total (struck when saved), “Multi-buy savings −X”, optional “Website offer (code, %)” row, subtotal; empty state with link; footer “Review order”. | Closes on backdrop, X, Escape; locks scroll; `role="dialog" aria-modal`; hides the fixed WhatsApp action while open. |
| **WhatsAppFab** | Fixed green circular action on mobile (pill with “WhatsApp” label on `sm+`) at bottom-right with safe-area inset; a soft expanding pulse ring hints at availability. | `z-30`, hidden while the cart drawer is open, raised on mobile when an order/review bar is present so it never overlaps; pulse disabled under reduced motion. |
| **VisitorOfferBar** | Slim `bg-cream` bar under the header with tag icon, offer title, code and “Apply offer” button, optional Details link and dismiss X; applied state confirms the code. | Dismissal remembered per campaign in localStorage; `?offer=CODE` claims automatically. |
| **SiteHeader** | Optional gold sheened announcement bar (11 px uppercase, link to `/offers`); sticky `bg-ink/95 backdrop-blur` bar, 64 px (`lg` 80 px); logo left; tracked uppercase nav on `xl+` with generous `gap-6`/`2xl:gap-8`, primary links (Home, Shop, Collections, Special Offers, Custom Blends, About Us) plus a “More” disclosure (Sizes & Prices, Wholesale, Contact) in a dark bordered panel; animated gold underline (grows on hover, stays for active) and rotating chevron; “Shop now” gold button on `lg+`; order bag icon with gold count badge that beats on add. | Mobile: full-screen ink overlay with all nine links in large serif type, staggered entrance, WhatsApp CTA and “Buea · Online boutique · Delivery across Cameroon”. |
| **SiteFooter** | Ink background; 4 columns on `lg` (brand + tagline + WhatsApp, Shop links, Help links, Contact with icons); gold uppercase column headings; bottom bar with catalogue notice and copyright. | Includes Google review link and “no walk-in store” note. |
| **Reveal** | Wraps content in a framer-motion `div` fading 0→1 and rising 12 px, `once: true`, margin −60 px, duration 0.3 s, custom ease `[0.23, 1, 0.32, 1]`; renders a plain `div` when `useReducedMotion()` is true. | Used for section-level entrance, not per-character text. |
| **Testimonials** | Cream band with eyebrow “Google reviews”; serif “In our clients' words” heading and a 4.9 / “From 26 Google reviews” summary link (arrow icon) beside it on desktop, stacked on mobile. Reviews sit in a hairline-topped 1/2/3-column grid: gold star row (4-star reviews show one outline star), serif quote at 20–22 px and name · Google review caption. | Reads from `siteConfig.testimonials`; star rows expose `role="img"` with “N out of 5 stars”; summary link has a descriptive `aria-label` and opens the public Google Maps listing in a new tab; falls back to the review invitation if empty. |
| **Forms** | Inputs/selects/textarea on cream or ivory with hairline ink borders; labels above fields; focus transitions to ink border, white background and a soft gold ring; inline error text in `danger` 12 px with `role="alert"`; helper text in `text-muted`. Custom-blends adds checkbox/radio option cards and a sticky dark live preview panel. | Used on `/order`, `/contact` and `/custom-blends`. |
| **FAQ accordion** | Numbered rows with serif question (shifts to `gold-deep` on hover), plus/minus icon, animated panel; button `aria-expanded` + `aria-controls`, panel `role="region"` + `aria-labelledby`. First item open by default. | Contact `#faq`. |
| **Mobile filter sheet** | Modal sheet on `<lg` with the same `FilterPanel` as the desktop sidebar and a primary “Show N” button with the live result count. | Escape and backdrop close; scroll lock. |

### Custom easing

`--ease-luxe: cubic-bezier(0.23, 1, 0.32, 1)` — a quick-out, gentle-settle curve used
throughout (hover transforms, drawer/menu transitions, Reveal, badges).

---

## 6. Motion

| Where | Motion | Duration / easing |
| --- | --- | --- |
| `Reveal` sections | opacity 0→1, y 12→0 once in view | 0.3 s, luxe ease (+ optional 0.05 s stagger in grids) |
| Mobile menu overlay | opacity fade; links fade/y 8 px with 0.03 s stagger | 0.2 s / 0.25 s |
| Cart drawer / filter sheet | slide in from the side/bottom, backdrop fade | 0.2–0.3 s |
| Mobile order bar | y 100%→0 | 0.25 s |
| Order badge on add | scale beat 0.8→1.22→1, opacity 0→1, re-keyed on each add (skipped under reduced motion) | 0.35 s |
| Product image hover | scale 1→1.05 with diagonal sheen sweep on hover-capable pointers | 0.5 s / 0.9 s |
| Buttons | background/border/colour, active scale 0.98, hover sheen sweep | 0.15 s / 0.75 s |
| Logo / promo bar | slow diagonal light shine every 9 s / 6.5 s | 0.9 s sweep |
| Nav links | gold underline grows from left on hover; active stays visible | 0.3 s |
| Sticky WhatsApp | pulse ring on avatar (2.8 s loop), lift on hover, press scale 0.96 | 0.2 s |
| Form fields | border/background/ring transition on focus | 0.15 s |

**Reduced motion:** `Reveal` checks `useReducedMotion()` and renders plain markup; the cart
badge skips its beat under reduced motion; CSS in `@layer base` forces
animation/transition durations to ~0 and disables smooth scrolling, and the logo shine,
promo sheen and WhatsApp pulse ring are hidden under `prefers-reduced-motion: reduce`.

---

## 7. Imagery

- Source photographs only (no stock or generated imagery); see
  [CONTENT_AND_ASSETS.md](CONTENT_AND_ASSETS.md).
- Product card wells: 4:5 portrait with `object-cover`. Product detail: square → 5:4 →
  4:5 on `lg` with the image column sticky. Collections: portrait cards. Editorial images:
  natural aspect ratios in framed bands.
- Illustrated fallback is deliberately minimal: an oil-tinted bottle silhouette with a
  gold cap on a cream background, never imitating any fragrance brand's packaging.
- Icons: `lucide-react` outline icons at 14–20 px (`size-3.5`–`size-5`), usually paired
  with text and marked `aria-hidden`.

---

## 8. Voice and tone

- Warm, confident, plain English; British/Cameroon spelling conventions where relevant
  (“favourites”, “recognise”).
- Currency always written `13,000 FCFA` (no decimals, no “XAF” in customer copy).
- Sizes written `10ml` inline and `10 ml` in prose.
- Never promise stock, delivery dates, results or affiliation with fragrance brands.
- Always describe ordering as a request confirmed on WhatsApp, and pickup as a pickup
  point, not a shop.

---

## 9. Extending the UI

**Do**

- Reuse `buttonClass()` variants and sizes; add a new variant there if truly needed.
- Use tokens (`bg-ink`, `text-gold-deep`, `border-ink/10`) rather than raw hex values.
- Keep section vertical rhythm consistent with neighbouring sections.
- Include focus styles, accessible names and reduced-motion handling in new interactive
  components.
- Wrap new sections in `Reveal` sparingly (section level, not every element).

**Don’t**

- Don’t introduce a fifth font weight, a new accent colour or a drop shadow-heavy card
  style.
- Don’t display prices or business strings hard-coded in JSX.
- Don’t put text over busy photography on mobile without a solid background (see the
  Special Offers flyer treatment).
- Don’t add third-party embeds, scripts or web fonts.
- Don’t make touch targets smaller than 40 px without good reason.
