// ─────────────────────────────────────────────────────────────
// EDIT HERE: personal details used across the whole portfolio.
// Leave a value as '' until you have confirmed it.
// ─────────────────────────────────────────────────────────────
export const profile = {
  name: 'Is hak Haji Juma',
  firstName: 'Is hak',
  title: 'Full Stack Web Developer',
  headline: 'BITAM Student | Full Stack Web Developer',
  tagline:
    'I build modern digital experiences and practical technology solutions that help businesses grow.',
  location: 'Zanzibar, Tanzania',
  siteUrl: '', // e.g. https://your-portfolio.vercel.app (used for SEO tags)

  email: 'isaachajj6@gmail.com',
  whatsapp: '255740289722', // international format, digits only

  github: 'https://github.com/Isaachajj',
  linkedin: '', // only add a REAL profile URL, otherwise leave empty
}

export const whatsappLink = (text = '') =>
  profile.whatsapp
    ? `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`
    : ''

export const emailLink = (subject = '', body = '') =>
  profile.email
    ? `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    : ''
