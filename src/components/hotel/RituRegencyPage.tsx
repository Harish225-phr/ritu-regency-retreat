import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Coffee,
  Flower2,
  Home,
  MapPin,
  Menu,
  Mountain,
  Navigation,
  Phone,
  Star,
  Utensils,
  Users,
  WashingMachine,
  Wifi,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { createEnquirySchema, type EnquiryDetails } from "@/lib/enquiry-validation";

import hotelExterior from "@/assets/hotel-exterior-aerial.png";
import hotelSide from "@/assets/hotel-side-approach.png";
import hotelCourtyard from "@/assets/hotel-courtyard.png";
import hotelFront from "@/assets/hotel-front.webp";
import balconyView from "@/assets/balcony-valley-view.png";
import balconyFrame from "@/assets/balcony-framed-view.png";
import roomWide from "@/assets/guest-room-wide.png";
import roomDetail from "@/assets/guest-room-detail.png";
import reception from "@/assets/hotel-reception.png";
import bathroom from "@/assets/guest-bathroom.png";

const phonePrimary = "+91 62304 30627";
const phoneSecondary = "+91 62304 30624";
const whatsappNumber = "916230430627";
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=Ritu+Regency+Seobagh+Kullu";
const mapsEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3383.819422065465!2d77.13072881088391!3d31.992910323535934!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3904f5187874c415%3A0x5d88ee134902e399!2sRitu%20Regency!5e0!3m2!1sen!2sin!4v1796621997827!5m2!1sen!2sin";

const navigationLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Rooms", href: "#rooms", id: "rooms" },
  { label: "Dining", href: "#dining", id: "dining" },
  { label: "Amenities", href: "#amenities", id: "amenities" },
  { label: "Destinations", href: "#destinations", id: "destinations" },
  { label: "Gallery", href: "#gallery", id: "gallery" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const heroPhotos = [
  {
    src: hotelExterior,
    alt: "Ritu Regency hotel set against the hills of Seobagh",
    caption: "A hillside stay, close to nature",
  },
  {
    src: hotelFront,
    alt: "Front entrance and mountain-style balconies at Ritu Regency",
    caption: "A welcoming mountain retreat",
  },
  {
    src: hotelCourtyard,
    alt: "Ritu Regency courtyard with the surrounding hills beyond",
    caption: "Peaceful moments in Seobagh",
  },
];

const roomChoices = [
  {
    name: "Executive Grand Non-AC",
    image: roomWide,
    imageAlt: "A wood-panelled guest room at Ritu Regency",
    description:
      "A comfortable place to settle in, with a warm timber interior and a relaxed mountain-stay atmosphere.",
    detail: "Comfortable accommodation",
  },
  {
    name: "Deluxe Vista Balcony",
    image: balconyView,
    imageAlt: "The covered wooden balcony and valley surroundings at Ritu Regency",
    description:
      "Step onto a sheltered balcony and take in the valley surroundings from a quiet place of your own.",
    detail: "Balcony · reported valley view",
  },
  {
    name: "Super Deluxe Silent Balcony Hill View",
    image: roomDetail,
    imageAlt: "A guest room with a warm wood interior at Ritu Regency",
    description:
      "A restful room option for guests who prefer a peaceful setting and a balcony with hill-view surroundings.",
    detail: "Balcony · reported hill view",
  },
];

const amenityItems = [
  { title: "On-site restaurant", icon: Utensils },
  { title: "Complimentary breakfast", icon: Coffee },
  { title: "Free Wi-Fi", icon: Wifi },
  { title: "Free private parking", icon: Car },
  { title: "Room service", icon: Home },
  { title: "Laundry facilities", icon: WashingMachine },
  { title: "Family-friendly accommodation", icon: Users },
  { title: "Mountain & valley views", icon: Mountain },
];

const destinations = [
  {
    name: "Seobagh Nature Park",
    distance: "Approx. 1.3 km",
    description:
      "Discover a peaceful natural setting close to the hotel and enjoy the greenery and surroundings of Seobagh.",
  },
  {
    name: "Dhakpo Shedrupling Monastery",
    distance: "Approx. 4.5 km",
    description:
      "Explore a serene Buddhist monastery and experience the spiritual atmosphere of the Kullu region.",
  },
  {
    name: "Kais Wildlife Sanctuary",
    distance: "Approx. 5.5 km",
    description: "Discover the natural landscapes and wildlife surroundings of the Kullu region.",
  },
  {
    name: "Raghunathjee Temple",
    distance: "Approx. 12.8 km",
    description:
      "Visit an important spiritual destination associated with the cultural and religious heritage of Kullu.",
  },
  {
    name: "Bijli Mahadev Temple",
    distance: "Approx. 12.4 km",
    description:
      "Explore a well-known Himalayan temple destination offering a memorable spiritual and scenic experience.",
  },
];

const galleryPhotos = [
  {
    src: hotelExterior,
    alt: "Elevated view of Ritu Regency and the hillside surroundings",
    caption: "The hotel & hillside",
  },
  {
    src: balconyView,
    alt: "Mountain and valley scenery framed by the guest balcony",
    caption: "From the balcony",
  },
  { src: roomWide, alt: "Wide view of a guest room at Ritu Regency", caption: "A welcoming room" },
  {
    src: hotelFront,
    alt: "The front entrance of Ritu Regency",
    caption: "Arriving at Ritu Regency",
  },
  {
    src: balconyFrame,
    alt: "Mountain surroundings seen through a timber balcony",
    caption: "A quiet view",
  },
  { src: reception, alt: "Warm wood reception area at Ritu Regency", caption: "A warm welcome" },
  {
    src: hotelSide,
    alt: "Side approach and balconies of Ritu Regency",
    caption: "A hillside approach",
  },
  {
    src: roomDetail,
    alt: "A guest room with timber details and a comfortable bed",
    caption: "Room details",
  },
  {
    src: hotelCourtyard,
    alt: "Ritu Regency courtyard and surrounding hillside",
    caption: "Around the property",
  },
  { src: bathroom, alt: "Guest bathroom at Ritu Regency", caption: "Guest bathroom" },
];

const frequentlyAskedQuestions = [
  {
    question: "Where is Ritu Regency located?",
    answer:
      "Ritu Regency is on Nagar Road in Seobagh, Kullu, Himachal Pradesh 175138, India, along the Kullu–Naggar–Manali Road.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "Reported timings are check-in at 2:00 PM and check-out at 12:00 PM. Some booking platforms report check-out at 11:00 AM, so please confirm your applicable timings with the hotel before arrival.",
  },
  {
    question: "Does the hotel have an on-site restaurant?",
    answer:
      "Yes. An on-site restaurant and room service are listed. Please contact the property for current dining details.",
  },
  {
    question: "Is complimentary breakfast available?",
    answer:
      "Complimentary breakfast is listed. Please confirm the current breakfast arrangements directly with the hotel.",
  },
  {
    question: "Does the hotel offer free parking?",
    answer:
      "Free private parking is listed among the hotel facilities. Contact the property if you need to confirm arrangements for your vehicle.",
  },
  {
    question: "What room categories are available?",
    answer:
      "Reported categories include Executive Grand Non-AC, Deluxe Vista Balcony, and Super Deluxe Silent Balcony Hill View. Please enquire directly about availability and rates.",
  },
  {
    question: "Does the property offer balcony or valley views?",
    answer:
      "Selected room listings report balcony, valley, or hill views. The view and room allocation should be confirmed directly with the hotel.",
  },
  {
    question: "How can I enquire about room availability?",
    answer:
      "Send an enquiry through the WhatsApp form on this page or call +91 62304 30627. Your enquiry is not a reservation until the hotel confirms it.",
  },
  {
    question: "Is Wi-Fi available?",
    answer:
      "Free Wi-Fi is listed. Some guests have reported occasional connectivity issues in rooms; please confirm current Wi-Fi details directly with the property.",
  },
  {
    question: "How can I contact the hotel?",
    answer:
      "Call +91 62304 30627 or +91 62304 30624. You can also send a WhatsApp enquiry to the primary number.",
  },
];

function localDateValue(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function nextDateValue(value: string) {
  if (!value) return localDateValue(new Date());
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return localDateValue(date);
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading--${align} reveal`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? <p className="section-intro">{description}</p> : null}
    </div>
  );
}

function HotelLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      className={`hotel-logo${footer ? " hotel-logo--footer" : ""}`}
      href="#home"
      aria-label="Ritu Regency home"
    >
      <span className="hotel-logo__mark" aria-hidden="true">
        R
      </span>
      <span className="hotel-logo__wordmark">
        <strong>Ritu Regency</strong>
        <span>रितु रीजेंसी · KULLU</span>
      </span>
    </a>
  );
}

function HotelNavigation({ activeSection }: { activeSection: string }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <header className={`hotel-nav${isScrolled ? " hotel-nav--scrolled" : ""}`}>
      <div className="hotel-nav__inner">
        <HotelLogo />
        <nav className="hotel-nav__desktop" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <a
              key={link.id}
              className={activeSection === link.id ? "is-active" : ""}
              href={link.href}
              aria-current={activeSection === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hotel-nav__actions">
          <Button asChild className="nav-book-button">
            <a href="#booking">
              Book Your Stay <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="nav-menu-button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`hotel-nav__mobile${menuOpen ? " hotel-nav__mobile--open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigationLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
        ))}
        <a
          className="hotel-nav__mobile-book"
          href="#booking"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
        >
          Book Your Stay <ArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhoto((current) => (current + 1) % heroPhotos.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const changePhoto = (direction: number) => {
    setActivePhoto((current) => (current + direction + heroPhotos.length) % heroPhotos.length);
  };

  return (
    <section className="hotel-hero" id="home" aria-label="Ritu Regency introduction">
      <div className="hotel-hero__photos" aria-hidden="true">
        {heroPhotos.map((photo, index) => (
          <img
            className={`hotel-hero__photo${index === activePhoto ? " hotel-hero__photo--active" : ""}`}
            key={photo.src}
            src={photo.src}
            alt=""
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        ))}
      </div>
      <div className="hotel-hero__shade" />
      <div className="hotel-hero__content page-container">
        <p className="hero-kicker">
          <span /> WELCOME TO RITU REGENCY
        </p>
        <h1>
          Experience Peaceful Mountain Living <em>in the Heart of Kullu</em>
        </h1>
        <p className="hotel-hero__description">
          Discover Ritu Regency, a welcoming hillside retreat in Seobagh, Kullu. Enjoy beautiful
          valley surroundings, comfortable accommodation, freshly prepared food, and warm
          hospitality in the peaceful landscapes of Himachal Pradesh.
        </p>
        <div className="hero-rating" aria-label="Rated 4.6 out of 5 from 208 Google reviews">
          <span className="hero-rating__stars" aria-hidden="true">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </span>
          <span>
            <strong>4.6 / 5</strong>
            <i />
            208 Google Reviews
          </span>
        </div>
        <div className="hotel-hero__actions">
          <Button asChild className="button-light">
            <a href="#about">
              Explore Our Hotel <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" className="button-hero-outline">
            <a href="#rooms">
              Explore Rooms <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div className="hotel-hero__contact-links">
          <a href="tel:+916230430627">
            <Phone aria-hidden="true" /> Call Now
          </a>
          <a href={directionsUrl} target="_blank" rel="noreferrer">
            <MapPin aria-hidden="true" /> Get Directions
          </a>
        </div>
      </div>
      <div className="hero-photo-caption" aria-live="polite">
        {heroPhotos[activePhoto]?.caption}
      </div>
      <div className="hero-controls" aria-label="Hero photo controls">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="hero-control"
          aria-label="Previous photo"
          onClick={() => changePhoto(-1)}
        >
          <ChevronLeft aria-hidden="true" />
        </Button>
        <div className="hero-dots" role="group" aria-label="Choose a hero photo">
          {heroPhotos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              className={`hero-dot${index === activePhoto ? " hero-dot--active" : ""}`}
              aria-label={`Show photo ${index + 1}: ${photo.caption}`}
              aria-pressed={index === activePhoto}
              onClick={() => setActivePhoto(index)}
            />
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="hero-control"
          aria-label="Next photo"
          onClick={() => changePhoto(1)}
        >
          <ChevronRight aria-hidden="true" />
        </Button>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to learn about Ritu Regency">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown aria-hidden="true" />
      </a>
    </section>
  );
}

function AboutSection() {
  const highlights = [
    "A peaceful hillside location",
    "Beautiful valley and mountain surroundings",
    "Comfortable guest accommodation",
    "An on-site restaurant and freshly prepared food",
    "Convenient access to nearby attractions",
    "Warm and attentive hospitality",
  ];

  return (
    <section id="about" className="section section--about">
      <div className="page-container about-layout">
        <div className="about-photo reveal">
          <img
            src={balconyFrame}
            alt="Hillside valley viewed from a wooden Ritu Regency balcony"
            loading="lazy"
          />
          <div className="about-photo__caption">
            <span>01</span> A quieter side of Kullu
          </div>
          <div className="about-photo__seal">
            <span>HIMACHAL</span>
            <Mountain aria-hidden="true" />
            <span>PRADESH</span>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow reveal">ABOUT OUR HOTEL</p>
          <h2 className="reveal">
            A Peaceful Escape <em>Above the Valley</em>
          </h2>
          <p className="about-copy__lead reveal">
            Ritu Regency is a hillside hotel located in the beautiful surroundings of Seobagh, along
            the Kullu–Naggar–Manali Road. Designed for travellers seeking comfort and tranquillity,
            the property offers a relaxing atmosphere, scenic mountain surroundings, and welcoming
            hospitality.
          </p>
          <p className="about-copy__text reveal">
            Whether you are visiting Kullu for a family holiday, exploring nearby attractions, or
            simply looking for a peaceful mountain stay, Ritu Regency offers a convenient base for
            your journey.
          </p>
          <ul className="about-highlights reveal">
            {highlights.map((highlight) => (
              <li key={highlight}>
                <Check aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
          <Button asChild className="text-link-button reveal">
            <a href="#rooms">
              Discover Our Rooms <ArrowRight aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function RoomsSection() {
  return (
    <section id="rooms" className="section section--rooms">
      <div className="page-container">
        <SectionHeading
          eyebrow="ROOMS & STAYS"
          title="Comfortable Rooms, Beautiful Mountain Views"
          description="Find a relaxing space to unwind after a day exploring the beautiful landscapes of Kullu."
          align="center"
        />
        <div className="room-grid">
          {roomChoices.map((room, index) => (
            <article className="room-card reveal" key={room.name}>
              <a
                className="room-card__image"
                href="#booking"
                aria-label={`Enquire about ${room.name}`}
              >
                <img src={room.image} alt={room.imageAlt} loading="lazy" />
                <span className="room-card__number">0{index + 1}</span>
                <span className="room-card__image-arrow">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </a>
              <div className="room-card__body">
                <p className="room-card__detail">
                  <span />
                  {room.detail}
                </p>
                <h3>{room.name}</h3>
                <p>{room.description}</p>
                <Button asChild variant="outline" className="room-card__button">
                  <a href={`tel:${phonePrimary.replaceAll(" ", "")}`}>
                    Call to Enquire <Phone aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
        <p className="room-note reveal">
          <span>01</span> Room availability and rates are confirmed directly with the hotel.
        </p>
      </div>
    </section>
  );
}

function ViewsSection() {
  return (
    <section className="views-band" aria-labelledby="views-heading">
      <img
        src={hotelSide}
        alt="The hillside setting and mountain scenery around Ritu Regency"
        loading="lazy"
      />
      <div className="views-band__overlay" />
      <div className="views-band__content page-container reveal">
        <p className="eyebrow eyebrow--light">THE LANDSCAPE AROUND YOU</p>
        <h2 id="views-heading">
          Where the Mountains Meet <em>Tranquillity</em>
        </h2>
        <p>
          Surrounded by the natural beauty of Kullu, Ritu Regency offers a peaceful setting with
          scenic valley views and a relaxing atmosphere. Enjoy the charm of hillside living and
          experience the quieter side of Himachal Pradesh.
        </p>
        <div className="views-band__facts">
          <span>
            <Mountain aria-hidden="true" /> Mountain scenery
          </span>
          <span>
            <Flower2 aria-hidden="true" /> A peaceful hillside
          </span>
          <span>
            <MapPin aria-hidden="true" /> Selected balcony views
          </span>
        </div>
      </div>
      <span className="views-band__vertical-label" aria-hidden="true">
        SEOBAGH · KULLU
      </span>
    </section>
  );
}

function DiningSection() {
  return (
    <section id="dining" className="section section--dining">
      <div className="page-container dining-layout">
        <div className="dining-copy">
          <p className="eyebrow reveal">A PLACE AT THE TABLE</p>
          <h2 className="reveal">
            Good Food, <em>Warm Hospitality</em>
          </h2>
          <p className="dining-copy__lead reveal">
            Enjoy the comfort of freshly prepared meals during your stay at Ritu Regency. The
            on-site restaurant adds convenience to your mountain getaway, while guest feedback
            frequently appreciates the food and dining experience.
          </p>
          <div className="dining-points reveal">
            <span>
              <Utensils aria-hidden="true" /> On-site restaurant
            </span>
            <span>
              <Coffee aria-hidden="true" /> Freshly prepared food
            </span>
            <span>
              <Home aria-hidden="true" /> Convenient in-house dining
            </span>
            <span>
              <Check aria-hidden="true" /> Room service
            </span>
          </div>
          <Button asChild className="button-forest reveal">
            <a href={`tel:${phonePrimary.replaceAll(" ", "")}`}>
              Call to Enquire <Phone aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div
          className="dining-art reveal"
          aria-label="Illustrated place setting representing the hotel's dining room"
        >
          <div className="dining-art__frame">
            <span className="dining-art__corner dining-art__corner--top" />
            <div className="dining-art__plate">
              <Utensils aria-hidden="true" />
            </div>
            <p className="dining-art__script">
              Gather around
              <br />
              <em>the table</em>
            </p>
            <span className="dining-art__caption">FRESHLY PREPARED · SERVED WITH CARE</span>
            <span className="dining-art__corner dining-art__corner--bottom" />
          </div>
        </div>
      </div>
    </section>
  );
}

function AmenitiesSection() {
  return (
    <section id="amenities" className="section section--amenities">
      <div className="page-container">
        <div className="amenities-intro">
          <SectionHeading
            eyebrow="THOUGHTFUL COMFORTS"
            title="A Little More Ease in the Hills"
            description="The facilities listed for a comfortable stay at Ritu Regency."
          />
          <div className="amenities-side-note reveal">
            <span>RITU REGENCY</span>
            <p>Comfort for your time in Kullu.</p>
          </div>
        </div>
        <div className="amenity-grid">
          {amenityItems.map(({ title, icon: Icon }, index) => (
            <article className="amenity-item reveal" key={title}>
              <span className="amenity-item__index">0{index + 1}</span>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
            </article>
          ))}
        </div>
        <p className="pet-note reveal">
          Travelling with a pet? Please confirm pet-friendly options directly with the hotel.
        </p>
      </div>
    </section>
  );
}

function DestinationsSection() {
  return (
    <section id="destinations" className="section section--destinations">
      <div className="page-container">
        <SectionHeading
          eyebrow="EXPLORE KULLU & BEYOND"
          title="Discover the Beauty of Kullu & Beyond"
          description="Explore peaceful natural surroundings, spiritual destinations, and beautiful Himalayan landscapes from your stay at Ritu Regency."
          align="center"
        />
        <div className="destination-grid">
          {destinations.map((destination, index) => (
            <article className="destination-card reveal" key={destination.name}>
              <span className="destination-card__number">0{index + 1}</span>
              <span className="destination-card__icon">
                <Navigation aria-hidden="true" />
              </span>
              <p className="destination-card__distance">
                {destination.distance}
                <span>reported</span>
              </p>
              <h3>{destination.name}</h3>
              <p className="destination-card__description">{destination.description}</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Get directions to ${destination.name}`}
              >
                Explore nearby <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="destination-note reveal">
          All distances are approximate reported figures, not guaranteed road distances.
        </p>
      </div>
    </section>
  );
}

function WhyStaySection() {
  const reasons = [
    "A peaceful hillside setting",
    "Scenic mountain and valley surroundings",
    "Comfortable room options for a restful stay",
    "Freshly prepared food and an on-site restaurant",
    "Friendly, attentive hospitality",
    "Convenient access to Kullu and nearby destinations",
    "On-site restaurant and parking",
  ];

  return (
    <section className="why-stay">
      <div className="page-container why-stay__layout">
        <div className="why-stay__title reveal">
          <p className="eyebrow eyebrow--light">A STAY THAT FEELS CLOSE TO NATURE</p>
          <h2>
            A gentler pace, <em>a warmer welcome.</em>
          </h2>
          <p>Settle into a hillside stay with the essentials for a comfortable visit to Kullu.</p>
          <a className="why-stay__link" href="#booking">
            Plan your stay <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <ul className="why-stay__list reveal">
          {reasons.map((reason, index) => (
            <li key={reason}>
              <span>0{index + 1}</span>
              <Check aria-hidden="true" />
              {reason}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const themes = [
    "Peaceful surroundings",
    "Beautiful valley views",
    "Freshly prepared food",
    "Attentive hospitality",
    "Comfortable rooms",
  ];

  return (
    <section className="section section--reviews">
      <div className="page-container reviews-layout">
        <div className="reviews-score reveal">
          <p className="eyebrow">GUEST EXPERIENCES</p>
          <div className="reviews-score__number">
            4.6<span>/ 5</span>
          </div>
          <div className="reviews-score__stars" aria-label="4.6 out of 5 stars">
            <Star />
            <Star />
            <Star />
            <Star />
            <Star />
          </div>
          <p className="reviews-score__count">208 Google Reviews</p>
          <span className="reviews-score__rule" />
          <p className="reviews-score__note">Reported rating and review count.</p>
        </div>
        <div className="reviews-content">
          <p className="eyebrow reveal">WHAT GUESTS APPRECIATE</p>
          <h2 className="reveal">
            Small moments that <em>make a stay.</em>
          </h2>
          <p className="reviews-content__intro reveal">
            Guest feedback often highlights the calm setting, the surrounding views, and a warm
            welcome.
          </p>
          <div className="review-themes">
            {themes.map((theme, index) => (
              <div className="review-theme reveal" key={theme}>
                <span>0{index + 1}</span>
                {theme}
                <ArrowUpRight aria-hidden="true" />
              </div>
            ))}
          </div>
          <p className="reviews-note reveal">
            Some guests have reported occasional Wi-Fi connectivity issues in rooms, limited menu
            availability during off-peak periods, and a steep approach road.
          </p>
        </div>
      </div>
    </section>
  );
}

function GallerySection({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section id="gallery" className="section section--gallery">
      <div className="page-container">
        <div className="gallery-heading">
          <SectionHeading
            eyebrow="A CLOSER LOOK"
            title="Moments at Ritu Regency"
            description="A glimpse of the rooms, balconies, and surroundings that make this hillside stay your own."
          />
          <span className="gallery-heading__count">
            10 <span>PHOTOGRAPHS</span>
          </span>
        </div>
        <div className="gallery-grid">
          {galleryPhotos.map((photo, index) => (
            <button
              className={`gallery-tile gallery-tile--${index + 1} reveal`}
              type="button"
              key={`${photo.caption}-${index}`}
              onClick={() => onOpen(index)}
              aria-label={`Open photo ${index + 1}: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="gallery-tile__caption">
                {photo.caption}
                <ArrowUpRight aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FieldError({ children }: { children?: ReactNode }) {
  return children ? <span className="field-error">{children}</span> : null;
}

function BookingSection() {
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof EnquiryDetails, string>>>({});
  const [checkIn, setCheckIn] = useState("");
  const [preparedEnquiry, setPreparedEnquiry] = useState<string | null>(null);
  const today = localDateValue(new Date());

  const clearError = (field: keyof EnquiryDetails) => {
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setPreparedEnquiry(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const readText = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const result = createEnquirySchema().safeParse({
      fullName: readText("fullName"),
      mobileNumber: readText("mobileNumber"),
      emailAddress: readText("emailAddress"),
      checkIn: readText("checkIn"),
      checkOut: readText("checkOut"),
      adults: Number(readText("adults")),
      children: Number(readText("children")),
      preferredRoom: readText("preferredRoom"),
      additionalMessage: readText("additionalMessage"),
    });

    if (!result.success) {
      const nextErrors: Partial<Record<keyof EnquiryDetails, string>> = {};
      const fieldNames: (keyof EnquiryDetails)[] = [
        "fullName",
        "mobileNumber",
        "emailAddress",
        "checkIn",
        "checkOut",
        "adults",
        "children",
        "preferredRoom",
        "additionalMessage",
      ];
      result.error.issues.forEach((issue) => {
        const key = issue.path[0];
        const field = typeof key === "string" ? fieldNames.find((name) => name === key) : undefined;
        if (field && nextErrors[field] === undefined) nextErrors[field] = issue.message;
      });
      setFieldErrors(nextErrors);
      setPreparedEnquiry(null);
      return;
    }

    setFieldErrors({});
    const details = result.data;
    const lines = [
      "Hello, I would like to enquire about a stay at Ritu Regency.",
      `Guest name: ${details.fullName}`,
      `Mobile: ${details.mobileNumber}`,
      ...(details.emailAddress ? [`Email: ${details.emailAddress}`] : []),
      `Check-in: ${details.checkIn}`,
      `Check-out: ${details.checkOut}`,
      `Adults: ${details.adults}`,
      `Children: ${details.children}`,
      `Preferred room: ${details.preferredRoom}`,
      ...(details.additionalMessage ? [`Additional message: ${details.additionalMessage}`] : []),
    ];
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    setPreparedEnquiry(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const inputError = (field: keyof EnquiryDetails) => fieldErrors[field];

  return (
    <section id="booking" className="booking-section">
      <div className="booking-section__ornament" aria-hidden="true">
        <Mountain />
        <span />
      </div>
      <div className="page-container booking-layout">
        <div className="booking-copy reveal">
          <p className="eyebrow eyebrow--light">A LITTLE CLOSER TO THE HILLS</p>
          <h2>
            Plan Your Stay at <em>Ritu Regency</em>
          </h2>
          <p>
            Tell us about your travel plans. Our team can help you enquire about room availability,
            room preferences, and booking details.
          </p>
          <div className="booking-contact-list">
            <a href="tel:+916230430627">
              <span>
                <Phone aria-hidden="true" />
              </span>
              <span>
                <small>CALL THE HOTEL</small>
                {phonePrimary}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="tel:+916230430624">
              <span>
                <Phone aria-hidden="true" />
              </span>
              <span>
                <small>ALSO AVAILABLE</small>
                {phoneSecondary}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <p className="booking-copy__note">
            Availability and room rates are confirmed directly by the hotel. An enquiry does not
            reserve a room.
          </p>
        </div>
        <form className="booking-form reveal" onSubmit={handleSubmit} noValidate>
          <div className="booking-form__heading">
            <span>01 / 02</span>
            <h3>Tell us about your trip</h3>
            <p>Your enquiry will open in WhatsApp for you to send.</p>
          </div>
          <div className="form-grid">
            <label className="form-field form-field--wide">
              <span>
                Guest full name <b>*</b>
              </span>
              <input
                name="fullName"
                autoComplete="name"
                placeholder="Your name"
                required
                maxLength={100}
                aria-invalid={Boolean(inputError("fullName"))}
                aria-describedby={inputError("fullName") ? "fullName-error" : undefined}
                onChange={() => clearError("fullName")}
              />
              <FieldError>{inputError("fullName")}</FieldError>
            </label>
            <label className="form-field">
              <span>
                Mobile number <b>*</b>
              </span>
              <input
                name="mobileNumber"
                type="tel"
                autoComplete="tel"
                placeholder="+91 00000 00000"
                required
                maxLength={20}
                aria-invalid={Boolean(inputError("mobileNumber"))}
                aria-describedby={inputError("mobileNumber") ? "mobileNumber-error" : undefined}
                onChange={() => clearError("mobileNumber")}
              />
              <FieldError>{inputError("mobileNumber")}</FieldError>
            </label>
            <label className="form-field">
              <span>
                Email address <small>OPTIONAL</small>
              </span>
              <input
                name="emailAddress"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                maxLength={254}
                aria-invalid={Boolean(inputError("emailAddress"))}
                aria-describedby={inputError("emailAddress") ? "emailAddress-error" : undefined}
                onChange={() => clearError("emailAddress")}
              />
              <FieldError>{inputError("emailAddress")}</FieldError>
            </label>
            <label className="form-field">
              <span>
                Check-in date <b>*</b>
              </span>
              <input
                name="checkIn"
                type="date"
                min={today}
                required
                aria-invalid={Boolean(inputError("checkIn"))}
                aria-describedby={inputError("checkIn") ? "checkIn-error" : undefined}
                onChange={(event) => {
                  setCheckIn(event.currentTarget.value);
                  clearError("checkIn");
                }}
              />
              <FieldError>{inputError("checkIn")}</FieldError>
            </label>
            <label className="form-field">
              <span>
                Check-out date <b>*</b>
              </span>
              <input
                name="checkOut"
                type="date"
                min={nextDateValue(checkIn)}
                required
                aria-invalid={Boolean(inputError("checkOut"))}
                aria-describedby={inputError("checkOut") ? "checkOut-error" : undefined}
                onChange={() => clearError("checkOut")}
              />
              <FieldError>{inputError("checkOut")}</FieldError>
            </label>
            <label className="form-field">
              <span>
                Adults <b>*</b>
              </span>
              <input
                name="adults"
                type="number"
                min="1"
                step="1"
                defaultValue="2"
                required
                aria-invalid={Boolean(inputError("adults"))}
                aria-describedby={inputError("adults") ? "adults-error" : undefined}
                onChange={() => clearError("adults")}
              />
              <FieldError>{inputError("adults")}</FieldError>
            </label>
            <label className="form-field">
              <span>Children</span>
              <input
                name="children"
                type="number"
                min="0"
                step="1"
                defaultValue="0"
                aria-invalid={Boolean(inputError("children"))}
                aria-describedby={inputError("children") ? "children-error" : undefined}
                onChange={() => clearError("children")}
              />
              <FieldError>{inputError("children")}</FieldError>
            </label>
            <label className="form-field form-field--wide">
              <span>
                Preferred room <b>*</b>
              </span>
              <select
                name="preferredRoom"
                defaultValue="Any Available Room"
                aria-invalid={Boolean(inputError("preferredRoom"))}
                aria-describedby={inputError("preferredRoom") ? "preferredRoom-error" : undefined}
                onChange={() => clearError("preferredRoom")}
              >
                <option>Executive Grand Non-AC</option>
                <option>Deluxe Vista Balcony</option>
                <option>Super Deluxe Silent Balcony Hill View</option>
                <option>Any Available Room</option>
              </select>
              <FieldError>{inputError("preferredRoom")}</FieldError>
            </label>
            <label className="form-field form-field--wide">
              <span>
                Additional message <small>OPTIONAL</small>
              </span>
              <textarea
                name="additionalMessage"
                rows={3}
                maxLength={500}
                placeholder="Share anything that would help with your enquiry"
                aria-invalid={Boolean(inputError("additionalMessage"))}
                aria-describedby={
                  inputError("additionalMessage") ? "additionalMessage-error" : undefined
                }
                onChange={() => clearError("additionalMessage")}
              />
              <FieldError>{inputError("additionalMessage")}</FieldError>
            </label>
          </div>
          <Button type="submit" className="booking-form__submit">
            Prepare WhatsApp Enquiry <ArrowRight aria-hidden="true" />
          </Button>
          {preparedEnquiry ? (
            <div className="booking-success" role="status" aria-live="polite">
              <Check aria-hidden="true" />
              <p>
                Your enquiry is ready. Continue in WhatsApp to send it; your room is not reserved
                until the hotel confirms availability.
              </p>
              <a href={preparedEnquiry} target="_blank" rel="noreferrer">
                Open WhatsApp enquiry <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          ) : (
            <p className="booking-form__privacy">
              Your details are used to prepare this enquiry in WhatsApp and are not submitted as a
              reservation.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function TimingsSection() {
  return (
    <section className="section section--timings">
      <div className="page-container">
        <SectionHeading
          eyebrow="BEFORE YOU ARRIVE"
          title="Plan Your Arrival"
          description="A little information for an easy arrival in Seobagh."
          align="center"
        />
        <div className="timing-grid">
          <article className="timing-card reveal">
            <span className="timing-card__icon">
              <CalendarDays aria-hidden="true" />
            </span>
            <p>CHECK-IN</p>
            <h3>
              2:00 <span>PM</span>
            </h3>
            <span className="timing-card__line" />
            <p className="timing-card__caption">Welcome to the hills</p>
          </article>
          <article className="timing-card reveal">
            <span className="timing-card__icon">
              <Clock3 aria-hidden="true" />
            </span>
            <p>CHECK-OUT</p>
            <h3>
              12:00 <span>PM</span>
            </h3>
            <span className="timing-card__line" />
            <p className="timing-card__caption">Take the morning slowly</p>
          </article>
        </div>
        <p className="timing-note reveal">
          Some booking platforms report check-out at 11:00 AM. Please confirm the applicable
          check-in and check-out timings directly with the hotel before arrival.
        </p>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="contact" className="section section--location">
      <div className="page-container location-heading">
        <SectionHeading
          eyebrow="FIND YOUR WAY TO SEOBAGH"
          title="Find Us in the Beautiful Surroundings of Seobagh"
          description="Located on Nagar Road in Seobagh, Ritu Regency offers convenient access to Kullu and nearby Himalayan attractions while providing a peaceful hillside setting."
        />
      </div>
      <div className="page-container location-layout">
        <div className="location-details reveal">
          <div className="location-details__address">
            <MapPin aria-hidden="true" />
            <div>
              <p>RITU REGENCY</p>
              <address>
                Nagar Road, Seobagh,
                <br />
                Kullu, Himachal Pradesh 175138, India.
              </address>
            </div>
          </div>
          <div className="location-details__phones">
            <a href="tel:+916230430627">
              <Phone aria-hidden="true" />
              <span>{phonePrimary}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <a href="tel:+916230430624">
              <Phone aria-hidden="true" />
              <span>{phoneSecondary}</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div className="location-distances">
            <div>
              <span>Kullu Town Centre</span>
              <strong>Approx. 6.8 km</strong>
            </div>
            <div>
              <span>Kullu–Manali Airport, Bhuntar</span>
              <strong>Approx. 13–16 km</strong>
            </div>
          </div>
          <p className="location-details__note">
            Distances are approximate reported figures. The final approach may include a steep road;
            guests may find private vehicles or local cabs convenient.
          </p>
          <div className="location-actions">
            <Button asChild className="button-forest">
              <a href={directionsUrl} target="_blank" rel="noreferrer">
                Get Directions <Navigation aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="tel:+916230430627">
                Call Hotel <Phone aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                WhatsApp <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>
        <div className="map-frame reveal">
          <iframe
            title="Map showing Ritu Regency in Seobagh, Kullu"
            src={mapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="map-frame__label">
            <MapPin aria-hidden="true" />
            <span>SEOBAGH, KULLU</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="section section--faq">
      <div className="page-container faq-layout">
        <div className="faq-intro">
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title="A Few Helpful Answers"
            description="A little more information before you make your way to the mountains."
          />
          <a className="faq-contact" href="tel:+916230430627">
            <span>
              <Phone aria-hidden="true" />
            </span>
            <span>
              <small>STILL HAVE A QUESTION?</small>Call the hotel
            </span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="faq-list">
          {frequentlyAskedQuestions.map((item, index) => (
            <details className="faq-item reveal" key={item.question}>
              <summary>
                <span className="faq-item__number">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.question}</span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <div className="faq-item__answer">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function HotelFooter() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Rooms", href: "#rooms" },
    { label: "Dining", href: "#dining" },
    { label: "Amenities", href: "#amenities" },
    { label: "Destinations", href: "#destinations" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="hotel-footer">
      <div className="page-container">
        <div className="hotel-footer__top">
          <div className="hotel-footer__brand">
            <HotelLogo footer />
            <p>
              Experience peaceful hillside hospitality, comfortable accommodation, and beautiful
              mountain surroundings in Seobagh, Kullu, Himachal Pradesh.
            </p>
          </div>
          <div className="hotel-footer__links">
            <h2>EXPLORE</h2>
            <nav aria-label="Footer navigation">
              {quickLinks.map((link) => (
                <a href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <div className="hotel-footer__contact">
            <h2>FIND US</h2>
            <address>
              Nagar Road, Seobagh,
              <br />
              Kullu, Himachal Pradesh 175138,
              <br />
              India.
            </address>
            <a href="tel:+916230430627">{phonePrimary}</a>
            <a href="tel:+916230430624">{phoneSecondary}</a>
            <div className="hotel-footer__actions">
              <Button asChild variant="outline">
                <a href="tel:+916230430627">
                  <Phone aria-hidden="true" /> Call Now
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                  WhatsApp <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={directionsUrl} target="_blank" rel="noreferrer">
                  Directions <MapPin aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="hotel-footer__bottom">
          <span>© 2026 Ritu Regency. All Rights Reserved.</span>
          <a href="#home">
            Back to top <ArrowUpRight aria-hidden="true" />
          </a>
          <span>HIMACHAL PRADESH · INDIA</span>
        </div>
      </div>
    </footer>
  );
}

function FloatingContactButtons() {
  return (
    <div className="floating-contact" aria-label="Quick contact">
      <Button asChild size="icon" className="floating-contact__call">
        <a href="tel:+916230430627" aria-label="Call Ritu Regency">
          <Phone aria-hidden="true" />
        </a>
      </Button>
      <Button asChild size="icon" className="floating-contact__whatsapp">
        <a
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Contact Ritu Regency on WhatsApp"
        >
          <span aria-hidden="true">W</span>
        </a>
      </Button>
    </div>
  );
}

function PhotoLightbox({
  activeIndex,
  onChange,
  onClose,
}: {
  activeIndex: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    document.body.classList.add("lightbox-open");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft")
        onChange((activeIndex - 1 + galleryPhotos.length) % galleryPhotos.length);
      if (event.key === "ArrowRight") onChange((activeIndex + 1) % galleryPhotos.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, onChange, onClose]);

  if (activeIndex === null) return null;
  const photo = galleryPhotos[activeIndex];
  if (!photo) return null;

  const previous = () => onChange((activeIndex - 1 + galleryPhotos.length) % galleryPhotos.length);
  const next = () => onChange((activeIndex + 1) % galleryPhotos.length);

  return (
    <div
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Ritu Regency photo gallery"
    >
      <button
        className="photo-lightbox__backdrop"
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
      />
      <div className="photo-lightbox__content">
        <div className="photo-lightbox__top">
          <span>
            RITU REGENCY <i />
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(galleryPhotos.length).padStart(2, "0")}
          </span>
          <Button variant="outline" size="icon" onClick={onClose} aria-label="Close gallery">
            <X aria-hidden="true" />
          </Button>
        </div>
        <div className="photo-lightbox__image-wrap">
          <Button
            variant="outline"
            size="icon"
            className="photo-lightbox__arrow"
            onClick={previous}
            aria-label="Previous photo"
          >
            <ArrowLeft aria-hidden="true" />
          </Button>
          <img src={photo.src} alt={photo.alt} />
          <Button
            variant="outline"
            size="icon"
            className="photo-lightbox__arrow"
            onClick={next}
            aria-label="Next photo"
          >
            <ArrowRight aria-hidden="true" />
          </Button>
        </div>
        <div className="photo-lightbox__caption">
          <span>{photo.caption}</span>
          <span>Use arrow keys to browse</span>
        </div>
      </div>
    </div>
  );
}

export default function RituRegencyPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    document.body.classList.add("motion-ready");
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return () => document.body.classList.remove("motion-ready");
    }
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    revealElements.forEach((element) => revealObserver.observe(element));
    return () => {
      revealObserver.disconnect();
      document.body.classList.remove("motion-ready");
    };
  }, []);

  useEffect(() => {
    const sectionElements = navigationLinks
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );
    sectionElements.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="hotel-site">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <HotelNavigation activeSection={activeSection} />
      <HeroSection />
      <div id="main-content">
        <AboutSection />
        <RoomsSection />
        <ViewsSection />
        <DiningSection />
        <AmenitiesSection />
        <DestinationsSection />
        <WhyStaySection />
        <ReviewsSection />
        <GallerySection onOpen={setLightboxIndex} />
        <BookingSection />
        <TimingsSection />
        <LocationSection />
        <FaqSection />
      </div>
      <HotelFooter />
      <FloatingContactButtons />
      <PhotoLightbox
        activeIndex={lightboxIndex}
        onChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </main>
  );
}
