/** Connect and Teach supporting content: draft for faculty review. */

export const multilingualLibrary = {
  languages: ['English', 'Spanish', 'Mandarin Chinese', 'Korean', 'Haitian Creole'],
  topics: {
    Obstetrics: ['Postpartum recovery', 'Cesarean recovery', 'Hypertension warning signs', 'Gestational diabetes', 'Labor induction'],
    Gynecology: ['IUD counseling', 'Abnormal uterine bleeding', 'Colposcopy', 'Menopause', 'Postoperative recovery'],
  },
  /** Materials appear here only after clinical and language review. None are released yet. */
  released: [] as { topic: string; language: string; url: string; reviewedBy: string; reviewedOn: string }[],
}

export const teachBackStarters = [
  'Can you tell me in your own words what you will do when you get home?',
  'What warning signs would make you call us or come back right away?',
  'How and when will you take [medication]?',
  'Who will you call if you have questions, and how?',
  'What is the next appointment or test, and when is it?',
]

export const mcqChecklist = [
  { id: 'necessary', text: 'Is every demographic detail (race, ethnicity, language, insurance) needed to answer the question?' },
  { id: 'stereotype', text: 'Could a learner answer from a stereotype instead of the clinical findings?' },
  { id: 'skin', text: 'Are skin findings described in a way that applies across skin tones?' },
  { id: 'behavior', text: 'Are behaviors (adherence, substance use, credibility) attached to a demographic group?' },
  { id: 'social', text: 'Are social circumstances included only when they matter clinically, and described respectfully?' },
  { id: 'range', text: 'Across the question set, do patients reflect a range of ages, races, body types and backgrounds?' },
  { id: 'language', text: 'Is the wording free of stigmatizing labels (for example "noncompliant", "drug-seeking")?' },
  { id: 'race-correction', text: 'Does the item rely on a race-based clinical adjustment that has been revised or retired?' },
]
