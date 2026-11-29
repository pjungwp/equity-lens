import type { LectureModule } from '../../types/schemas'

export const module1: LectureModule = {
  id: 'understand-ai-bias',
  title: 'Understand AI Bias',
  description: 'How bias develops and becomes embedded in AI systems.',
  learningObjectives: [
    'Identify data-driven, algorithmic, and human sources of AI bias.',
    'Explain how over-trust in AI output (automation bias) turns a model error into real harm.',
  ],
  estimatedMinutes: 8,
  version: '0.1.0',
  reviewStatus: 'draft',
  quizQuestionIds: [],
  relatedToolIds: ['question', 'reflect'],
  referenceIds: ['norori-2021', 'sky-news-2023'],
  screens: [
    {
      id: 'why-it-matters',
      title: 'Why AI bias matters in healthcare',
      contentMarkdown:
        'AI is entering healthcare, and it will do one of two things.\n\n- **Amplify inequity:** it scales the inequities already in our data and habits, faster than any human could.\n- **Interrupt bias:** used with intention, it can surface blind spots and support fairer decisions.\n\nThe technology itself is neutral about equity. Whether it amplifies or interrupts depends on how we build it and how we use it. **The difference is intention.**',
      keyTakeaway: 'AI either amplifies inequity or helps interrupt it. Which one happens depends on intention.',
      referenceIds: [],
    },
    {
      id: 'data-driven-bias',
      title: 'Data-driven bias',
      contentMarkdown:
        'A model can only learn from the patients it has seen. **Groups missing from the data are invisible to the model.**\n\nIf a training set contains few patients with darker skin, few older adults, or few people from a particular region, the model has little to learn from about them. It may still produce confident outputs for those patients, but those outputs rest on patterns learned from other people.\n\nData can also be biased when the *measurements* are biased, for example a device that reads less accurately in some patients. The model then learns the error as if it were the truth.',
      keyTakeaway: 'Missing or mis-measured groups become blind spots the model cannot see.',
      referenceIds: ['norori-2021'],
    },
    {
      id: 'algorithmic-bias',
      title: 'Algorithmic bias and optimization targets',
      contentMarkdown:
        'Every model is trained to optimize something: a label, a target, a score. **The model amplifies whatever pattern dominates its training.**\n\nTwo common ways this goes wrong:\n\n- **The majority pattern wins.** A model tuned for overall accuracy can perform well on average and poorly for a smaller group.\n- **The target is a proxy.** If a model predicts something that is easy to measure (such as past healthcare spending) instead of what we care about (clinical need), it inherits every inequity in who gets care.\n\nModule 3 explores proxy targets in depth.',
      keyTakeaway: 'Ask what a model was trained to predict, and for whom it was tuned.',
      referenceIds: ['norori-2021'],
    },
    {
      id: 'human-bias',
      title: 'Human and institutional bias',
      contentMarkdown:
        'The third current is the hardest to detect: **the blind spots of whoever designs, labels, and deploys the model.**\n\n- Who decides which problem is worth solving?\n- Who labels the training data, and with what assumptions?\n- Who decides where the tool is deployed, and who is watching it afterwards?\n\nThe popular story treats AI bias as "just a data problem" with a technical fix. It is not. Data, algorithm and human bias are three currents in one river. Diverse teams and lived experience are irreplaceable for catching what the other two miss.',
      keyTakeaway: 'Bias is not only in the data. It is also in the people and institutions around the model.',
      pauseAndReflect: 'Think of a patient whose story first reached you secondhand. Which parts of the label you were given were observations, and which were someone’s interpretation?',
      referenceIds: ['norori-2021'],
    },
    {
      id: 'automation-bias',
      title: 'Automation bias and overreliance',
      contentMarkdown:
        'In 2020, Robert Williams was arrested in his driveway, in front of his family, after a facial recognition system matched his face to a blurry surveillance image. He was held for about 30 hours before release.\n\nPolice described the match as "just a lead." But the output became institutionally powerful: a possible match became suspicion, and suspicion became an arrest. In the six known U.S. wrongful-arrest cases from this technology cited in the lecture, every victim was Black.\n\n**The bias was not only in the model. The harm came when people trusted the output.** In healthcare, the same over-trust can decide who is prioritized, who is underdiagnosed, and whose risk is underestimated.',
      keyTakeaway: 'Treat AI output as a lead to verify, never as proof.',
      referenceIds: ['sky-news-2023'],
    },
    {
      id: 'representation-exercise',
      title: 'Try it: training-data representation',
      contentMarkdown:
        'Adjust how much of a training set comes from one group and watch what happens to the model’s accuracy for each group. This is an **illustrative simulation**, not a published result.',
      interactiveComponentId: 'representation-demo',
      referenceIds: [],
    },
    {
      id: 'summary',
      title: 'Summary',
      contentMarkdown:
        '- Bias enters AI through **three currents**: data-driven, algorithmic, and human.\n- Missing or mis-measured groups become blind spots.\n- Models amplify the dominant pattern and inherit the flaws of their targets.\n- **Automation bias** turns a model error into harm when people treat output as proof.\n\nBias is systemic and cumulative. There is no single fix, which is why the rest of this course looks at several.',
      keyTakeaway: 'Bias is systemic and cumulative, not simply a defective algorithm.',
      referenceIds: ['norori-2021'],
    },
  ],
}
