/** Reflect content: draft for faculty review. All cases and statements are synthetic. */

export const reflectionSteps = [
  { id: 'observe', title: 'Observe', prompt: 'What clinical facts are established?' },
  { id: 'question', title: 'Question', prompt: 'What assumptions am I making?' },
  { id: 'compare', title: 'Compare', prompt: "Would my interpretation change if the patient's identity changed?" },
  { id: 'contextualize', title: 'Contextualize', prompt: 'What structural barriers or preferences might be relevant?' },
  { id: 'verify', title: 'Verify', prompt: 'What evidence supports my reasoning?' },
  { id: 'reconsider', title: 'Reconsider', prompt: 'What information would change my conclusion?' },
] as const

export const reflectionScenarios = [
  { id: 'missed-appointments', title: 'Missed prenatal appointments', summary: 'A patient at 28 weeks has missed two of her last four prenatal visits. Blood pressure today is 138/86.' },
  { id: 'delayed-care', title: 'Delayed prenatal care', summary: 'A patient presents for her first prenatal visit at 22 weeks.' },
  { id: 'postpartum-pain', title: 'Postpartum pain', summary: 'On postoperative day 2 after cesarean birth, a patient reports pain of 8/10 and asks for more pain medicine.' },
  { id: 'contraception', title: 'Contraceptive counseling', summary: 'A 19-year-old patient asks about birth control options at a postpartum visit.' },
  { id: 'vbac', title: 'VBAC counseling', summary: 'A patient with one prior cesarean birth asks about trial of labor after cesarean.' },
  { id: 'pelvic-pain', title: 'Chronic pelvic pain', summary: 'A patient reports 9 months of pelvic pain; prior workup was normal.' },
]

export type StatementKind = 'fact' | 'assumption'
export const factAssumptionItems: { id: string; scenario: string; statement: string; answer: StatementKind; explanation: string }[] = [
  { id: 'fa1', scenario: 'missed-appointments', statement: 'She missed two of her last four scheduled visits.', answer: 'fact', explanation: 'This is documented in the schedule.' },
  { id: 'fa2', scenario: 'missed-appointments', statement: 'She does not care about her pregnancy.', answer: 'assumption', explanation: 'A judgment about motive. Missed visits often reflect barriers such as transportation, work or childcare.' },
  { id: 'fa3', scenario: 'missed-appointments', statement: 'Her blood pressure today is 138/86.', answer: 'fact', explanation: 'A measured value.' },
  { id: 'fa4', scenario: 'missed-appointments', statement: 'She will probably miss her next appointment too.', answer: 'assumption', explanation: 'A prediction that may lead to less care. Ask what would help her attend.' },
  { id: 'fa5', scenario: 'postpartum-pain', statement: 'She rates her pain as 8 out of 10.', answer: 'fact', explanation: 'Patient-reported pain is the standard measure.' },
  { id: 'fa6', scenario: 'postpartum-pain', statement: 'She is exaggerating to get more medication.', answer: 'assumption', explanation: 'An inference about motive, linked to documented undertreatment of pain in some groups.' },
  { id: 'fa7', scenario: 'postpartum-pain', statement: 'Her incision is clean with mild tenderness.', answer: 'fact', explanation: 'An examination finding.' },
  { id: 'fa8', scenario: 'delayed-care', statement: 'Her first prenatal visit is at 22 weeks.', answer: 'fact', explanation: 'Documented timing.' },
  { id: 'fa9', scenario: 'delayed-care', statement: 'She did not want prenatal care.', answer: 'assumption', explanation: 'Delays can reflect insurance enrollment, access, or not knowing she was pregnant.' },
  { id: 'fa10', scenario: 'contraception', statement: 'She asked about birth control options.', answer: 'fact', explanation: 'Her stated request.' },
  { id: 'fa11', scenario: 'contraception', statement: 'She needs a long-acting method because she will not take a pill reliably.', answer: 'assumption', explanation: 'Steering based on assumptions undermines autonomy. Offer all appropriate options and let her choose.' },
  { id: 'fa12', scenario: 'vbac', statement: 'She has had one prior cesarean birth.', answer: 'fact', explanation: 'Documented history.' },
  { id: 'fa13', scenario: 'vbac', statement: 'Her chance of success is lower because of her race.', answer: 'assumption', explanation: 'Race-based adjustments in VBAC calculators have been revised. Ask what specific factor is doing the work.' },
]

export const structuralBarriers = [
  'Transportation to appointments or the pharmacy',
  'Work schedule or lack of paid time off',
  'Childcare or caregiving responsibilities',
  'Cost of care, medications or copays',
  'Insurance enrollment or coverage gaps',
  'Language access and interpreter availability',
  'Health literacy and clarity of instructions',
  'Housing or food insecurity',
  'Prior negative experiences with the healthcare system',
  'Immigration-related concerns',
  'Disability or mobility needs',
  'Patient preferences or values not yet discussed',
]

export const neutralDocumentation = [
  { label: 'Noncompliant', instead: 'Took [medication] [x of y] days. Reported reason: [patient’s words]. Barriers identified: [cost / side effects / access].' },
  { label: 'Drug-seeking', instead: 'Reports pain [score]/10 at [site], affecting [function]. Current regimen: [details]. Requests: [patient’s words].' },
  { label: 'Difficult patient', instead: 'Patient expressed [concern] about [topic], stating “[quote]”. Discussed [response].' },
  { label: 'Poor historian', instead: 'History obtained [with / without] a [language] interpreter. Patient was unsure about [specific details].' },
  { label: 'Refuses', instead: 'Declined [intervention] after discussion of risks and benefits. Stated reason: [patient’s words].' },
  { label: 'Claims / denies', instead: 'Reports [symptom]. / Reports no [symptom].' },
]
