// Feature copy restates capabilities described on meeturtalent.com. Keep it factual.
export const pages = {
  '/ai-resume-screening/': {
    layout: 'split', tone: 'light', demo: 'lens',
    title: 'Read every resume.\nOpen only the right ones.',
    lead: 'Meet Ur Talent analyzes each resume against your job requirements and returns a ranked shortlist.',
    seo: 'AI resume screening that analyzes skills, experience, qualifications and role compatibility, then returns a ranked shortlist.',
    featuresTitle: 'What gets read',
    features: [
      ['Skills', 'The abilities listed and the ones shown in past work, set against what the role needs.'],
      ['Experience', 'Where someone has worked, in which roles, and how relevant it is to this one.'],
      ['Qualifications', 'Education and credentials, checked against your requirements.'],
      ['Role compatibility', 'How the whole profile fits the job description you uploaded.'],
    ],
    step: 'screening', stepTitle: 'From document to structured profile',
    stepText: 'Details buried in different layouts become one consistent profile, so you can compare people on the same terms.',
    next: '/ai-candidate-scoring/',
  },
  '/bulk-candidate-processing/': {
    layout: 'wide', tone: 'dark', demo: 'bulk',
    title: 'One upload.\nEveryone considered.',
    lead: 'Add multiple resumes at once. AI analyzes, evaluates and ranks every applicant against your job requirements.',
    seo: 'Bulk candidate processing: upload multiple resumes at once and have AI analyze, evaluate and rank applicants against your job requirements.',
    featuresTitle: 'Made for busy roles',
    features: [
      ['Upload together', 'Bring in a whole batch of resumes in a single step.'],
      ['Same standard for all', 'Every applicant is evaluated against the same job requirements.'],
      ['Ranked on arrival', 'Results come back in order, with qualified candidates at the top.'],
    ],
    step: 'upload', stepTitle: 'Start with what you already have', stepText: 'Add the resumes you have received, choose the role, and let the screening run.',
    next: '/searchable-interview-insights/',
  },
};
