import { useEffect } from 'react';
import { SITE_INFO } from '../../data/homestayData';

export const SITE_URL = 'https://www.bhitarkanikamangroveshomestay.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function buildLodgingSchema() {
  return {
    '@type': 'LodgingBusiness',
    '@id': `${SITE_URL}/#lodging`,
    name: SITE_INFO.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: DEFAULT_OG_IMAGE,
    description:
      'Forest-side eco-tourism homestay near Dangamal Safari Jetty and Bhitarkanika National Park in Kendrapara, Odisha, offering VIP Suite, AC Rooms, Non-AC Rooms, and authentic Odia dining.',
    telephone: SITE_INFO.phones,
    email: SITE_INFO.email,
    checkinTime: '10:30',
    checkoutTime: '09:00',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bankual, Dangamal, Rajnagar',
      addressLocality: 'Kendrapara',
      addressRegion: 'Odisha',
      postalCode: '754248',
      addressCountry: 'IN',
    },
    amenityFeature: [
      { '@type': 'LocationFeatureSpecification', name: 'SWAD A/C Family Restaurant', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Boat Safari & Park Guide Desk', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free On-Site Car Parking', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi in Common Areas', value: true },
      { '@type': 'LocationFeatureSpecification', name: 'Garden Lawn & Boating Pond', value: true },
    ],
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = 'Bhitarkanika Mangroves Home Stay near Bhitarkanika National Park, Odisha',
  robots = 'index, follow',
  breadcrumbs,
  extraSchemas = [],
  articleMeta,
}) {
  useEffect(() => {
    const normalizedPath =
      canonicalPath === '/'
        ? '/'
        : canonicalPath.startsWith('/')
          ? canonicalPath.replace(/\/+$/, '')
          : `/${canonicalPath.replace(/\/+$/, '')}`;
    const canonicalUrl = `${SITE_URL}${normalizedPath}`;
    const resolvedImage = ogImage && ogImage.startsWith('http') ? ogImage : DEFAULT_OG_IMAGE;

    document.title = title;

    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', SITE_INFO.name);
    upsertMeta('property', 'og:locale', 'en_IN');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'og:image:alt', ogImageAlt);

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    if (articleMeta?.publishedTime) {
      upsertMeta('property', 'article:published_time', articleMeta.publishedTime);
    }

    const graph = [
      buildLodgingSchema(),
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_INFO.name,
        publisher: { '@id': `${SITE_URL}/#lodging` },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#lodging` },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push(buildBreadcrumbSchema(breadcrumbs));
    }

    if (extraSchemas && extraSchemas.length > 0) {
      graph.push(...extraSchemas);
    }

    const jsonLdPayload = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });

    let scriptEl = document.head.querySelector('script[data-seo-jsonld="true"]');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute('data-seo-jsonld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = jsonLdPayload;
  }, [
    title,
    description,
    canonicalPath,
    ogType,
    ogImage,
    ogImageAlt,
    robots,
    breadcrumbs,
    extraSchemas,
    articleMeta,
  ]);

  return null;
}
