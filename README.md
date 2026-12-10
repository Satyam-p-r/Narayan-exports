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
