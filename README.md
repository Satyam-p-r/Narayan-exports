# Harinarayan V6 — continuous journey prototype
Run `python3 -m http.server 8000` from this folder, then visit http://localhost:8000. Static GitHub Pages compatible.

V6 combines the crane, loading truck, expanding services panel and road turn into one sticky SVG timeline. Globe is preserved, with slower route pulses. Ocean is procedural canvas water with a raster ship and scroll-driven zoom; cloud and aircraft transitions use layered CSS and raster imagery. The GLB files are retained for future integration, but this version deliberately uses 2D assets for the continuous scene; the camera turn is a crossfade to an overhead illustration, not a true 3D camera move. Vanta is not integrated. No reference website code or assets are used.

Configure the verified WhatsApp number in app.js and add assets/company/founder.webp before deployment. Confirm asset commercial-use rights. Delivery commitment is subject to agreed terms.

Validation: JS syntax and inline Chromium runtime smoke test; local HTTP navigation blocked by environment, so full visual/scroll/mobile testing is outstanding.

V8: sequential service panels, six scrolling roadside milestones, mobile left road, contrasting container colours.

V13: Optional real overhead ocean video: place a licensed MP4 at assets/ocean.mp4. The site detects it automatically; otherwise a calm blue gradient is used. Aircraft mask rebuilt; atmospheric diffusion replaces cloud textures.

## V14
Ocean MP4 is an original synthetic wave animation, not real footage. Replace assets/ocean.mp4 with licensed overhead footage if desired. Suggested source: https://www.pexels.com/video/stunning-aerial-view-of-blue-ocean-waves-33840287/ (download unavailable in build environment). Lower scene CSS consolidated; upper scene preserved.

## V16
Ocean reading interval uses the new supplied ship video trimmed from 1.5 to 3.5 seconds, forward-only native looping. Original ocean video remains the scroll-controlled reveal and cloud transition. Short crossfades soften the clip changes.

## V17
Full original 4.032-second ship loop replaces trimmed clip. Original reveal video stops at 1.9 seconds; no cloud footage is played. Ocean dissolves directly into atmospheric aircraft scene. Native forward looping retained. Visual browser testing pending.

## V18
Original ship reveal now continues to 2.92 seconds before the full forward loop. The incoming loop starts slightly enlarged and eases to its native framing. Clouds remain omitted.

V19: overhead tractor rendered from supplied GLB, three-lane road, mobile centering, scroll-linked suspension and cargo sway.

## V20
Mobile-specific 700svh land journey and 400svh ocean journey (previously 1550 + 850). Mobile services and milestones share a dark vertical track; desktop timeline retained. Google Fonts Chakra Petch and Inter use network access with local system fallbacks. Existing ocean videos retained. WhatsApp number remains unconfigured. Visual device testing required.

V22: shortened cargo timeline; local inline business icons; active reading emphasis and cargo progress.

## V23 — automatic ship reveal
The original container-to-ship video plays automatically when the ocean stage pins, stopping at 2.92 seconds before the cloud footage. The full tracking loop then plays while the benefits appear. No wheel or touch interception; scrolling ahead skips the reveal. Returning above the ocean resets it. A timeout handles stalled media. Crane and aircraft remain as in V22; this release changes only the ship handoff. Test on mobile Safari and Chrome, including autoplay and fast swipes.

## V24
Final road milestone reaches its reading position before the truck centres. Ocean reading phase extended; final benefit and CTA use measured travel. Aircraft exit now coincides with end of pinned scene. Mobile founder top padding reduced. Browser visual testing pending.

V26: mobile dynamic viewport stages, single founder section, header language selector (EN/RU/ES/AR), local translation catalog. Founder portrait placeholder removed until photo supplied. Browser/device QA and translation review pending.

V27: Mobile aircraft tail-linked translated founder preview and automatic handoff to real founder section. Desktop and reduced motion unchanged.

V28: mobile cargo stage has its own light background, with dark road backing retained; cargo text above artwork and viewport sizing retained. Browser visual verification pending.

V29: Mobile cargo background remains cream until truck rotation; full-stage dark layer fades in with rotation, with stable SVG positioning. Desktop unchanged.

## V30 regression fix
Compared V25–V29 CSS and journey code. V25 uses a ground plane positioned by SVG coordinates; V26 added a dark outer backing; V28 introduced stage phase overrides; V29 replaced the ground with a full-stage rotation fade. V30 removes V28/V29 overrides and restores the coordinate-driven physical ground, keeps it opaque beneath the machinery, and uses the existing overhead road opacity for the transition. The mobile stage has its own cream background and dark outer backing; dynamic viewport sizing remains. Desktop and JavaScript choreography are unchanged. Translation files unchanged.

Validation: JavaScript syntax checked. Chromium visual testing attempted but navigation blocked by administrator policy; inline fallback timed out. Requested width, reverse scroll, resize and language interaction checks remain unverified. Test on actual Android Chrome before deployment.

V31: mobile reading progress ends at raw .91, centering begins .94; final padding 24px. Three localized service pages with preselected enquiry forms. WhatsApp number remains unconfigured. Visual testing not performed.

## V32
Contextual enquiry panels for road milestones and ocean benefits, clickable service cards, floating quote action, translated panel labels and about page. Mobile journey length derives from measured content height. Existing machinery geometry unchanged. Set window.HN_WHATSAPP to verified international digits before launch (otherwise WhatsApp recipient selection is required). Browser visual and touch testing not performed; syntax and archive checks only. Globe destinations remain decorative.

## V33 production refactor
Single shared service and milestone nodes relocate between desktop animation slots and mobile grid; founder node relocates during flight. Section numbering 01–08. Loader load event and 2500 ms fallback. Direct WhatsApp recipient 8613246433786; required name/product validation and encoded messages. Raster image dimensions and lazy loading, RTL arrows and LTR coordinates/telephone inputs. Static checks only; real-device scroll, animation, RTL and WhatsApp delivery require verification before handover.

V34: Interactive categories and city enquiries, team portraits, trade strip, FAQ and mobile actions. Trade registration and QC claims require client verification; no absolute QC guarantee asserted. Visual browser tests pending.

## V35
Crest cropped from supplied screenshot (not original vector); PNG favicon. Removed trade strip. Founder story supplied by client, translated. Ground typography reveal independent of physical ground. Mobile hero gradient. Browser visual testing pending.

V36: oversized horizontal typography, expanded founder story, compact multilingual FAQ assistant. Visual testing pending.

V37: timed two-word reveal, featured founder and team biographies, conversational rule-based assistant with session history and WhatsApp handoff. Browser visual testing pending.

## V39
Homepage navigation and shipping card links updated; category and company links retained. Existing end-to-end page remains linked because it matches the service. Sitemap lists five requested URLs plus two existing service URLs; lastmod reflects this release. Chat assistant uses a local guided flow, collects product, quantity and destination, and displays a reviewable WhatsApp summary only after affirmative consent. WhatsApp opens a draft; customer sends it. No booking or payment integration. Browser/device and live WhatsApp tests pending.

## V44
Mobile flight triggers once on crossing the final ship-card boundary, runs for 4.4 seconds, and temporarily suppresses repeated gestures. Escape skips; reduced motion and desktop remain unchanged. Browser/device testing pending.

## V47
Mobile automatic flight shortened to 2.5 seconds (900 ms entry, 500 ms hold, 800 ms exit, 300 ms fade). Persistent page scroll-position rail and localized final ship continuation cue added on homepage. No change to flight trigger or other pages. Browser/device testing pending.

## V48 — Corporate services, inquiries and refreshed team (20 Dec 2026)

- Preserves the V47 cinematic homepage, transport assets and scroll timing; only
  the obsolete inline homepage form handler has been removed from `app.js`.
- Top navigation now exposes Services and Inquiries on desktop and mobile.
  The responsive menu, language selector, square crest and chatbot are retained.
- Added `services.html`: static overview linking to sourcing, sourcing + shipping,
  international freight, end-to-end imports and China admissions.
- Added `admissions.html`: educational pathways, technology/research, application
  guidance, and a link to the official Study in China portal. No claim of
  guaranteed admission, grants, visas or institutional affiliations.
- Added `inquiries.html`: the only webpage enquiry form, with trade vs. education
  fields; industry/category/milestone buttons pass the relevant context via
  encoded URL parameters. WhatsApp and email links prepare a message for the
  visitor to send; no submission backend or message delivery confirmation.
- Email: harryntc@icloud.com. WeChat ID: imhnv4000 (copy button).
  WhatsApp: +86 132 4643 3786. Contact channels appear in all footers.
- Founder: Dr. Harry Narayan, updated portrait. Added Salma Ait Benha to both
  team listings: household goods, furniture, textiles, home décor and general
  consumer products; excludes battery-related products and laboratory-testing
  items. All displayed team portraits use small, consistent responsive thumbnails.
- Testimonials: two **explicitly labelled illustrative sample quotes** with
  generated fictional headshots; not actual reviews or customer endorsements.
  Before production, replace both example quotes, buyer labels and two images
  (assets/sample-review-1.webp and assets/sample-review-2.webp) with approved
  authentic customer feedback and permitted photographs, and only then remove
  the sample disclaimer. Update the matching four-language keys in i18n.js.
- Replaced chatbot launcher artwork with the text "Ask me!!" (localized);
  existing chat handoff flow retained, plus admissions guidance and link.
- New pages have canonical URLs, independent titles/descriptions, Open Graph
  and Organization/BreadcrumbList schema; sitemap updated to list all ten pages.
  New navigation, team copy, sample testimonials, inquiry and admissions content
  are translated into EN/RU/ES/AR. Older English-only copy in existing detail
  pages is retained from V47.
- The source ZIP is not a live deployment. Upload all files together to the
  existing GitHub hosting repository, preserving the directory structure.

### V48 verification
- All JavaScript parsed with Node.js.
- All ten HTML pages parsed; local file references, anchor targets, duplicate
  IDs, and JSON-LD validated. Sitemap validated against page files.
- Executed form logic in a controlled Node VM: category prefill, admission
  conditional fields, whitespace rejection, encoded URLs/newlines/ampersands,
  email handoff and service switching passed.
- Browser launch was attempted, but the environment's Chromium launcher has
  no browser binary. Actual rendering at 320/360/390/430 desktop/mobile,
  scrolling, real external WhatsApp/email opening, and visual RTL remain to
  be smoke-tested on a real browser before publishing.

### Main V48 files
`corporate.css` keeps changes outside the animation layers.
`corporate.js` handles contextual inquiry navigation, adaptive form and contact
copy actions. `lead.js` now directs milestones to the dedicated inquiry page
instead of spawning an overlapping side-form.

## V49 — Team, office and testimonial updates
- Home is now shown directly in the compact header. Existing desktop Home remains.
- Salma Ait Benha serves North Africa and the Middle East; product focus and
  battery/laboratory-testing exclusion retained.
- Zyan Ali: removed Mentor, added China admissions guidance.
- About: removed Why Sanya and Hainan section. Company details, inquiry contact,
  and footers show offices in Sanya and Yiwu, China. Homepage description says
  based in China. Registered-entity structured postal data remains Sanya;
  no Yiwu street address was provided.
- Testimonials: five-item responsive carousel with autoplay (6.5–16 seconds
  depending on quote length), manual navigation/dots and pause/play. Pauses
  when out of view, hovered, focused, or the tab is hidden. Reduced-motion
  settings default to paused. The three submitted quotations are lightly
  corrected for brand spelling, with the 18% claim retained as submitted and
  explicitly pending verification. Spanish and Arabic slides are illustrative
  copy, not customer endorsements.
- **Photo slots:** replace assets/testimonial-1.webp through
  assets/testimonial-5.webp with approved customer portraits. Each currently
  contains a neutral placeholder silhouette. Update the corresponding
  review-name in index.html. Daniel R., Michael T., Alex M., Valeria M. and
  Omar A. are illustrative placeholders, not verified clients. Replace the
  sample quotations and verify all attribution (including the 18% performance
  claim) before removing the draft status labels. Do not publish the
  illustrative names or sample wording as actual testimonials.
- Quote language stays fixed to the original English, Spanish or Arabic on
  each slide, while the heading, controls and draft labels follow the
  selected website language.
- Updated i18n.js in the existing language dictionaries, with V49 keys for
  carousel controls and office labels. Cinematic scene scripts and media
  are otherwise unchanged.
- Validation: all ten HTML pages parsed; local assets, link/anchor targets,
  JSON-LD, required navigation, carousel slides and language tags checked.
  All JavaScript syntax checks pass; carousel state transitions and language
  controls were exercised in a mocked DOM. The local Chromium binary remains
  unavailable, so real-browser rendering and touch interaction are not
  visually verified.

## V50 — Founder-supplied testimonials and stable translation keys

- V50 replaces the V49 draft carousel entirely except for the original
  “Our hands and eyes in China.” quotation, which remains unattributed because
  the client name was not supplied. The six new testimonials and their country
  information are supplied by the client; punctuation, capitalization and
  obvious grammatical errors have been lightly corrected without changing the
  intended meaning. No fabricated client names or previous illustrative
  performance claims remain on the website.
- The seven photo slots remain neutral, replaceable placeholders. Replace files
  in the following order with authorized customer photographs:
  1. assets/testimonial-1.webp — Dany Fernández (Argentina)
  2. assets/testimonial-2.webp — Omar Al-Hassan (Saudi Arabia)
  3. assets/testimonial-3.webp — Williamson (United Kingdom)
  4. assets/testimonial-4.webp — Anna Sokolova (Russia)
  5. assets/testimonial-5.webp — Afridi (Afghanistan)
  6. assets/testimonial-6.webp — Shyam (India)
  7. assets/testimonial-7.webp — original, unnamed testimonial
- Admission engineering pathway is now Engineering & technology. AI and
  robotics references were removed in all four language dictionaries,
  on the admissions page and from its inquiry prefill URL.
- Header Inquiries link uses plain text instead of the yellow box.
- Added the supplied Instagram channel @harryntc.co to every footer and
  Organization structured data.
- `i18n.js` now contains one human-readable, indented dictionary for all four
  languages. All formerly version-numbered keys are now version-independent
  (for example, `team_salma_bio`, `team_zyan_role`, `inquiries`,
  `review_previous`). Existing `text_` keys are retained because their numeric
  suffixes identify text entries, not software versions. All HTML attributes
  and JavaScript references have been migrated together.
- Validation: JavaScript syntax, all local HTML paths and fragments, all 201
  static translation keys in every language, dynamic key presence, seven
  testimonial slides, carousel autoplay/navigation/pause/wrap and Arabic
  controls, Instagram links and organization schema were checked. Local browser
  rendering remains unverified due to the unavailable Chromium executable.
- This ZIP is a source package, not a deployment. Upload the entire content
  directory together to avoid stale translation keys.
