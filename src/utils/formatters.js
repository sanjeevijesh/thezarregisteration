const PLACEHOLDER_LABELS = {
  DATE_TO_BE_ANNOUNCED: 'Date to be announced',
  TIME_TO_BE_ANNOUNCED: 'Time to be announced',
  VENUE_TO_BE_ANNOUNCED: 'Venue to be announced',
  ORGANIZER_NAME: 'Organizer details coming soon',
  CONTACT_EMAIL: 'Email to be announced',
  CONTACT_NUMBER: 'Phone number to be announced',
};

/**
 * Formats placeholder tokens from eventConfig into refined display copy,
 * while passing through real configured values untouched.
 */
export function formatConfigValue(value) {
  if (!value) return '';
  return PLACEHOLDER_LABELS[value] ?? value;
}

/**
 * Returns true when an email string looks like a real email address.
 */
export function isRealEmail(value) {
  return typeof value === 'string' && value.includes('@');
}

/**
 * Returns true when a phone string contains digits (not a placeholder token).
 */
export function isRealPhone(value) {
  return typeof value === 'string' && /\d{5,}/.test(value);
}

/**
 * Returns true when a social URL has been configured.
 */
export function isConfiguredUrl(value) {
  return typeof value === 'string' && value.trim().length > 0 && value !== 'PASTE_REGISTRATION_URL_HERE';
}
