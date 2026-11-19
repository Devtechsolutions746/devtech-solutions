import { useEffect } from 'react';
import { site } from '../data/site';

const setMeta = (attr, key, content) => {
  if (!content) return;
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

export default function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
    document.title = full;
    setMeta('name', 'description', description || site.description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description || site.description);
  }, [title, description]);

  return null;
}
