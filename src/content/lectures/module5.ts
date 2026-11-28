import type { LectureModule } from '../../types/schemas'

export const module5: LectureModule = {
  id: 'take-action',
  title: 'Take Action',
  description: 'Opportunities for responsible AI implementation and advocacy.',
  learningObjectives: [
    'Identify practical strategies for responsible AI adoption and institutional governance.',
    'Name organizations working on health AI standards and equity.',
  ],
  estimatedMinutes: 8,
  version: '0.1.0',
  reviewStatus: 'draft',
  quizQuestionIds: [],
  relatedToolIds: ['governance'],
  referenceIds: ['chai-joint-commission-2025', 'aim-ahead-2021', 'naacp-2025', 'nazer-2023', 'chen-2023'],
  screens: [
    {
      id: 'individual',
      title: 'What individual clinicians can do',
      contentMarkdown:
        'Start where you stand:\n\n- **Get fluent, not fearful.** You can’t audit what you won’t touch.\n- **Ask the validation question:** "Was this tested in patients who look like mine?"\n- **Use your anti-bias toolkit:** the Question, Reflect, Connect and Teach habits.\n- **Take one course.** The lecture suggests the AMA’s AI in Health Care CME as a starting point.\n\nFluency is the price of admission to every conversation that follows.',
      keyTakeaway: 'Make the validation question as routine as checking drug interactions.',
      pauseAndReflect: 'What is one question you could ask this week before trusting an AI-generated recommendation?',
      referenceIds: [],
    },
    {
      id: 'validation',
      title: 'Clinical validation and subgroup performance',
      contentMarkdown:
        'A model’s overall accuracy can hide poor performance for a subgroup. Before relying on a tool, look for:\n\n- a description of the **training population**,\n- **performance reported by subgroup** (for example by race, sex, age, skin tone, language),\n- evidence it was tested in a population **comparable to your patients**,\n- documented **limitations and failure modes**.\n\nIf the information is missing, that is itself a finding.',
      keyTakeaway: 'Missing subgroup data is a finding, not a formality.',
      referenceIds: ['nazer-2023', 'chen-2023'],
    },
    {
      id: 'institutional',
      title: 'Institutional AI governance',
      contentMarkdown:
        'Join an AI, informatics, quality or EHR governance committee. Before your institution adopts any AI tool, ask three essential questions:\n\n1. **Whose data trained it?**\n2. **How does it perform across subgroups?**\n3. **Who is watching it once it goes live?**\n\nThe Coalition for Health AI and the Joint Commission have published guidance on responsible AI use in healthcare. One prepared voice in the room changes what gets bought, and how it is watched.',
      keyTakeaway: 'Three questions: whose data, which subgroups, who is watching.',
      referenceIds: ['chai-joint-commission-2025', 'nazer-2023'],
    },
    {
      id: 'organizations',
      title: 'Professional organizations and advocacy',
      contentMarkdown:
        'You don’t have to start a movement. Show up for the ones already underway:\n\n- **AIM-AHEAD:** an NIH consortium to diversify who builds health AI, with training programs open to clinicians.\n- **CHAI (Coalition for Health AI):** writing national standards for health AI with the Joint Commission.\n- **NMA × NAACP:** an equity-first framework for AI in healthcare.\n- **Your specialty society:** AI task forces are new and need members. Ask for subgroup data **before** endorsement, not after deployment.',
      keyTakeaway: 'Standards written without us won’t protect our patients.',
      referenceIds: ['aim-ahead-2021', 'chai-joint-commission-2025', 'naacp-2025'],
    },
    {
      id: 'community',
      title: 'Patient and community engagement',
      contentMarkdown:
        'Equity-first AI governance calls for **community partnership at every stage**: deciding which problems to solve, reviewing how tools are used, and hearing when something goes wrong.\n\n- Ask whether patients and communities were involved in developing or reviewing a tool.\n- Support clear ways for patients and staff to report harmful outcomes.\n- **Widen the pipeline:** mentor a student or resident toward AI and informatics, so the builders’ room looks more like the patients it serves.',
      keyTakeaway: 'The people affected by a tool should help shape it.',
      referenceIds: ['naacp-2025'],
    },
    {
      id: 'action-plan',
      title: 'Your personal action plan',
      contentMarkdown:
        'Pick one front:\n\n- **This week:** try one anti-bias prompt. Ask one validation question.\n- **This month:** join one committee. Sign up for one organization.\n- **This year:** teach one session. Mentor one future builder.\n\nThe Personal action planner in the Governance toolkit lets you write and save your commitments in this browser.',
      interactiveComponentId: 'action-plan-link',
      referenceIds: [],
    },
    {
      id: 'summary',
      title: 'Summary',
      contentMarkdown:
        '- As an individual: get fluent and ask the validation question.\n- In your institution: whose data, which subgroups, who is watching.\n- Beyond your walls: AIM-AHEAD, CHAI, NMA × NAACP and your specialty society.\n- With your community: involve patients and widen the pipeline.\n\nA room of physicians each doing one thing beats any algorithm patch.',
      keyTakeaway: 'One room. One commitment.',
      referenceIds: [],
    },
  ],
}
