import { useEffect } from 'react';
import { SITE } from '../config/site';

function setMeta(attr, key, content) {
  if (!content) return;

  let element = document.head.querySelector(
    `meta[${attr}="${key}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

function setCanonical(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', url);
}

function getCanonicalUrl(path) {
  const url = new URL(
    path || window.location.pathname,
    SITE.url
  );

  // Remove query parameters and hash fragments.
  url.search = '';
  url.hash = '';

  // Keep the homepage slash, remove trailing slashes elsewhere.
  if (url.pathname !== '/') {
    url.pathname = url.pathname.replace(/\/+$/, '');
  }

  return url.href;
}

export function useSeo({
  title,
  description,
  path,
  image,
  type = 'website',
  noindex = false,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE.name}`
      : `${SITE.name} | ${SITE.tagline.replace(/\.$/, '')}`;

    const desc = description || SITE.description;

    const canonicalUrl = getCanonicalUrl(path);

    const imageUrl = new URL(
      image || SITE.ogImage,
      SITE.url
    ).href;

    // Document title
    document.title = fullTitle;

    // Basic SEO
    setMeta('name', 'description', desc);

    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    // Canonical URL
    setCanonical(canonicalUrl);

    // Open Graph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE.name);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');
    setMeta('property', 'og:image:alt', `${SITE.name} preview`);

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', imageUrl);
    setMeta('name', 'twitter:url', canonicalUrl);
  }, [title, description, path, image, type, noindex]);
}