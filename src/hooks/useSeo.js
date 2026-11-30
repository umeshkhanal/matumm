import { useEffect } from 'react';
import { SITE } from '../config/site';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);

  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }

  el.setAttribute('content', content);
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }

  link.href = href;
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

    const url = new URL(
      path ?? window.location.pathname,
      SITE.url
    ).href;

    const img = new URL(
      image || SITE.ogImage,
      SITE.url
    ).href;

    document.title = fullTitle;

    // Basic SEO
    setMeta('name', 'description', desc);
    setMeta(
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow'
    );

    // Canonical
    setCanonical(url);

    // Open Graph
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:site_name', SITE.name);
    setMeta('property', 'og:image', img);
    setMeta('property', 'og:image:width', '1200');
    setMeta('property', 'og:image:height', '630');

    // Twitter
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', img);
    setMeta('name', 'twitter:url', url);
  }, [title, description, path, image, type, noindex]);
}