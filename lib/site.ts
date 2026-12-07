// The one host search engines should index. www.visitorbadge.io 301s here.
export const SITE_URL = 'https://visitorbadge.io';
export const SITE_NAME = 'Visitor Badge';

// NEXT_PUBLIC_SITE_URL may end with a slash (production does), which produced
// links like https://visitorbadge.io//status. Trim it once here.
export const PUBLIC_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || SITE_URL).replace(/\/+$/, '');
