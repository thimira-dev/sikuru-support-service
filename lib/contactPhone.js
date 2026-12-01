// Centralised public contact-phone values so the number is easy to update
// via environment variables without touching components.
//
// NEXT_PUBLIC_CONTACT_PHONE_DISPLAY — human-readable text shown on the site,
// e.g. "0497969641".
// NEXT_PUBLIC_CONTACT_PHONE_LINK — digits only (country code included),
// e.g. 61497969641. Provide it when overriding the display number to
// make the custom number clickable.

const DEFAULT_PHONE_DISPLAY = '0497969641';
const DEFAULT_PHONE_HREF = 'tel:+61497969641';

export function contactPhoneDisplay() {
  const display = (process.env.NEXT_PUBLIC_CONTACT_PHONE_DISPLAY || '').trim();
  if (display.replace(/\s/g, '') === DEFAULT_PHONE_DISPLAY) return DEFAULT_PHONE_DISPLAY;
  return display || DEFAULT_PHONE_DISPLAY;
}

export function contactPhoneHref() {
  const digits = (process.env.NEXT_PUBLIC_CONTACT_PHONE_LINK || '').replace(/\D/g, '');
  if (!digits) return contactPhoneDisplay() === DEFAULT_PHONE_DISPLAY ? DEFAULT_PHONE_HREF : null;
  return `tel:+${digits}`;
}
