import type { LectureModule } from '../../types/schemas'

export const module3: LectureModule = {
  id: 'reconsider-fairness',
  title: 'Reconsider Fairness',
  description: 'Why excluding demographic variables does not necessarily produce equitable outcomes.',
  learningObjectives: [
    'Recognize the limitations of demographic exclusion and apparently neutral proxy variables.',
    'Distinguish clinically justified differences from potentially unsupported demographic assumptions.',
  ],
  estimatedMinutes: 9,
  version: '0.1.0',
  reviewStatus: 'draft',
  quizQuestionIds: [],
  relatedToolIds: ['reflect', 'bias-lab'],
  referenceIds: ['angwin-2016', 'chen-2023', 'obermeyer-2019', 'inker-2021'],
  screens: [
    {
      id: 'unawareness',
      title: 'Fairness through unawareness',
      contentMarkdown:
        'A common instinct is: "If the model never sees race, it can’t be biased." This is called **fairness through unawareness**, and it does not work.\n\nCOMPAS, a criminal justice risk tool, **excluded race** as an input. It still flagged Black defendants as high risk about twice as often as White defendants: **45% versus 23%** in the figures cited in the lecture.\n\n**Erasing the label doesn’t erase the bias.**',
      keyTakeaway: 'Colorblindness is not fairness.',
      referenceIds: ['angwin-2016', 'chen-2023'],
    },
    {
      id: 'hidden-proxies',
      title: 'Hidden proxy variables',
      contentMarkdown:
        'Other variables can stand in for race even when race is removed:\n\n- **Zip code**, shaped by residential segregation\n- **Insurance type**, shaped by employment and income\n- **Referral history**, shaped by who had access to specialists\n- **Past healthcare spending**, shaped by access to care (Module 2)\n\nA model can reconstruct group membership from these proxies and reproduce the same disparities, while appearing neutral.',
      keyTakeaway: 'Removing a label does not remove the inequities encoded in other variables.',
      referenceIds: ['chen-2023', 'obermeyer-2019'],
    },
    {
      id: 'structural-determinants',
      title: 'Structural determinants of healthcare access',
      contentMarkdown:
        'Many proxies work because they track **structural barriers**: distance to a clinic, time off work, transportation, insurance coverage, language access, past experiences with the system.\n\nThese barriers shape the data long before a model is built. A patient who misses appointments may lack transportation. A low-cost patient may lack access, not need. When a model learns from this data without context, it can mistake **barriers for characteristics** of the patient.',
      keyTakeaway: 'Data records access to care as much as it records health.',
      referenceIds: [],
    },
    {
      id: 'race-and-biology',
      title: 'Race as a social construct versus specific biological factors',
      contentMarkdown:
        'Race is a social category. It is a poor stand-in for specific biology, and many inherited race-based adjustments did not hold up. **Race-corrected eGFR**, for example, has been formally retired in favor of equations that do not use race.\n\nBut ignoring identity can also bury real differences. **Data skewed to one ancestry can misjudge other groups’ care**, and sometimes specific ancestry-linked factors do matter.\n\nThe answer is neither "race as biology" nor pretending race does not exist. **Account for identity honestly**, and ask what specific factor is really doing the work.',
      keyTakeaway: 'Don’t ignore identity; account for it honestly and specifically.',
      referenceIds: ['inker-2021', 'chen-2023'],
    },
    {
      id: 'justified-differences',
      title: 'Clinically justified versus unsupported differences',
      contentMarkdown:
        'Before accepting a difference in care, ask the **counterfactual question**:\n\n> Would this diagnosis or plan change if the patient were a different race, and is that difference actually evidence-based?\n\n- A **justified** difference rests on a specific, measured factor with evidence behind it.\n- An **unsupported** difference rests on habit, a race "correction" with no clear mechanism, or an assumption about behavior.\n\nSome examples are settled (race-corrected eGFR is retired). Others, such as revisions to VBAC calculators, are more recent and still debated.',
      keyTakeaway: 'Ask whether race is doing clinical work, or just habit.',
      pauseAndReflect: 'Name one place in your practice where race or ethnicity enters a calculation or decision. What specific factor is it standing in for?',
      referenceIds: ['inker-2021'],
    },
    {
      id: 'proxy-exercise',
      title: 'Try it: Hidden Proxy Lab',
      contentMarkdown:
        'Two populations have **identical clinical need**. Change how much less one population spends on care, and choose whether the algorithm prioritizes spending or need. This is an **illustrative mathematical model** inspired by the spending-proxy example, not published results.',
      interactiveComponentId: 'proxy-demo',
      referenceIds: ['obermeyer-2019'],
    },
    {
      id: 'summary',
      title: 'Summary',
      contentMarkdown:
        '- Excluding race (fairness through unawareness) does not guarantee fairness.\n- **Proxies** such as zip code, insurance and spending carry structural inequity into models.\n- Race is a social construct; specific biological factors should be named, not assumed.\n- Use the **counterfactual question** to separate justified from unsupported differences.',
      keyTakeaway: 'Removing an identity label does not remove the inequities encoded in other variables.',
      referenceIds: [],
    },
  ],
}
