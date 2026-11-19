export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const indianGroup = (value) => {
  const n = Math.round(Math.abs(Number(value) || 0));
  const s = String(n);
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${last3}`;
};

export const formatINR = (value) => `₹${indianGroup(value)}`;

export const compactINR = (value) => {
  const n = Number(value) || 0;
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(n % 10000000 === 0 ? 0 : 1)} Cr`;
  if (n >= 100000) return `₹${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)} L`;
  if (n >= 1000) return `₹${(n / 1000).toFixed(0)}K`;
  return `₹${n}`;
};

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export const slugify = (text) =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());

export const isPhone = (value) => /^[+\d][\d\s-]{7,16}$/.test(String(value).trim());

export const readingTime = (blocks) => {
  const words = blocks.map((b) => `${b.h} ${b.p}`).join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
};
