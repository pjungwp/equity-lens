import type { LectureModule } from '../../types/schemas'

export const module4: LectureModule = {
  id: 'interrupt-bias',
  title: 'Interrupt Bias',
  description: 'Practical, AI-assisted strategies for clinical practice and medical education.',
  learningObjectives: [
    'Apply the four equity-promoting strategies: Question, Reflect, Connect, and Teach.',
    'Critically evaluate AI-generated clinical and educational content.',
  ],
  estimatedMinutes: 10,
  version: '0.1.0',
  reviewStatus: 'draft',
  quizQuestionIds: [],
  relatedToolIds: ['question', 'reflect', 'connect', 'teach'],
  referenceIds: ['trix-psenka-2003', 'inker-2021'],
  screens: [
    {
      id: 'scaffold',
      title: 'AI as scaffold, not solution',
      contentMarkdown:
        'AI cannot create compassion or trust. But it can **support the habits that make equity possible.** The lecture names four:\n\n- **Question** coded language before it spreads.\n- **Reflect** before a clinical decision.\n- **Connect** across language and culture.\n- **Teach** with cases that humanize.\n\nNo institutional program is required. Each habit starts with a pause and, if you choose, a prompt.',
      keyTakeaway: 'Four habits: Question, Reflect, Connect, Teach.',
      referenceIds: [],
    },
    {
      id: 'question',
      title: 'Question: educational and clinical language',
      contentMarkdown:
        '**The gap.** Letters and evaluations carry bias that is easy to miss. Women and minority trainees are more often described as "hardworking," while peers are more often called "brilliant."\n\n**The strategy.** Before sending a letter, milestone evaluation, or MSPE comment, check your own wording.\n\n**Starter prompt.**\n\n> Review this letter/evaluation for gendered, racialized, or vague personality-based language. Suggest specific, evidence-based alternatives.\n\nThe words we choose for someone else’s file outlive the conversation that produced them.',
      keyTakeaway: 'Describe accomplishments, not personality.',
      referenceIds: ['trix-psenka-2003'],
    },
    {
      id: 'reflect',
      title: 'Reflect: clinical assumptions',
      contentMarkdown:
        '**The gap.** Race-based shortcuts are still built into medicine. Corrected eGFR, pulse oximetry thresholds and VBAC calculators once did this by design.\n\n**The strategy.** Before finalizing a diagnosis or treatment plan, pause and ask whether race is doing clinical work, or just habit.\n\n**Starter prompt.**\n\n> Would this diagnosis or treatment plan change if the patient were a different race, and is that difference actually evidence-based?\n\nSome race-based adjustments are justified. Much of what we inherited is not.',
      keyTakeaway: 'Pause and ask the counterfactual question.',
      pauseAndReflect: 'Recall a plan you made recently. Would it have changed if the patient’s insurance, language or neighborhood had been different?',
      referenceIds: ['inker-2021'],
    },
    {
      id: 'connect',
      title: 'Connect: health literacy and communication',
      contentMarkdown:
        '**The gap.** A patient who does not understand instructions in their own language and cultural frame is not just unheard. They are less likely to be able to follow the plan at all.\n\n**The strategy.** Before sending discharge instructions or a portal message, adapt it for reading level, language and context.\n\n**Starter prompt.**\n\n> Rewrite this at a 5th-grade reading level, in [language], respecting [cultural or religious context].\n\nAny translation must be checked by a qualified person before it reaches a patient. Fluency in someone’s language is not hospitality; it is part of the treatment.',
      keyTakeaway: 'Plain language and the patient’s own language are part of care.',
      referenceIds: [],
    },
    {
      id: 'teach',
      title: 'Teach: inclusive medical education',
      contentMarkdown:
        '**The gap.** Textbook cases default to one demographic, and trainees learn it as truth.\n\n**The strategy.** When building teaching cases or board questions, ask for range instead of the "classic" presentation.\n\n**Starter prompt.**\n\n> Give me 5 versions of this case across different races, skin tones, ages, and body types.\n\nBut watch the narrative: AI can produce demographically diverse cases that still attach stereotyped behaviors to particular groups. Representation alone is not the whole story.',
      keyTakeaway: 'Every diverse case taught is one fewer diagnosis missed at the bedside.',
      referenceIds: [],
    },
    {
      id: 'before-after',
      title: 'Before and after',
      contentMarkdown: 'Compare original wording with a revision that applies each strategy.',
      interactiveComponentId: 'before-after-demo',
      referenceIds: [],
    },
    {
      id: 'summary',
      title: 'Summary',
      contentMarkdown:
        '- **Question** the language in letters and evaluations.\n- **Reflect** on whether race is doing clinical work.\n- **Connect** with plain language and the patient’s own language, reviewed by a person.\n- **Teach** with a range of patients, and check the narratives as well as the demographics.\n\nAI output is a draft to review, never a finished product. The tools in the Apply section put each strategy into practice.',
      keyTakeaway: 'AI is a scaffold for good habits, not a substitute for judgment.',
      referenceIds: [],
    },
  ],
}
