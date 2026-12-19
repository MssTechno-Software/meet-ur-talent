import { company } from './site';

export const mailtoLink = ({ subject, body }) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
const gmailLink = ({ subject, body }) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(company.email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/**
 * Many computers have no email app set up, and a mailto link then does nothing at all.
 * So computers get Gmail in a new tab; phones, and browsers that block the tab, get the email app.
 */
function openEmail(message) {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tab = window.open(gmailLink(message), '_blank');
    if (tab) {
      tab.opener = null;
      return;
    }
  }
  window.location.href = mailtoLink(message);
}

/**
 * Sends form data to a configured endpoint. With no endpoint, opens the visitor's
 * email with everything filled in, so a message is never silently dropped.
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
  openEmail({ subject, body }); // must run before any await, or the browser blocks the new tab
  return 'email';
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
