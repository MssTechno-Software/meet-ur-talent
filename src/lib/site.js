// Verified business details, taken from meeturtalent.com.
export const company = {
  name: 'Meet Ur Talent',
  email: 'info@meeturtalent.com',
  phone: '(416) 399-2622',
  phoneHref: 'tel:+14163992622',
  address: '7300 Warden Ave, Markham, L3R\u00a09Y6',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=7300+Warden+Ave+Markham+L3R+9Y6',
};

// The live site links its Facebook, X and Instagram icons to "#".
// Add real profile URLs here ({ label, href }) and the footer will show them.
export const socials = [];

export const links = {
  demo: '/contact-us/?topic=demo',
  start: '/contact-us/?topic=start',
  signIn: import.meta.env.VITE_SIGN_IN_URL || '/contact-us/?topic=sign-in',
};

export const services = [
  { path: '/ai-resume-screening/', name: 'AI Resume Screening', short: 'Read every resume against the role' },
  { path: '/ai-candidate-scoring/', name: 'AI Candidate Scoring', short: 'Rank people on four hiring criteria' },
  { path: '/ai-voice-interviews/', name: 'AI Voice Interviews', short: 'Run first rounds at any hour' },
  { path: '/candidate-evaluation-reports/', name: 'Candidate Evaluation Reports', short: 'See the reasoning behind each score' },
  { path: '/bulk-candidate-processing/', name: 'Bulk Candidate Processing', short: 'Screen a whole batch in one go' },
  { path: '/searchable-interview-insights/', name: 'Searchable Interview Insights', short: 'Find any answer in any interview' },
];
