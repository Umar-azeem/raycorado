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

/** Returns a message for the visitor, or null when everything is valid. */
export function validateContact(data: ContactFields): string | null {
  const fields = [
    data.firstName,
    data.lastName,
    data.email,
    data.phone,
    data.intent,
    data.message,
  ];
  if (fields.some((v) => !v.trim())) {
    return "Please complete all required fields.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    return "Please enter a valid email address.";
  }
  // 10 digits (US) up to 15 (longest international number)
  const digits = data.phone.replace(/\D/g, "").length;
  if (/[^\d\s()+.\-x]/i.test(data.phone.trim()) || digits < 10 || digits > 15) {
    return "Please enter a valid phone number, including area code.";
  }
  return null;
}
