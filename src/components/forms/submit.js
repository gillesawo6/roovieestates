import { business } from '../../data/site';

/**
 * Form delivery.
 *
 * The previous WordPress site posted to PHP handlers on its own server. This
 * static React build has no server, so submissions go to an HTTPS endpoint
 * configured at build time (e.g. Formspree, Basin, Getform, or your own API):
 *
 *   VITE_CONTACT_FORM_ENDPOINT=https://…
 *   VITE_CAREERS_FORM_ENDPOINT=https://…
 *
 * The endpoint receives multipart/form-data with the same field names the old
 * forms used (First_Name, Last_Name, Email_Address, Phone_Number, …).
 *
 * Without an endpoint, the visitor's email app opens with the message
 * pre-filled to the business address. The UI never claims a message was sent
 * unless the endpoint confirmed it.
 */
const ENDPOINTS = {
  contact: import.meta.env.VITE_CONTACT_FORM_ENDPOINT,
  careers: import.meta.env.VITE_CAREERS_FORM_ENDPOINT,
};

export async function submitForm(kind, formData, { subject, summaryLines }) {
  const endpoint = ENDPOINTS[kind];
  if (endpoint) {
    formData.append('_subject', subject);
    const res = await fetch(endpoint, { method: 'POST', body: formData, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`The server responded with ${res.status}.`);
    return { mode: 'sent' };
  }
  const body = summaryLines.join('\n');
  const href = `mailto:${business.email.display}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = href;
  return { mode: 'email' };
}
