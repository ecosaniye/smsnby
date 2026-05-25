import { useEffect } from "react";

export default function StructuredData() {
  useEffect(() => {
    const existingScript = document.querySelector('script[data-schema="local-business"]');
    if (existingScript) return;

    const schema = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": "https://samsunboya.com",
      "name": "Samsun Boya",
      "alternateName": "Samsun Boya Mağazası",
      "description": "Samsun'un güvenilir boya mağazası. İç cephe, dış cephe, dekoratif boyalar ve profesyonel boya ustası hizmetleri. Polisan yetkili bayii.",
      "url": "https://samsunboya.com",
      "telephone": "+903620000000",
      "email": "info@samsunboya.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Atakum Mah. Atatürk Blv. No:123",
        "addressLocality": "Samsun",
        "addressRegion": "Samsun",
        "postalCode": "55200",
        "addressCountry": "TR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "41.2867",
        "longitude": "36.33"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "priceRange": "₺₺",
      "image": "https://samsunboya.com/og-image.jpg",
      "sameAs": [
        "https://www.instagram.com/samsunboya",
        "https://www.facebook.com/samsunboya"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Boya Ürünleri ve Hizmetleri",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "İç Cephe Boyaları",
            "description": "Samsun iç cephe boya çözümleri - silinebilir, antibakteriyel, dekoratif"
          },
          {
            "@type": "OfferCatalog",
            "name": "Dış Cephe Boyaları",
            "description": "Samsun dış cephe boya ürünleri - su bazlı, elastik, ısı yalıtımlı"
          },
          {
            "@type": "OfferCatalog",
            "name": "Dekoratif Boyalar",
            "description": "Samsun dekoratif boya çözümleri - efekt, dokulu, metalik"
          },
          {
            "@type": "OfferCatalog",
            "name": "Boya Ustası Hizmetleri",
            "description": "Samsun profesyonel boya badana hizmeti - iç cephe, dış cephe, villa boyama"
          }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.8",
        "reviewCount": "324",
        "bestRating": "5"
      }
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-schema", "local-business");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return null;
}