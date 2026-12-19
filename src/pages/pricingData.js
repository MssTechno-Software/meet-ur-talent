// Every commercial figure and plan inclusion on the Pricing page lives here.
// Service copy restates capabilities described on meeturtalent.com. Keep it factual.
const screening = { price: '₹75,000', unit: 'per role' };
const firstRound = { price: '₹3,00,000', unit: 'per hire' };

export const plans = [
  {
    id: 'screening', answer: 'Our team does.', name: 'Screening', line: 'You get the shortlist.',
    text: 'Every resume is read against your job requirements, scored and ranked. Your team takes the interviews from there.',
    ...screening,
    suits: 'Teams with interviewers in place and too many resumes to read.',
    cta: 'Start with Screening',
    includes: [
      ['AI Resume Screening', 'Skills, experience and qualifications', '/ai-resume-screening/'],
      ['AI Candidate Scoring', 'Four criteria and an overall match', '/ai-candidate-scoring/'],
      ['Bulk Candidate Processing', 'A whole batch in one upload', '/bulk-candidate-processing/'],
    ],
  },
  {
    id: 'first-round', answer: 'Meet Ur Talent can.', name: 'Full First Round', line: 'You meet the finalists.',
    text: 'Everything in Screening, then an AI voice interview for your candidates and a structured report on each one.',
    ...firstRound,
    suits: 'Teams that want the first round handled, from resume to report.',
    cta: 'Start with Full First Round',
    includes: [
      ['Everything in Screening', 'Resumes read, scored and ranked', '/ai-resume-screening/'],
      ['AI Voice Interviews', 'Personalized questions, at any hour', '/ai-voice-interviews/'],
      ['Candidate Evaluation Reports', 'Skills, responses and performance', '/candidate-evaluation-reports/'],
      ['Searchable Interview Insights', 'Complete, searchable transcripts', '/searchable-interview-insights/'],
    ],
  },
];

// [capability, Screening, Full First Round]
export const comparison = [
  ['Screening', [
    ['Resume analysis against your job requirements', true, true],
    ['Multiple resumes in one upload', true, true],
    ['Scores for skills, experience, qualifications and role compatibility', true, true],
    ['Ranked shortlist', true, true],
  ]],
  ['Interviews', [
    ['AI voice interviews, available 24/7', false, true],
    ['Questions written from the job description and resume', false, true],
    ['Follow-ups that adapt to each answer', false, true],
  ]],
  ['Evaluation', [
    ['Candidate evaluation reports', false, true],
    ['Complete interview transcripts', false, true],
    ['Search across candidate responses', false, true],
  ]],
];

export const faqs = [
  ['How does Meet Ur Talent pricing work?', `There are two options. Screening is ${screening.price} ${screening.unit}. Full First Round is ${firstRound.price} ${firstRound.unit}. If neither one fits, our team can prepare a custom quote.`],
  ['Can I choose individual AI hiring solutions?', 'Screening covers the resume side on its own, and Full First Round adds interviews, reports and searchable transcripts. If you need a different combination, tell us which solutions you want and we will talk it through.'],
  ['Is custom enterprise pricing available?', 'Yes. If you are hiring across many roles, teams or locations, contact us with the details and we will quote for that scope.'],
  ['Can I request a product demonstration?', 'Yes. Book a demo, tell us what you are hiring for, and we will show you how it would run.'],
  ['How do I get started?', 'Send us a short note about your team and the roles you want to fill, and we will reply by email.'],
  ['Can pricing be tailored to my recruitment requirements?', 'Yes. Share your requirements with our team and we will come back with a custom quote.'],
];
