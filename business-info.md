# Precision Painting and Handyman Services LLC — Business Info

## Template
- Template site: https://precision-painting-w-sjje.bolt.host/ (JS-rendered; study in a browser in Phase 2)
- Template pages to replicate: home (others to confirm in Phase 2)
- Colors: same as template, copied exactly

## Business
- Legal / display name: **Precision Painting and Handyman Services LLC** (decided: matches the Google Business Profile; owner first wrote "Precision Painting and Handyman LLC")
- Business type (schema.org): HousePainter
- Tagline / one-liner: "Your Home, Our Precision!" (from the client's business card)
- Year founded: _not provided_ (owner says 25+ years of experience)
- Owner / key people: _not provided_
- License / insurance / certifications: "Licensed & Insured" (business card); license number not provided

## Contact
- Phone (display): (239) 744-8566 | Phone (E.164): +12397448566
- Email: Precisionpaintingfmb@gmail.com (received 2026-12-23; shown lowercase on the site, also the inbox for website forms)
- Address: _not provided_ (service-area business unless the owner gives one)
- Hours: _not provided_
- Google Business Profile (GMB) URL: https://www.google.com/maps/place/Precision+painting+and+handyman+services+LLC/data=!4m2!3m1!1s0x0:0x41b1175e3a35c7af?sa=X&ved=1t:2428&hl=en&ictx=111
- Social links: _not provided_

## Services
Each gets its own page.

### Painting (slug: `painting`)
- General painting (overview / hub service).

### Interior Painting (slug: `interior-painting`)

### Exterior Painting (slug: `exterior-painting`)

### Commercial Painting (slug: `commercial-painting`)

### Fence & Railing Painting (slug: `fence-railing-painting`)
- Fence Painting and Railing Painting merged into one page on 2026-12-24 (owner request). Old URLs /services/fence-painting and /services/railing-painting redirect here. Uses the client's pool-deck railing photos.

### Shed Painting (slug: `shed-painting`)

### Kitchen Painting (slug: `kitchen-painting`)

### Garage Floor Painting (slug: `garage-floor-painting`)

## Service areas
All in Southwest Florida (Lee County, plus Naples in Collier County). I fixed the spellings from the owner's list.

| Area | Slug | Owner wrote | Notes |
|---|---|---|---|
| Fort Myers, FL | `fort-myers-fl` | fort myers | |
| Cape Coral, FL | `cape-coral-fl` | cape coral | |
| Estero, FL | `estero-fl` | estaro | spelling fixed |
| Cypress Lake, FL | `cypress-lake-fl` | cyprus lake | spelling fixed |
| Fort Myers Beach, FL | `fort-myers-beach-fl` | fort myers beach | |
| Cypress Cove, FL | `cypress-cove-fl` | cyprus cove | spelling fixed (Cypress Cove community in Fort Myers) |
| San Carlos Park, FL | `san-carlos-park-fl` | san carlos park | |
| Iona, FL | `iona-fl` | iona | |
| Naples, FL | `naples-fl` | naples | |

## Selling points
- From the business card: "Quality Work, Reliable Service, Done Right!", Licensed & Insured, Dependable & Professional, Free Estimates, Residential & Commercial, serving the greater Fort Myers / Cape Coral area.
- Handyman services listed on the card (mentioned on the site, no separate pages): drywall repairs & patching, trim/baseboards/doors, pressure washing, general home repairs.
### Stats section (verbatim)
- 25+ Years
- 700+ Projects Completed
- 100+ 5-Star Reviews
- 5 Year Warranty

- Reviews / testimonials: _not provided_ (use real ones from the GMB profile only if the owner approves)

## Pricing section
- In the template's **black (dark) pricing column**: put **"3 Bedroom"** in the description, with a **starting price of $7,500**.
- **Single Room** column: starting price **$640** (owner, 2026-12-20; replaced "Free estimate").
- Commercial column: _not provided_ (see Open questions)

## Brand assets
- Logo: received 2026-12-22 (public/logo.png, original). Web version with the white background removed: public/images/general/logo.png (header, footer, schema). Favicon: src/app/icon.png and apple-icon.png. The client's file came squeezed horizontally (1199x1312; round shapes measured ~0.91 wide); the web versions are restored to its square proportions. Note: the logo also says "Yards, Trees, and Power Washing".
- Business card: public/images/general/business-card.jpg (came with the template; used as the hero card background, as in the template).
- Images: 56 client photos received 2026-12-19 (Drive download, iPhone HEIC). 23 usable ones converted to web JPGs (metadata stripped) and sorted into public/images/<service-slug>/: painting, interior-painting, kitchen-painting, exterior-painting, garage-floor-painting, railing-painting. Not used: wall-repair close-ups, pavers/pressure washing, yard clean-up, bathtub. The original zip stays in public/images/ (git-ignored); move it out before deploying.

## Owner instructions (binding)
- "iski apni pictures lagani hai": use only the client's own photos across the whole website, no stock photos.
- Showcase the photos throughout the site, including the before/after shots.
- "prominent business name in hero section": the business name must be prominent in the hero.
- Use the business name in several places, each linking (backlink) to the Google Business Profile.
- Add LocalBusiness schema.
- Stats section: 25+ years / 700+ projects completed / 100+ 5 star reviews / 5 year warranty.
- Pricing: under the black column, description "3 bedroom", starting price $7500.

## Decisions (Gate 1)
- Colors: same as template, copied exactly.
- Business name: Precision Painting and Handyman Services LLC (matches GMB).
- Railing = railing painting. No handyman service pages: 8 services (fence and railing merged 2026-12-24).
- Images: client photos received and placed (see Brand assets); stock photos only where the client has none.

## Open questions
- **Form inbox activation**: the first website form submission sends a one-time FormSubmit activation email to precisionpaintingfmb@gmail.com; the client must click it before forms are delivered.
- **Images**: no client photos yet for commercial or shed painting (stock photos; shed uses a Pexels photo of a painted wooden shed). Before/after pairs are not labelled: ask the client which photos are true before/after pairs.
- **"Cypress Cove"**: confirm this is the right place.
- **Commercial pricing column**: still shows "Custom quote"; does the client have a price for it?
- Address (or service-area only), hours, license/insurance, year founded, socials.
