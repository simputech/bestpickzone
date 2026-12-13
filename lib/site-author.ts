// BestPickZone's editor writes under a pen name. Keep the real name and contact details off the site.
export const SITE_AUTHOR_NAME = 'Casey Rowan'
export const SITE_AUTHOR_URL = 'https://bestpickzone.com/about'
export const siteAuthorSchema = {
  '@type': 'Person',
  name: SITE_AUTHOR_NAME,
  url: SITE_AUTHOR_URL,
  description: 'Pen name of the BestPickZone editor, who researches and writes the site’s buying guides.',
} as const
