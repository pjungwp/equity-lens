import type { LectureModule } from '../../types/schemas'

export const module2: LectureModule = {
  id: 'recognize-harm',
  title: 'Recognize the Harm',
  description: 'Documented mechanisms through which technology can reproduce healthcare inequities.',
  learningObjectives: [
    'Explain how AI can amplify existing healthcare inequities.',
    'Distinguish measurement bias in a device from algorithmic bias in a model.',
  ],
  estimatedMinutes: 9,
  version: '0.1.0',
  reviewStatus: 'draft',
  quizQuestionIds: [],
  relatedToolIds: ['bias-lab', 'governance'],
  referenceIds: ['sjoding-2020', 'obermeyer-2019', 'nazer-2023', 'norori-2021', 'chen-2023'],
  screens: [
    {
      id: 'evidence-of-inequity',
      title: 'This is not hypothetical',
      contentMarkdown:
        'Harm from biased technology is already documented in the medical literature. The four examples in this module are the evidentiary core of the lecture:\n\n- **Pulse oximetry:** a device that misreads darker skin.\n- **A care-referral algorithm:** a spending proxy that hid need.\n- **A skin-cancer classifier:** much lower accuracy for Black patients.\n- **A cancer genomics atlas:** a dataset dominated by one ancestry.\n\nNone of these "used race" maliciously. Bias came through **proxies, missing people, and flawed measurements.**',
      keyTakeaway: 'Documented harm came from proxies, missing people and flawed measurements, not malicious design.',
      referenceIds: ['norori-2021'],
    },
    {
      id: 'pulse-oximetry',
      title: 'Pulse oximetry and differential measurement error',
      contentMarkdown:
        'Pulse oximeters estimate blood oxygen from light passing through the skin. In a study of paired pulse oximetry and arterial blood gas readings, **dangerously low oxygen levels that the oximeter missed occurred about three times as often in Black patients** as in White patients.\n\nThis is **measurement bias**: the device itself reads differently across groups. It is not the same mechanism as algorithmic bias, but the two connect. Any AI model trained on pulse oximetry values learns the device’s error as if it were the truth, and then scales it.',
      keyTakeaway: 'A biased measurement becomes biased training data. AI then bakes the error in.',
      referenceIds: ['sjoding-2020', 'norori-2021'],
    },
    {
      id: 'spending-proxy',
      title: 'Healthcare spending as a proxy for clinical need',
      contentMarkdown:
        'A widely used algorithm identified patients for extra care management. It predicted **future healthcare costs** as a stand-in for **health need**.\n\nBut patients with less access to care generate lower costs at the same level of illness. The algorithm therefore judged Black patients as healthier than equally sick White patients.\n\nWhen researchers changed what the algorithm predicted, the share of Black patients flagged for extra help rose **from 17.7% to 46.5%**: more than double.',
      keyTakeaway: 'An apparently neutral target can reproduce structural inequity.',
      referenceIds: ['obermeyer-2019', 'nazer-2023'],
    },
    {
      id: 'underrepresentation',
      title: 'Underrepresentation in medical datasets',
      contentMarkdown:
        'When a group is scarce in the training data, the model performs worse for that group.\n\n- A skin-cancer classifier reached only about **half its usual accuracy for Black patients**, the group that already faces the worst melanoma survival.\n- In a foundational cancer genomics atlas (TCGA), only about **18% of patients are non-White**, so models built on it can miss other groups’ biology.\n\nA model can look excellent in a validation study and still fail the patients who were not in it.',
      keyTakeaway: 'Always ask whether a model was tested in patients like yours.',
      pauseAndReflect: 'For a score or tool you used this month, do you know which patients it was validated in? Where would you look to find out?',
      referenceIds: ['norori-2021', 'chen-2023'],
    },
    {
      id: 'overreliance',
      title: 'Consequences of overreliance on model output',
      contentMarkdown:
        'A biased output only causes harm when someone acts on it. In healthcare that action might be:\n\n- who gets prioritized for a program or a bed,\n- whose symptoms are taken seriously,\n- who receives pain treatment,\n- whose risk is underestimated.\n\nThe Robert Williams case (Module 1) showed how "just a lead" became an arrest. In clinical work, "just a score" can quietly become a decision. Human review only protects patients when the reviewer is willing to disagree with the output.',
      keyTakeaway: 'A score becomes a decision unless someone is prepared to question it.',
      referenceIds: [],
    },
    {
      id: 'measurement-exercise',
      title: 'Try it: measurement bias',
      contentMarkdown:
        'Set how much a device overestimates oxygen saturation in one group, then see how many low readings a fixed alarm threshold misses. This is an **illustrative simulation** with made-up numbers, not clinical data.',
      interactiveComponentId: 'measurement-demo',
      referenceIds: ['sjoding-2020'],
    },
    {
      id: 'summary',
      title: 'Summary',
      contentMarkdown:
        '- Biased **measurements** (pulse oximetry) become biased training data.\n- Biased **targets** (spending as a proxy for need) hide whole groups of patients.\n- **Underrepresentation** lowers accuracy for the people left out.\n- Harm happens when output is **trusted without question.**\n\nMeasurement bias and algorithmic bias are different mechanisms, but in practice they compound each other.',
      keyTakeaway: 'Ask what was measured, what was predicted, and who was included.',
      referenceIds: [],
    },
  ],
}
