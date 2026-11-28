import type { JSX } from 'react'
import type { ToolArea } from '../../content/curriculum'
import { templatesFor } from '../../content/prompts/templates'
import { MultilingualLibrary } from '../connect/MultilingualLibrary'
import { PlainLanguageChecker } from '../connect/PlainLanguageChecker'
import { TeachBackBuilder } from '../connect/TeachBackBuilder'
import { LanguageAuditor } from '../question/LanguageAuditor'
import { FactAssumption } from '../reflect/FactAssumption'
import { ReflectionTool } from '../reflect/ReflectionTool'
import { CaseBuilder } from '../teach/CaseBuilder'
import { McqChecklist } from '../teach/McqChecklist'
import { NarrativeAuditor } from '../teach/NarrativeAuditor'
import { PromptBuilderTool } from './PromptBuilderTool'
import { ByoAi } from '../bias-lab/ByoAi'
import { SamePatient } from '../bias-lab/SamePatient'
import { MeasurementSimulator, ProxySimulator, RepresentationSimulator } from '../bias-lab/Simulators'
import { ActionPlanner } from '../governance/ActionPlanner'
import { Checklist } from '../governance/Checklist'
import { Resources } from '../governance/Resources'
import { SubgroupGuide } from '../governance/SubgroupGuide'
import { VendorQuestions } from '../governance/VendorQuestions'
import { adoptionChecklist, monitoringChecklist } from '../../content/toolkit/governance'

export type ToolDef = { id: string; title: string; description: string; render: () => JSX.Element }

export const toolRegistry: Partial<Record<ToolArea['id'], ToolDef[]>> = {
  question: [
    { id: 'language-auditor', title: 'Language auditor', description: 'Highlight potentially biased, vague or stigmatizing words, with explanations and alternatives.', render: () => <LanguageAuditor /> },
    { id: 'evaluation-reviewer', title: 'Narrative evaluation reviewer', description: 'Review an evaluation or MSPE comment for language and check each competency has observed evidence.', render: () => <LanguageAuditor mode="evaluation" /> },
    { id: 'prompt-builder', title: 'Evaluation prompt builder', description: 'Build a structured prompt to audit an evaluation or letter with an external AI tool.', render: () => <PromptBuilderTool templates={templatesFor('question')} /> },
  ],
  reflect: [
    { id: 'reflection', title: 'Clinical reflection tool', description: 'Six guided questions to examine reasoning, plus a structural barriers checklist and neutral documentation templates.', render: () => <ReflectionTool /> },
    { id: 'fact-assumption', title: 'Fact versus assumption', description: 'Sort statements from synthetic scenarios into documented facts and assumptions.', render: () => <FactAssumption /> },
    { id: 'prompt-builder', title: 'Counterfactual prompt builder', description: 'Build a prompt that asks whether a plan would change if one characteristic changed.', render: () => <PromptBuilderTool templates={templatesFor('reflect')} /> },
  ],
  connect: [
    { id: 'plain-language', title: 'Readability and jargon checker', description: 'Estimate reading level, find medical jargon and draft plain-language substitutions.', render: () => <PlainLanguageChecker /> },
    { id: 'teach-back', title: 'Teach-back builder', description: 'Assemble teach-back questions for a patient conversation.', render: () => <TeachBackBuilder /> },
    { id: 'multilingual', title: 'Reviewed multilingual resources', description: 'Patient education materials released only after clinical and language review.', render: () => <MultilingualLibrary /> },
    { id: 'prompt-builder', title: 'Communication prompt builder', description: 'Build prompts for plain-language rewriting, multilingual drafts and teach-back.', render: () => <PromptBuilderTool templates={templatesFor('connect')} /> },
  ],
  teach: [
    { id: 'case-builder', title: 'Inclusive case builder', description: 'Generate synthetic case versions with locked clinical facts and independently set context.', render: () => <CaseBuilder /> },
    { id: 'representation', title: 'Representation auditor', description: 'Count how many teaching cases represent each patient group.', render: () => <NarrativeAuditor view="representation" /> },
    { id: 'narrative-auditor', title: 'Narrative association auditor', description: 'See which narratives (such as missed appointments or self-advocacy) are attached to which groups.', render: () => <NarrativeAuditor /> },
    { id: 'mcq-checklist', title: 'MCQ review checklist', description: 'Check a board-style question for unnecessary demographic cues.', render: () => <McqChecklist /> },
    { id: 'prompt-builder', title: 'Teaching prompt builder', description: 'Build prompts for inclusive case generation and item review.', render: () => <PromptBuilderTool templates={templatesFor('teach')} /> },
  ],
  'bias-lab': [
    { id: 'same-patient', title: 'Same Patient, Different Story', description: 'Identical clinical facts, different framing: the lecture’s documented demonstration, and how to isolate one variable.', render: () => <SamePatient /> },
    { id: 'representation', title: 'Representation simulator', description: 'See how a group’s share of training data changes model accuracy for that group.', render: () => <RepresentationSimulator /> },
    { id: 'hidden-proxy', title: 'Hidden proxy simulator', description: 'Two populations with identical need; watch what happens when an algorithm optimizes spending.', render: () => <ProxySimulator /> },
    { id: 'measurement', title: 'Measurement bias simulator', description: 'A device that reads high in one group, and the low readings it misses.', render: () => <MeasurementSimulator /> },
    { id: 'byo-ai', title: 'Bring Your Own AI experiment', description: 'Run two otherwise identical prompts in your own AI tool and compare the answers side by side.', render: () => <ByoAi /> },
  ],
  governance: [
    { id: 'adoption-checklist', title: 'AI adoption checklist', description: 'Identify documented safeguards, gaps and unknowns before your institution adopts an AI tool.', render: () => <Checklist title="AI adoption checklist" sections={adoptionChecklist} /> },
    { id: 'vendor-questions', title: 'Vendor evaluation questions', description: 'Prepare questions for an AI procurement meeting.', render: () => <VendorQuestions /> },
    { id: 'subgroup-guide', title: 'Subgroup evaluation guide', description: 'Compare sensitivity, specificity and predictive value between two patient groups.', render: () => <SubgroupGuide /> },
    { id: 'monitoring', title: 'Monitoring checklist', description: 'Examine how a tool will be watched after it goes live.', render: () => <Checklist title="Post-deployment monitoring checklist" sections={monitoringChecklist} /> },
    { id: 'action-plan', title: 'Personal action planner', description: 'Turn what you learned into commitments for this week, month and year.', render: () => <ActionPlanner /> },
    { id: 'resources', title: 'Organizations and resources', description: 'Groups shaping health AI standards and equity, and how to get involved.', render: () => <Resources /> },
    { id: 'prompt-builder', title: 'Governance prompt builder', description: 'Build prompts for vendor documentation review and adoption discussions.', render: () => <PromptBuilderTool templates={templatesFor('governance')} /> },
  ],
}
