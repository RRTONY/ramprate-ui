/** Strips spaces, brackets and dashes so a phone string is safe for tel: links. */
export function toTelHref(phone: string): string {
  return phone.replace(/[\s()\-\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "");
}
