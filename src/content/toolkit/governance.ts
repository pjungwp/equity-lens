/** Governance content (build plan 13). Educational discussion aids, not validated instruments. */

export type ChecklistSection = { id: string; title: string; items: { id: string; text: string }[] }

export const adoptionChecklist: ChecklistSection[] = [
  {
    id: 'data',
    title: 'Data and validation',
    items: [
      { id: 'training-population', text: 'Is the training population described?' },
      { id: 'comparable', text: 'Was the system evaluated in patients comparable to ours?' },
    ],
  },
  {
    id: 'fairness',
    title: 'Fairness and performance',
    items: [
      { id: 'subgroup', text: 'Is subgroup performance available?' },
      { id: 'limitations', text: 'Are limitations and failure modes documented?' },
    ],
  },
  {
    id: 'oversight',
    title: 'Human oversight',
    items: [
      { id: 'responsibility', text: 'Is responsibility for clinical decisions clearly defined?' },
      { id: 'override', text: 'Can clinicians question or override outputs?' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring and safety',
    items: [
      { id: 'monitoring-plan', text: 'Is there a post-deployment monitoring plan?' },
      { id: 'reporting', text: 'Is there a mechanism for reporting harmful outcomes?' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and community',
    items: [
      { id: 'privacy-safeguards', text: 'Are privacy and security safeguards documented?' },
      { id: 'community', text: 'Were relevant patients or communities involved?' },
    ],
  },
]

export const monitoringChecklist: ChecklistSection[] = [
  {
    id: 'ownership',
    title: 'Ownership',
    items: [
      { id: 'owner', text: 'Is a named person or committee responsible for watching the tool after launch?' },
      { id: 'cadence', text: 'Is there a set schedule for reviewing performance?' },
    ],
  },
  {
    id: 'measures',
    title: 'What is measured',
    items: [
      { id: 'subgroup-monitoring', text: 'Is performance tracked by subgroup (for example race, ethnicity, sex, age, language)?' },
      { id: 'outcomes', text: 'Are patient outcomes tracked, not only model accuracy?' },
      { id: 'drift', text: 'Is there a check for changes in the patient population or data over time?' },
      { id: 'overrides', text: 'Are clinician overrides recorded and reviewed?' },
    ],
  },
  {
    id: 'response',
    title: 'Response',
    items: [
      { id: 'threshold', text: 'Is it defined what level of disparity or error triggers action?' },
      { id: 'pause', text: 'Can the tool be paused or withdrawn quickly if harm is found?' },
      { id: 'communicate', text: 'Will findings be shared with clinicians and, where appropriate, patients?' },
    ],
  },
]

export const vendorQuestionBank: { topic: string; questions: string[] }[] = [
  {
    topic: 'The three essential questions',
    questions: [
      'Whose data trained this tool? Describe the training population, sites and time period.',
      'How does it perform across subgroups (race, ethnicity, sex, age, language, insurance)?',
      'Who will be watching it once it goes live, and how?',
    ],
  },
  {
    topic: 'Validation',
    questions: [
      'Was it tested in patients who look like ours? Provide external validation results.',
      'What outcome does the model predict, and is that outcome a proxy for what we care about?',
      'What are the known limitations and failure modes?',
    ],
  },
  {
    topic: 'Fairness',
    questions: [
      'Which variables are used? Could any act as proxies for race or access to care (zip code, insurance, prior utilization)?',
      'Does the model use race or ethnicity? If so, why, and what is the evidence?',
      'What fairness evaluations were performed, and what did they show?',
    ],
  },
  {
    topic: 'Oversight and safety',
    questions: [
      'How are outputs presented to clinicians, and can they override them?',
      'How do we report a suspected harmful output, and what happens next?',
      'What support do you provide for local monitoring of performance by subgroup?',
    ],
  },
  {
    topic: 'Privacy and transparency',
    questions: [
      'What patient data does the tool access, store or transmit, and where?',
      'Is a model card or equivalent documentation available?',
      'Were patients or community members involved in development or review?',
    ],
  },
]

export const actionSuggestions = {
  week: ['Try one anti-bias prompt', 'Ask one validation question about a tool you use', 'Review one evaluation I wrote for effort or personality words'],
  month: ['Join one AI, informatics or quality committee', 'Sign up for one organization (AIM-AHEAD, CHAI, specialty task force)', 'Complete one AI in health care CME course'],
  year: ['Teach one session on AI and equity', 'Mentor one future builder', 'Bring subgroup performance questions to every AI purchase discussion'],
}

export const organizations = [
  {
    name: 'AIM-AHEAD',
    what: 'NIH-funded consortium to diversify who builds health AI, built with HBCUs and minority-serving institutions.',
    move: 'Apply for fellowships and training programs; bring your institution into the consortium.',
    url: 'https://www.aim-ahead.net',
  },
  {
    name: 'CHAI: Coalition for Health AI',
    what: 'Clinician-founded coalition writing national health AI standards with the Joint Commission.',
    move: 'Get your institution or practice to join; volunteer for a working group.',
    url: 'https://www.chai.org/membership',
  },
  {
    name: 'NMA × NAACP',
    what: 'Equity-first AI governance framework for healthcare, endorsed by NMA leadership.',
    move: 'Bring AI literacy to your region and section; carry the framework into your hospital.',
  },
  {
    name: 'Your specialty society',
    what: 'Societies are endorsing AI tools and guidelines; AI task forces are new and need members.',
    move: 'Join the AI or informatics task force; demand subgroup data before endorsement.',
  },
]
