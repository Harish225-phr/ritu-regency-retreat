# Ritu Regency Retreat

PREMIUM SINGLE-PAGE HOTEL WEBSITE DEVELOPMENT PROMPT — RITU REGENCY, KULLU, HIMACHAL PRADESH

Build a stunning, premium, modern, fully responsive SINGLE-PAGE WEBSITE for Ritu Regency, a hillside hotel located on Nagar Road, Seobagh, Kullu, Himachal Pradesh.

The website must look like a high-end boutique mountain hotel website with elegant typography, cinematic Himalayan photography, beautiful room showcases, premium layouts, smooth animations, and a professional booking enquiry experience.

The final result should feel like a professionally designed hospitality brand website, not a generic hotel template.

1. MOST IMPORTANT — STRICT IMAGE HANDLING RULES

NEVER USE JSON FOR IMAGES. THIS IS A STRICT REQUIREMENT.

I want all website photographs to remain in normal image file formats.

Follow these instructions carefully:

Never create images.json.
Never create image.json.
Never create gallery.json.
Never store image paths or image URLs in JSON.
Never convert photographs into JSON.
Never convert photographs into Base64.
Never create JSON image arrays or image configuration objects.
Never use Unsplash, Pexels, random stock photography, or external image APIs.
Never use random external image URLs as replacements for local photographs.
Image requirements
First inspect the complete existing src/assets/ directory.
Identify all available hotel photographs, room images, building images, balcony views, restaurant images, and mountain photographs.
Use the actual supplied photographs.
Keep photographs as normal image files.
If an image needs conversion, convert it into a regular .png file only. Do not convert it into JSON or Base64.
Import images directly into React components using ES module imports.
Use imported variables directly inside JSX.

Example:

jsx
import hotelExterior from "./assets/hotel-exterior.png";
import deluxeRoom from "./assets/deluxe-room.png";
import balconyView from "./assets/balcony-view.png";
import mountainView from "./assets/mountain-view.png";

<img src={hotelExterior} alt="Ritu Regency hotel exterior" />
<img src={deluxeRoom} alt="Deluxe room at Ritu Regency" />
<img src={balconyView} alt="Balcony view at Ritu Regency" />
<img src={mountainView} alt="Mountain scenery around Ritu Regency" />


These are examples only. Use actual filenames from the project.

IMPORTANT: Do not use placeholder images when original photographs are available. If a particular section does not have a suitable photograph, create a premium CSS-based visual instead of using random internet photographs.

Final image rule:

NORMAL PNG/JPG/WEBP FILES + DIRECT REACT IMPORTS ONLY. ZERO JSON IMAGE HANDLING.

2. VERIFIED BUSINESS INFORMATION

Use the following business details throughout the website.

Hotel Name: Ritu Regency
Hindi Name: रितु रीजेंसी
Category: 2-Star Hotel / Mountain Hotel
Rating: 4.6 / 5
Google Reviews: 208
Location: Seobagh, Kullu, Himachal Pradesh.

Complete Address

Nagar Road, Seobagh, Kullu, Himachal Pradesh 175138, India.

Contact Numbers

Primary Contact: +91 62304 30627
Additional Contact: +91 62304 30624

Use these clickable telephone links:

tel:+916230430627

tel:+916230430624

Google Maps Directions

https://www.google.com/maps/search/?api=1&query=Ritu+Regency+Seobagh+Kullu

Google Maps Embed

Use this exact iframe URL:

https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3383.819422065465!2d77.13072881088391!3d31.992910323535934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904f5187874c415%3A0x5d88ee134902e399!2sRitu%20Regency!5e0!3m2!1sen!2sin!4v1796621997827!5m2!1sen!2sin

Hotel Description

Ritu Regency is a hillside hotel situated along the Kullu–Naggar–Manali Road in Seobagh, Kullu District.

The property offers a peaceful mountain setting with beautiful valley and hill views, away from the busy atmosphere of the main town.

The hotel is suitable for families, couples, leisure travellers, and guests exploring Kullu and nearby Himalayan destinations.

3. PREMIUM DESIGN DIRECTION

Create an elegant Himalayan boutique hotel aesthetic.

Color Palette
Deep Forest Green: #173C32
Dark Pine Green: #102C25
Warm Ivory: #F8F5EE
Soft Cream: #EFE9DC
Natural Beige: #D8C7A7
Earthy Brown: #79644C
Muted Gold: #B99A62
White: #FFFFFF
Typography

Use elegant typography combinations:

Headings: Playfair Display or Cormorant Garamond.
Body: Inter or Manrope.
Buttons: Modern clean sans-serif.
Overall Design
Premium editorial layouts.
Large cinematic mountain photography.
Beautiful whitespace.
Elegant image overlays.
Refined borders and rounded corners.
Subtle shadows.
Premium navigation.
Sophisticated typography.
Beautiful responsive cards.
Smooth micro-interactions.

Avoid excessive gradients, excessive animations, cluttered layouts, and generic hotel website designs.

4. COMPLETE SINGLE-PAGE WEBSITE STRUCTURE

Build one complete homepage containing ALL the following sections.

Do not create additional pages or routes.

SECTION A — PREMIUM HERO SECTION

Create an impressive full-screen cinematic hero section.

Use the best available hotel exterior, mountain, balcony, or valley photographs from local assets.

Requirements:

Full-screen background image.
Beautiful dark overlay.
Premium typography.
Elegant entrance animations.
Responsive image cropping.
Smooth image transitions.
Three or four slides if enough suitable photographs are available.
Automatic slideshow with smooth transitions.
Manual navigation dots and arrows.
Responsive design for mobile.
Hero Content

Small eyebrow text:

WELCOME TO RITU REGENCY

Main Heading:

"Experience Peaceful Mountain Living in the Heart of Kullu"

Supporting Description:

"Discover Ritu Regency, a welcoming hillside retreat in Seobagh, Kullu. Enjoy beautiful valley surroundings, comfortable accommodation, freshly prepared food, and warm hospitality in the peaceful landscapes of Himachal Pradesh."

Show a small rating indicator:

⭐ 4.6/5 | 208 Google Reviews

Hero Buttons
Explore Our Hotel
Explore Rooms
Call Now
Get Directions

Add an elegant scroll-down indicator.

The hero should immediately create a premium impression.

SECTION B — ABOUT RITU REGENCY

Create a beautiful two-column editorial section.

Left side:

Large hotel photograph.
Elegant image framing.
Subtle hover animation.

Right side:

Small section label: ABOUT OUR HOTEL.
Large heading:

"A Peaceful Escape Above the Valley"

Description:

"Ritu Regency is a hillside hotel located in the beautiful surroundings of Seobagh, along the Kullu–Naggar–Manali Road. Designed for travellers seeking comfort and tranquillity, the property offers a relaxing atmosphere, scenic mountain surroundings, and welcoming hospitality.

Whether you are visiting Kullu for a family holiday, exploring nearby attractions, or simply looking for a peaceful mountain stay, Ritu Regency offers a convenient base for your journey."

Highlight Features
Peaceful hillside location.
Beautiful valley and mountain views.
Comfortable guest accommodation.
On-site restaurant.
Freshly prepared food.
Convenient access to nearby attractions.
Warm and attentive hospitality.

Add a CTA: Discover Our Rooms.

SECTION C — ACCOMMODATION & ROOM COLLECTION

Create a premium accommodation section.

Heading:

"Comfortable Rooms, Beautiful Mountain Views"

Subtitle:

"Find a relaxing space to unwind after a day exploring the beautiful landscapes of Kullu."

Show three room categories based on the reported booking-platform listings.

Room 1 — Executive Grand Non-AC
Premium-looking room card.
Actual room photograph.
Short description highlighting comfortable accommodation and a relaxing atmosphere.
Call to Enquire button.
Room 2 — Deluxe Vista Balcony
Actual room photograph.
Highlight the balcony and reported valley-view experience.
Elegant description.
Call to Enquire button.
Room 3 — Super Deluxe Silent Balcony Hill View
Actual room photograph.
Highlight the reported hill-view balcony experience.
Elegant description.
Call to Enquire button.

Important:

Do not invent room sizes.
Do not invent bed configurations.
Do not invent additional facilities.
Do not invent fixed room prices.
Clearly indicate that room availability and rates must be confirmed directly.

Use elegant hover zoom effects, beautiful image proportions, and premium room cards.

SECTION D — HIMALAYAN VIEWS & SURROUNDINGS

Create a visually rich full-width photographic section.

Heading:

"Where the Mountains Meet Tranquillity"

Supporting copy:

"Surrounded by the natural beauty of Kullu, Ritu Regency offers a peaceful setting with scenic valley views and a relaxing atmosphere. Enjoy the charm of hillside living and experience the quieter side of Himachal Pradesh."

Highlight:

Beautiful valley surroundings.
Peaceful hillside atmosphere.
Mountain scenery.
Scenic views from selected balconies.
Relaxing natural environment.

Use large supplied photographs.

Add subtle parallax scrolling and elegant text overlays.

Make this section visually impressive.

SECTION E — RESTAURANT & DINING

Create a dedicated restaurant and dining section.

Heading:

"Good Food, Warm Hospitality"

Description:

"Enjoy the comfort of freshly prepared meals during your stay at Ritu Regency. The on-site restaurant adds convenience to your mountain getaway, while guest feedback frequently appreciates the food and dining experience."

Highlight:

On-site restaurant.
Freshly prepared food.
Convenient in-house dining.
Room service.

Use actual restaurant and food photographs if supplied.

Do not invent restaurant menus, cuisines, operating hours, or food prices.

Add a Call to Enquire CTA.

SECTION F — AMENITIES & FACILITIES

Create an elegant icon-based amenities grid.

Use Lucide icons with consistent styling.

Display these reported facilities:

On-Site Restaurant.
Complimentary Breakfast.
Free Wi-Fi.
Free Private Parking.
Room Service.
Laundry Facilities.
Family-Friendly Accommodation.
Mountain & Valley Views.

Pet-friendly options should only be mentioned as subject to direct confirmation.

Use beautiful cards with subtle shadows, refined borders, and smooth hover effects.

Do not promise facilities beyond the supplied information.

SECTION G — EXPLORE NEARBY DESTINATIONS

Create an attractive destination showcase.

Heading:

"Discover the Beauty of Kullu & Beyond"

Subtitle:

"Explore peaceful natural surroundings, spiritual destinations, and beautiful Himalayan landscapes from your stay at Ritu Regency."

Create four destination cards.

1. Seobagh Nature Park

Reported distance: Approximately 1.3 km.

Description: "Discover a peaceful natural setting close to the hotel and enjoy the greenery and surroundings of Seobagh."

2. Dhakpo Shedrupling Monastery

Reported distance: Approximately 4.5 km.

Description: "Explore a serene Buddhist monastery and experience the spiritual atmosphere of the Kullu region."

3. Kais Wildlife Sanctuary

Reported distance: Approximately 5.5 km.

Description: "Discover the natural landscapes and wildlife surroundings of the Kullu region."

4. Raghunathjee Temple

Reported distance: Approximately 12.8 km.

Description: "Visit an important spiritual destination associated with the cultural and religious heritage of Kullu."

Additional destination:

Bijli Mahadev Temple

Reported distance: Approximately 12.4 km.

Description: "Explore a well-known Himalayan temple destination offering a memorable spiritual and scenic experience."

Distances should be described as approximate reported distances, not guaranteed road distances.

Do not invent journey times.

Use destination photographs from supplied assets where available. If not available, use elegant CSS-designed destination cards without random images.

Add a Google Maps Directions button where appropriate.

SECTION H — WHY CHOOSE RITU REGENCY

Create a premium feature section.

Heading:

"A Stay That Feels Close to Nature"

Highlight these strengths:

Peaceful hillside setting.
Scenic mountain and valley surroundings.
Comfortable and spacious room options.
Freshly prepared food.
Friendly hospitality.
Convenient access to Kullu and nearby destinations.
On-site restaurant and parking.

Use beautiful icons, short descriptions, and elegant layouts.

SECTION I — GUEST REVIEWS & RATINGS

Create a premium guest experience section.

Display:

4.6 / 5

208 Google Reviews

Use a large rating presentation with elegant stars.

Highlight reported positive guest experiences:

Peaceful surroundings.
Beautiful valley views.
Freshly prepared food.
Attentive hospitality.
Comfortable and spacious rooms.

Mention constructive feedback transparently in a subtle section:

"Some guests have reported occasional Wi-Fi connectivity issues in rooms, limited menu availability during off-peak periods, and a steep approach road."

Important:

Do not fabricate guest names.
Do not create fake testimonials.
Do not invent review quotes.
Do not invent additional review counts.
Do not display fake customer photographs.

Use a premium review-inspired design based only on the supplied feedback.

SECTION J — PHOTO GALLERY

Create a beautiful editorial-style image gallery.

Heading:

"Moments at Ritu Regency"

Use all suitable original local photographs.

Include:

Hotel exterior.
Guest rooms.
Balcony views.
Mountain scenery.
Valley surroundings.
Restaurant and dining.
Property interiors.

Requirements:

Responsive masonry or editorial grid.
Beautiful image spacing.
Hover zoom animations.
Click-to-open lightbox.
Next and previous image navigation.
Close button.
Smooth transitions.
Mobile-friendly gallery.

Use direct image imports in React.

Do not use JSON image arrays, image maps, Base64, external image URLs, or dynamic JSON-based image loading.

If there are fewer photographs, create an attractive gallery with the available original photographs rather than inserting random images.

SECTION K — BOOKING ENQUIRY SECTION

Create a premium booking enquiry section with a beautiful forest-green or mountain-photography background.

Heading:

"Plan Your Stay at Ritu Regency"

Supporting text:

"Tell us about your travel plans. Our team can help you enquire about room availability, room preferences, and booking details."

Booking Form Fields
Guest Full Name.
Mobile Number.
Email Address (optional).
Check-in Date.
Check-out Date.
Number of Adults.
Number of Children.
Preferred Room Type.
Additional Message.

Room preference options:

Executive Grand Non-AC.
Deluxe Vista Balcony.
Super Deluxe Silent Balcony Hill View.
Any Available Room.
Functional Requirements
Validate all required fields.
Validate mobile number.
Check-in cannot be earlier than the current date.
Check-out must be later than check-in.
Display clear validation errors.
Display a success message after preparing the enquiry.
Provide WhatsApp enquiry functionality.
Do not falsely claim that a room has been reserved.
Do not claim availability has been confirmed.
Do not invent room rates.
WhatsApp Integration

Use the primary contact number:

916230430627

Generate a WhatsApp enquiry containing:

Guest name.
Phone number.
Check-in date.
Check-out date.
Adults.
Children.
Preferred room.
Additional message.

Use a properly URL-encoded WhatsApp message.

Example destination:

https://wa.me/916230430627?text=...

After submission, open WhatsApp with the complete enquiry message.

Also provide a direct call option.

SECTION L — CHECK-IN & CHECK-OUT INFORMATION

Create a beautiful, compact information section.

Heading:

"Plan Your Arrival"

Display:

Check-in: 2:00 PM.
Check-out: 12:00 PM.

Important note:

"Some booking platforms report check-out at 11:00 AM. Please confirm the applicable check-in and check-out timings directly with the hotel before arrival."

Use elegant time icons and a premium two-card layout.

SECTION M — LOCATION & CONNECTIVITY

Create a visually attractive location section.

Heading:

"Find Us in the Beautiful Surroundings of Seobagh"

Description:

"Located on Nagar Road in Seobagh, Ritu Regency offers convenient access to Kullu and nearby Himalayan attractions while providing a peaceful hillside setting."

Display:

Ritu Regency

Nagar Road, Seobagh, Kullu, Himachal Pradesh 175138, India.

Phone: +91 62304 30627
+91 62304 30624

Reported Connectivity Information
Kullu Town Centre: Approximately 6.8 km.
Kullu–Manali Airport, Bhuntar: Approximately 13–16 km.

Mention that the final approach to the property may include a steep road and guests may find private vehicles or local cabs convenient.

All distances are approximate reported figures.

Google Map

Embed the exact Google Maps iframe URL supplied in the business information.

Requirements:

Fully responsive iframe.
Rounded corners.
Premium map container.
Proper mobile sizing.
Lazy loading.
Full-width location layout.

Buttons:

Get Directions.
Call Hotel.
Contact on WhatsApp.
SECTION N — FREQUENTLY ASKED QUESTIONS

Create an elegant interactive FAQ accordion.

Include these questions:

Where is Ritu Regency located?
What are the check-in and check-out timings?
Does the hotel have an on-site restaurant?
Is complimentary breakfast available?
Does the hotel offer free parking?
What room categories are available?
Does the property offer balcony or valley views?
How can I enquire about room availability?
Is Wi-Fi available?
How can I contact the hotel?

Answers must be based on supplied business information.

For details that may change, such as current Wi-Fi performance, room availability, breakfast arrangements, and pet policies, advise guests to confirm directly with the property.

Use smooth accordion animations and accessible controls.

SECTION O — PREMIUM FOOTER

Create a beautiful dark forest-green footer.

Include:

Brand

Ritu Regency

"Experience peaceful hillside hospitality, comfortable accommodation, and beautiful mountain surroundings in Seobagh, Kullu, Himachal Pradesh."

Quick Navigation
Home.
About.
Rooms.
Dining.
Amenities.
Destinations.
Gallery.
Contact.

All links should scroll to sections on the same homepage.

Contact Details

Nagar Road, Seobagh, Kullu, Himachal Pradesh 175138, India.

Phone: +91 62304 30627

Additional Phone: +91 62304 30624

Footer Buttons
Call Now.
WhatsApp Enquiry.
Get Directions.

Add copyright information:

© 2026 Ritu Regency. All Rights Reserved.

5. STICKY NAVIGATION & INTERACTIONS

Create a premium responsive navigation bar.

Desktop navigation:

Home.
About.
Rooms.
Dining.
Amenities.
Destinations.
Gallery.
Contact.

Right-side CTA:

Book Your Stay

Requirements:

Transparent navbar over hero image.
Navbar changes to solid ivory/white background on scroll.
Smooth scrolling.
Active navigation section indicator.
Beautiful mobile hamburger menu.
Mobile menu opens and closes smoothly.
All navigation links work.
No separate pages or routes.
6. PREMIUM ANIMATIONS & MICRO-INTERACTIONS

Add smooth, lightweight animations throughout the website.

Required effects:

Hero image slideshow.
Hero text entrance animation.
Fade-in on scroll.
Slide-up reveal animations.
Subtle image parallax.
Image hover zoom.
Elegant button hover effects.
Room card hover transitions.
Gallery lightbox transitions.
FAQ accordion animations.
Smooth navigation transitions.
Section reveal effects.
Floating mobile call button.
Floating WhatsApp enquiry button.

Use CSS animations and Intersection Observer where appropriate.

Respect prefers-reduced-motion.

Do not overuse animations. The website should remain fast and elegant.

7. MOBILE RESPONSIVE REQUIREMENTS

The website must look excellent on:

Large desktop.
Standard desktop.
Laptop.
Tablet.
Mobile phones.

Mobile-specific requirements:

Properly cropped hero image.
Readable headings.
Easy-to-use hamburger navigation.
Full-width booking CTA where appropriate.
Responsive room cards.
Responsive gallery.
Easy date selection.
Proper form spacing.
Mobile-friendly Google Map.
No horizontal overflow.
Floating call and WhatsApp buttons.
Optimized image sizes.
8. SEO & TECHNICAL IMPLEMENTATION

Use the existing project framework and architecture.

Requirements:

React components.
Clean and reusable component structure.
Semantic HTML5.
Responsive CSS.
Lucide icons if available.
Smooth scrolling.
Accessible forms and navigation.
Optimized local images.
Lazy loading for below-the-fold images.
Descriptive image alt attributes.
No broken image paths.
No unnecessary dependencies.
No browser console errors.
SEO Title

Ritu Regency Kullu | Mountain View Hotel in Seobagh, Himachal Pradesh

Meta Description

Experience peaceful mountain hospitality at Ritu Regency, Seobagh, Kullu. Explore comfortable rooms, valley views, an on-site restaurant, and convenient access to nearby Himalayan attractions.

Structured Data

Add appropriate Hotel and LocalBusiness structured data using only verified business information.

Use:

Business name.
Address.
Telephone numbers.
Hotel category.
Geographic location based on the supplied Google Maps information.

Use the supplied 4.6 rating and 208 review count only where the structured data implementation and supporting review source are appropriate.

Do not invent prices, operating hours, or other business information.

9. DEVELOPMENT ARCHITECTURE

Maintain the existing project architecture.

Use reusable React components such as:

Navbar.
HeroSection.
AboutSection.
RoomsSection.
DiningSection.
ViewsSection.
AmenitiesSection.
DestinationsSection.
ReviewsSection.
GallerySection.
BookingSection.
TimingsSection.
LocationSection.
FAQSection.
Footer.
FloatingContactButtons.

All components must be rendered on ONE SINGLE PAGE.

Keep styling clean and maintainable.

Do not introduce unnecessary routing.

10. FINAL TESTING & VERIFICATION

Before declaring the project complete:

Inspect the complete existing project.
Inspect the entire src/assets/ folder.
Identify and use actual supplied photographs.
Keep images in normal PNG/JPG/WEBP formats.
If necessary, convert photographs into normal PNG files only.
Import images directly into React components.
Do not create any JSON image files.
Search the project for JSON-based image handling and remove it.
Verify that all images load correctly.
Test the hero carousel.
Test sticky navigation.
Test all homepage navigation links.
Test the booking enquiry form.
Test WhatsApp message generation.
Test both telephone links.
Test the Google Maps embed.
Test the gallery lightbox.
Test FAQ accordion interactions.
Check mobile, tablet, and desktop layouts.
Fix all console errors and broken layouts.

Do not mark features as tested unless they have actually been tested.

FINAL DESIGN EXPECTATION

The final website should look like a premium Himalayan boutique hotel website.

It should have:

A breathtaking cinematic hero.
Elegant hotel introduction.
Premium room showcases.
Beautiful mountain and valley visuals.
Restaurant and dining section.
Modern amenities grid.
Nearby destination showcase.
Guest rating presentation.
Beautiful photo gallery.
Functional booking enquiry.
WhatsApp integration.
Google Maps integration.
Premium footer.
Smooth animations.
Excellent mobile experience.

MOST IMPORTANT FINAL INSTRUCTION:

This must be ONE COMPLETE, PREMIUM, FULLY RESPONSIVE SINGLE-PAGE WEBSITE.

Do not create multiple pages.

Do not use JSON images.

Do not convert photographs into JSON or Base64.

Keep all photographs as normal image files (PNG/JPG/WEBP) and import them directly into React using their actual filenames.

Use original local photographs wherever available.

Build the entire website with professional UI/UX, beautiful visual storytelling, clean code, and fully functional interactions.

The final result must feel like a professionally developed hotel website ready to present to real customers.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/94281a7f-77e7-4a01-8021-f63d3a81598b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
