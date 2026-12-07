import { createFileRoute } from "@tanstack/react-router";
import RituRegencyPage from "@/components/hotel/RituRegencyPage";

const hotelStructuredData = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Ritu Regency",
  description:
    "A hillside mountain hotel in Seobagh, Kullu, with comfortable accommodation, an on-site restaurant, and peaceful valley surroundings.",
  telephone: ["+91 62304 30627", "+91 62304 30624"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nagar Road, Seobagh",
    addressLocality: "Kullu",
    addressRegion: "Himachal Pradesh",
    postalCode: "175138",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 31.992910323535934,
    longitude: 77.13072881088391,
  },
  starRating: {
    "@type": "Rating",
    ratingValue: 2,
  },
};

export const Route = createFileRoute("/")({
  component: RituRegencyPage,
  head: () => ({
    meta: [
      { title: "Ritu Regency Kullu | Mountain View Hotel in Seobagh, Himachal Pradesh" },
      {
        name: "description",
        content:
          "Experience peaceful mountain hospitality at Ritu Regency, Seobagh, Kullu. Explore comfortable rooms, valley views, an on-site restaurant, and convenient access to nearby Himalayan attractions.",
      },
      {
        property: "og:title",
        content: "Ritu Regency Kullu | Mountain View Hotel in Seobagh, Himachal Pradesh",
      },
      {
        property: "og:description",
        content:
          "Experience peaceful mountain hospitality at Ritu Regency, Seobagh, Kullu. Explore comfortable rooms, valley views, an on-site restaurant, and convenient access to nearby Himalayan attractions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(hotelStructuredData),
      },
    ],
  }),
});
