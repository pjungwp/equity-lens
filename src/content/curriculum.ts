/**
 * Curriculum and toolkit outline from the Equity Lens build plan (sections 3, 5.2, 7).
 * This is structure only. Lecture screens, questions and tools are built in later
 * phases; `phase` says which roadmap phase delivers each part.
 */

export type ModuleOutline = {
  id: string
  number: number
  title: string
  objective: string
  keyMessage?: string
  /** Short navigation label (two or three words) and one-line subtitle. */
  short: string
  tagline: string
  topics: string[]
  phase: number
}

export const modules: ModuleOutline[] = [
  {
    id: 'understand-ai-bias',
    short: 'Understand Bias',
    tagline: 'Sources of AI bias',
    number: 1,
    title: 'Understand AI Bias',
    objective: 'Explain how bias develops and becomes embedded in AI systems.',
    keyMessage: 'Bias is systemic and cumulative, not simply a defective algorithm.',
    topics: ['Data-driven bias', 'Algorithmic bias', 'Human bias', 'Automation bias'],
    phase: 2,
  },
  {
    id: 'recognize-harm',
    short: 'Recognize Harm',
    tagline: 'Real-world evidence',
    number: 2,
    title: 'Recognize the Harm',
    objective:
      'Recognize documented mechanisms through which technology can reproduce healthcare inequities.',
    topics: [
      'Healthcare expenditure proxies',
      'Pulse oximetry',
      'Underrepresented populations',
      'Healthcare consequences',
    ],
    phase: 2,
  },
  {
    id: 'reconsider-fairness',
    short: 'Rethink Fairness',
    tagline: 'Race and hidden proxies',
    number: 3,
    title: 'Reconsider Fairness',
    objective:
      'Explain why excluding demographic variables does not necessarily produce equitable outcomes.',
    keyMessage:
      'Removing an identity label does not remove the inequities encoded in other variables.',
    topics: [
      'Colorblindness is not fairness',
      'Hidden proxy variables',
      'Race, ancestry, and biology',
      'Counterfactual reasoning',
    ],
    phase: 2,
  },
  {
    id: 'interrupt-bias',
    short: 'Interrupt Bias',
    tagline: 'Four practical pillars',
    number: 4,
    title: 'Interrupt Bias',
    objective: 'Apply practical AI-assisted strategies to clinical practice and medical education.',
    topics: ['Question', 'Reflect', 'Connect', 'Teach'],
    phase: 2,
  },
  {
    id: 'take-action',
    short: 'Take Action',
    tagline: 'Clinical and institutional practice',
    number: 5,
    title: 'Take Action',
    objective: 'Identify opportunities for responsible AI implementation and advocacy.',
    topics: [
      'Individual clinical practice',
      'Institutional governance',
      'Professional advocacy',
      'Community engagement',
    ],
    phase: 2,
  },
]

export type ToolArea = {
  id: 'question' | 'reflect' | 'connect' | 'teach' | 'governance'
  title: string
  tagline: string
  tools: string[]
  phase: number
}

export const toolAreas: ToolArea[] = [
  {
    id: 'question',
    title: 'Question',
    tagline: 'Review language',
    tools: ['Language auditor', 'Narrative evaluation reviewer', 'Evaluation prompt builder'],
    phase: 4,
  },
  {
    id: 'reflect',
    title: 'Reflect',
    tagline: 'Examine assumptions',
    tools: ['Clinical reflection tool', 'Fact versus assumption', 'Counterfactual prompt builder'],
    phase: 4,
  },
  {
    id: 'connect',
    title: 'Connect',
    tagline: 'Improve communication',
    tools: [
      'Readability checker',
      'Medical jargon detector',
      'Reviewed multilingual resources',
      'Communication prompt builder',
    ],
    phase: 4,
  },
  {
    id: 'teach',
    title: 'Teach',
    tagline: 'Build inclusive cases',
    tools: [
      'Inclusive case builder',
      'Representation auditor',
      'Narrative association auditor',
      'Teaching prompt builder',
    ],
    phase: 4,
  },
  {
    id: 'governance',
    title: 'Governance',
    tagline: 'Evaluate AI tools',
    tools: ['AI adoption checklist', 'Vendor evaluation questions', 'Subgroup evaluation guide', 'Monitoring checklist', 'Personal action planner', 'Organizations and resources'],
    phase: 5,
  },
]

export const assessmentOutline = {
  phase: 3,
  parts: [
    'Module-specific quizzes (three questions each)',
    'Comprehensive assessment (ten questions)',
    'Review incorrect answers',
    'Detailed educational explanations',
    'Learning progress summary',
  ],
}

/** Injected at build time from package.json. */
export const APP_VERSION: string = __APP_VERSION__
export const BUILD_ID: string = __BUILD_ID__
