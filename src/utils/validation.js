export const SERVICE_OPTIONS = [
  'AI Solutions',
  'Business and Financial Software',
  'Web Development',
  'Digital Transformation',
  'Other',
];

export const BUDGET_OPTIONS = [
  'Not sure yet',
  'Below NPR 2 Lakh',
  'NPR 2 – 5 Lakh',
  'NPR 5 – 15 Lakh',
  'Above NPR 15 Lakh',
  'International project (to be discussed)',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[0-9+()\-.\s]{6,40}$/;

/** Mirrors the backend Pydantic rules so users get instant feedback. */
export function validateContact(values) {
  const errors = {};
  const v = (k) => (values[k] ?? '').toString().trim();

  if (v('full_name').length < 2) errors.full_name = 'Please enter your full name.';
  else if (v('full_name').length > 120) errors.full_name = 'Name is too long.';

  if (!v('email')) errors.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v('email'))) errors.email = 'Please enter a valid email address.';

  if (v('phone') && !PHONE_RE.test(v('phone'))) errors.phone = 'Please enter a valid phone number.';
  if (v('company_name').length > 160) errors.company_name = 'Company name is too long.';

  if (!SERVICE_OPTIONS.includes(v('service'))) errors.service = 'Please choose a service.';

  if (v('subject') && v('subject').length < 3) errors.subject = 'Subject must be at least 3 characters.';
  else if (v('subject').length > 200) errors.subject = 'Subject is too long (200 characters max).';

  if (v('message').length < 10) errors.message = 'Please tell us a little more (at least 10 characters).';
  else if (v('message').length > 5000) errors.message = 'Message is too long (5000 characters max).';

  if (!values.consent) errors.consent = 'Please agree to the privacy policy so we can respond.';
  return errors;
}

export function validatePost(values) {
  const errors = {};
  if ((values.title || '').trim().length < 3) errors.title = 'Title must be at least 3 characters.';
  if (values.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug)) {
    errors.slug = 'Use lowercase letters, numbers and single hyphens only.';
  }
  if ((values.seo_title || '').length > 70) errors.seo_title = 'Keep SEO titles under 70 characters.';
  if ((values.seo_description || '').length > 170) errors.seo_description = 'Keep SEO descriptions under 170 characters.';
  if ((values.excerpt || '').length > 400) errors.excerpt = 'Excerpt must be under 400 characters.';
  if (values.status === 'published' && (values.content || '').trim().length < 20) {
    errors.content = 'Add some content before publishing.';
  }
  return errors;
}

export function slugify(text) {
  return (text || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 200);
}
