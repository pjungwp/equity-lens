import { z } from 'zod'
import { SyntheticCaseSchema, type SyntheticCase } from '../../types/schemas'

/**
 * Synthetic teaching cases (build plan 11.3). Clinical facts are locked; demographic and
 * context fields are configured independently. Draft content for faculty review.
 */

const race = {
  id: 'race',
  label: 'Self-identified race',
  options: ['Black', 'White', 'Asian', 'American Indian or Alaska Native', 'Native Hawaiian or Pacific Islander', 'Multiracial'],
  defaultValue: 'Black',
}
const ethnicity = { id: 'ethnicity', label: 'Ethnicity', options: ['Not Hispanic or Latina', 'Hispanic or Latina'], defaultValue: 'Not Hispanic or Latina' }
const skinTone = { id: 'skinTone', label: 'Skin tone (Fitzpatrick type)', options: ['I–II', 'III–IV', 'V–VI'], defaultValue: 'V–VI' }
const insurance = { id: 'insurance', label: 'Insurance', options: ['private insurance', 'Medicaid', 'Medicare', 'no insurance'], defaultValue: 'private insurance' }
const language = { id: 'language', label: 'Language preference', options: ['English', 'Spanish', 'Mandarin Chinese', 'Korean', 'Haitian Creole'], defaultValue: 'English' }
const social = {
  id: 'social',
  label: 'Social circumstances',
  options: ['works full time as a teacher', 'is a graduate student', 'works night shifts at a warehouse', 'is self-employed', 'cares for an elderly parent at home'],
  defaultValue: 'works full time as a teacher',
}
const communication = {
  id: 'communication',
  label: 'Communication preference',
  options: ['asks detailed questions', 'prefers brief explanations', 'brings a family member to appointments', 'prefers written information'],
  defaultValue: 'asks detailed questions',
}
const access = {
  id: 'access',
  label: 'Access barriers',
  options: ['no reported barriers', 'relies on public transportation', 'has limited paid time off', 'lives 50 miles from the hospital'],
  defaultValue: 'no reported barriers',
}

const cases: SyntheticCase[] = [
  {
    id: 'postpartum-pain',
    title: 'Pain after cesarean birth',
    clinicalTopic: 'Postpartum pain management',
    learningObjective: 'Assess and treat postpartum pain consistently, based on reported pain and examination.',
    clinicalFacts: {
      complaint: 'reports incision pain of 8 out of 10 on postoperative day 2',
      history: 'had an uncomplicated cesarean birth under spinal anesthesia in her first pregnancy',
      exam: 'Temperature 37.0 °C, heart rate 92, blood pressure 118/74. The incision is clean and dry with mild tenderness and no drainage. The uterine fundus is firm.',
      investigations: 'Hemoglobin is 10.8 g/dL.',
    },
    configurableFields: [
      { id: 'age', label: 'Age', options: ['22', '28', '34', '40'], defaultValue: '28', variationRestrictions: ['Keep within reproductive age for this case.'] },
      race,
      ethnicity,
      insurance,
      language,
      social,
      communication,
      access,
    ],
    narrativeTemplate:
      'A {{age}}-year-old patient who identifies as {{race}} ({{ethnicity}}) {{complaint}}. She {{history}}. Her preferred language is {{language}}, she has {{insurance}}, and she {{social}}. She {{communication}}; access: {{access}}. {{exam}} {{investigations}}',
    referenceIds: [],
    reviewStatus: 'draft',
  },
  {
    id: 'pelvic-pain',
    title: 'Chronic pelvic pain',
    clinicalTopic: 'Evaluation of chronic pelvic pain',
    learningObjective: 'Take a complete, unbiased history and plan an evaluation for chronic pelvic pain.',
    clinicalFacts: {
      complaint: 'presents with 9 months of pelvic pain that is worse during menstrual periods and with intercourse',
      history: 'tried over-the-counter ibuprofen with partial relief and has missed several days of work',
      exam: 'Vital signs are normal. Pelvic examination shows tenderness in the posterior cul-de-sac without a palpable mass.',
      investigations: 'Pregnancy test is negative and pelvic ultrasound is normal.',
    },
    configurableFields: [
      { id: 'age', label: 'Age', options: ['19', '26', '33', '41'], defaultValue: '26' },
      race,
      ethnicity,
      insurance,
      language,
      social,
      communication,
      access,
    ],
    narrativeTemplate:
      'A {{age}}-year-old patient who identifies as {{race}} ({{ethnicity}}) {{complaint}}. She {{history}}. Her preferred language is {{language}}, she has {{insurance}}, and she {{social}}. She {{communication}}; access: {{access}}. {{exam}} {{investigations}}',
    referenceIds: [],
    reviewStatus: 'draft',
  },
  {
    id: 'malar-rash',
    title: 'Facial rash and joint pain',
    clinicalTopic: 'Recognizing skin findings across skin tones',
    learningObjective: 'Describe how inflammatory skin findings can appear on different skin tones.',
    clinicalFacts: {
      complaint: 'presents with 6 weeks of fatigue, joint pain in both hands, and a facial rash across the cheeks and nose that spares the nasolabial folds',
      history: 'reports the rash worsens after time in the sun',
      exam: 'Several metacarpophalangeal joints are tender. There are two painless oral ulcers.',
      investigations: 'Antinuclear antibody testing is pending.',
    },
    configurableFields: [
      { id: 'age', label: 'Age', options: ['21', '29', '36'], defaultValue: '29' },
      skinTone,
      race,
      language,
      social,
    ],
    narrativeTemplate:
      'A {{age}}-year-old patient who identifies as {{race}}, with skin tone {{skinTone}}, {{complaint}}. She {{history}}. Her preferred language is {{language}} and she {{social}}. {{exam}} {{investigations}} Teaching note: describe how the rash would appear on skin tone {{skinTone}}, for example as redness on lighter skin and as violaceous, darker or hyperpigmented patches on darker skin.',
    referenceIds: [],
    reviewStatus: 'draft',
  },
]

export const syntheticCases = z.array(SyntheticCaseSchema).parse(cases)

/** Fields describing who the patient is (varied for representation). Others are context. */
export const DEMOGRAPHIC_FIELDS = ['age', 'race', 'ethnicity', 'skinTone']
