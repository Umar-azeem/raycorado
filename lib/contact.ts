// Contact form rules, shared by the form and app/api/contact so the browser
// and the server always agree.
export type ContactFields = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  intent: string;
  message: string;
};

// Spanish versions: contact.errors in lib/i18n/es.ts
export const CONTACT_ERRORS = {
  required: "Please complete all required fields.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number, including area code.",
};

/** Returns a message for the visitor, or null when everything is valid. */
export function validateContact(
  data: ContactFields,
  errors: typeof CONTACT_ERRORS = CONTACT_ERRORS,
): string | null {
  const fields = [
    data.firstName,
    data.lastName,
    data.email,
    data.phone,
    data.intent,
    data.message,
  ];
  if (fields.some((v) => !v.trim())) {
    return errors.required;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    return errors.email;
  }
  // 10 digits (US) up to 15 (longest international number)
  const digits = data.phone.replace(/\D/g, "").length;
  if (/[^\d\s()+.\-x]/i.test(data.phone.trim()) || digits < 10 || digits > 15) {
    return errors.phone;
  }
  return null;
}
