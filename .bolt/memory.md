# Project memory

## Product intent & audience

- Single-page premium hotel website for **Ritu Regency**, a hillside hotel in Seobagh, Kullu, Himachal Pradesh (Nagar Road, HP 175138).
- Audience: travelers seeking Himalayan/valley-view hospitality; target is a polished, "boutique Himalayan" presentation ready for real customers.
- Key business facts: phones +91 62304 30627 and +91 62304 30624; Kullu town centre ~6.8 km; Bhuntar airport ~13–16 km (approximate reported figures); final approach may be steep — recommend private vehicle/local cabs. 4.6 rating / 208 reviews (use only where review source is appropriate).

## Brand personality & voice

- Peaceful, warm, premium hillside hospitality; mountain-valley storytelling tone.
- Voice: elegant, inviting, factual — never invent prices, hours, or amenities; advise guests to confirm changeable details (Wi-Fi, availability, breakfast, pet policy) directly with the property.

## Visual design & UX direction

- Palette: dark forest-green + ivory with gold accents; transparent navbar over hero → solid ivory/white on scroll.
- Typography: Playfair Display (headings) + DM Sans (body), loaded in the root route.
- Structure: 15+ sections on ONE page, no routing — Navbar, HeroSection (slideshow + entrance animation), About, Rooms, Dining, Views, Amenities, Destinations, Reviews, Gallery (lightbox), BookingSection (WhatsApp enquiry form), Timings, Location (responsive lazy-loaded Google Maps iframe, rounded premium container), FAQ (accessible animated accordion), Footer (dark forest green), FloatingContactButtons (call + WhatsApp).
- Interactions: Intersection Observer reveals (fade/slide-up), parallax, image hover zoom, smooth scrolling, active nav indicator, animated hamburger menu, `prefers-reduced-motion` respected, lightweight usage overall.
- Mobile: no horizontal overflow, full-width CTAs, floating call/WhatsApp buttons, responsive cards/gallery/map.

## Decisions, constraints & rationale

- Framework: vite-react; reusable components under existing architecture; Lucide icons; semantic HTML5.
- Images: real local photos in `src/assets/` imported directly (PNG/JPG/WEBP); JSON/Base64 image handling is forbidden and was removed/avoided.
- SEO: title "Ritu Regency Kullu | Mountain View Hotel in Seobagh, Himachal Pradesh", plus meta description and Hotel/LocalBusiness structured data using only verified info.
- Verified state: build passes, 5 tests pass (incl. booking form validation), lint clean aside from pre-existing warnings; room-card "Call to Enquire" wired to real tel: links.
- Known limitation: no browser available in environment — visual/runtime behaviors (hero carousel, lightbox, WhatsApp flow, map embed) verified via code/build only; user asked to verify on preview.

## Open questions & assumptions

- WhatsApp number for the enquiry deep link assumed to be one of the two hotel phone numbers — confirm which.
- Google Maps iframe URL to come from supplied business information; confirm exact embed string.
- FAQ answers were based on supplied business info; changeable details intentionally deferred to direct guest confirmation — may need periodic updates.
- Pre-existing lint warnings left in place; decide whether to clean up.