import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title?: string;
  description?: string;
  schema?: Record<string, any>;
}

const SEO: React.FC<SEOProps> = ({
  title = "Digital Marketing Agency for Real Estate and F&B in Mumbai | KPM Digital Solutions",
  description = "We helpReal Estate and F&B grow using ads, reels & lead generation. Get 80–100 quality leads. Contact KPM Digital Solutions.",
  schema
}) => {
  const location = useLocation();
  const canonicalUrl = `https://kpmdigitalsolutions.in${location.pathname}`;

  const defaultSchema = [
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "KPM Digital Solutions",
      "image": "https://kpmdigitalsolutions.in/logokpm.png",
      "url": "https://kpmdigitalsolutions.in",
      "telephone": "+919326505645",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Office No 309, Solitaire Business Park, Near Jivan Vikas High School",
        "addressLocality": "Palghar",
        "addressRegion": "MH",
        "postalCode": "401404",
        "addressCountry": "IN"
      },
      "description": "The leading Performance Marketing Agency in Mumbai, specializing in generating 80-100 highly qualified leads per month for Real Estate developers and increasing footfall for F&B businesses."
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "KPM Digital Solutions",
      "url": "https://kpmdigitalsolutions.in",
      "logo": "https://kpmdigitalsolutions.in/logokpm.png",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+919326505645",
        "contactType": "customer service"
      }
    }
  ];

  const finalSchema = schema || defaultSchema;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* JSON-LD Schema */}
      <script type="application/ld+json">
        {JSON.stringify(finalSchema)}
      </script>

      {/* Open Graph Tags for Social Sharing */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />

      {/* Twitter Card Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default SEO;
