import { useEffect } from 'react';
import { SITE_URL } from '../../data/site';

const SUFFIX = 'Hotel in Cameroon | ROVIE ESTATES';
const DEFAULT_DESCRIPTION =
  'ROVIE ESTATES is a hotel in Buea, Cameroon, offering bedroom and studio-type apartments for those wanting a short or long-term stay. Contact us today.';

function upsert(selector, create, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Per-page title, description, canonical and social tags.
 * Title format matches the existing site: "About Us | Hotel in Cameroon | ROVIE ESTATES".
 */
export function Seo({ title, description = DEFAULT_DESCRIPTION, path = '/', image = '/og-image.jpg', noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SUFFIX}` : SUFFIX;
    const url = `${SITE_URL}${path}`;
    const img = image.startsWith('http') ? image : `${SITE_URL}${image}`;
    document.title = fullTitle;
    upsert('meta[name="description"]', 'meta', { name: 'description', content: description });
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
    upsert('meta[property="og:title"]', 'meta', { property: 'og:title', content: fullTitle });
    upsert('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
    upsert('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
    upsert('meta[property="og:image"]', 'meta', { property: 'og:image', content: img });
    upsert('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: fullTitle });
    upsert('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: description });
    upsert('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex, follow' : 'index, follow' });
  }, [title, description, path, image, noindex]);
  return null;
}
