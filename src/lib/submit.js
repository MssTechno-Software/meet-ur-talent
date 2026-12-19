import { company } from './site';

/**
 * Sends form data to a configured endpoint. With no endpoint, opens the visitor's
 * email app with everything filled in, so a message is never silently dropped.
 * Returns 'sent' or 'email'. Throws if a configured endpoint fails.
 */
export async function submitForm(endpoint, data, { subject, body }) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(`Form endpoint returned ${res.status}`);
    return 'sent';
  }
  window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'email';
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
