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

/** `steps`: two or three short how-to lines shown under the tool title. */
export type ToolDef = { id: string; title: string; description: string; steps: string[]; render: () => JSX.Element }

export const toolRegistry: Partial<Record<ToolArea['id'], ToolDef[]>> = {
  question: [
    { id: 'language-auditor', steps: ['Paste de-identified text, such as a note or letter.', 'Tap each highlighted word to see why and an alternative.', 'Edit your revised text, then copy or download it.'], title: 'Language auditor', description: 'Highlight potentially biased, vague or stigmatizing words, with explanations and alternatives.', render: () => <LanguageAuditor /> },
    { id: 'evaluation-reviewer', steps: ['Paste a de-identified evaluation or MSPE comment.', 'Review flagged words, then check each competency has observed evidence.', 'Revise and copy, or download the review.'], title: 'Narrative evaluation reviewer', description: 'Review an evaluation or MSPE comment for language and check each competency has observed evidence.', render: () => <LanguageAuditor mode="evaluation" /> },
    { id: 'prompt-builder', steps: ['Pick a template and fill in the fields.', 'Tap Copy prompt and paste it into your own AI tool.', 'Check every answer against the evidence before using it.'], title: 'Evaluation prompt builder', description: 'Build a structured prompt to audit an evaluation or letter with an external AI tool.', render: () => <PromptBuilderTool templates={templatesFor('question')} /> },
  ],
  reflect: [
    { id: 'reflection', steps: ['Pick a scenario, or write a brief de-identified one.', 'Work through the six questions in order.', 'Use the barriers checklist and neutral templates, then copy your reflection.'], title: 'Clinical reflection tool', description: 'Six guided questions to examine reasoning, plus a structural barriers checklist and neutral documentation templates.', render: () => <ReflectionTool /> },
    { id: 'fact-assumption', steps: ['Read each statement from the scenario.', 'Classify it as a documented fact or an assumption.', 'Check the explanation after each answer.'], title: 'Fact versus assumption', description: 'Sort statements from synthetic scenarios into documented facts and assumptions.', render: () => <FactAssumption /> },
    { id: 'prompt-builder', steps: ['Pick a template and fill in the fields.', 'Tap Copy prompt and paste it into your own AI tool.', 'Check every answer against the evidence before using it.'], title: 'Counterfactual prompt builder', description: 'Build a prompt that asks whether a plan would change if one characteristic changed.', render: () => <PromptBuilderTool templates={templatesFor('reflect')} /> },
  ],
  connect: [
    { id: 'plain-language', steps: ['Paste English patient-facing text.', 'Check grade level and words per sentence; aim lower.', 'Swap flagged jargon for the plain alternatives, then copy the draft.'], title: 'Readability and jargon checker', description: 'Estimate reading level, find medical jargon and draft plain-language substitutions.', render: () => <PlainLanguageChecker /> },
    { id: 'teach-back', steps: ['Enter the topic of the conversation.', 'Choose starter questions and add your own.', 'Copy the questions to use with the patient.'], title: 'Teach-back builder', description: 'Assemble teach-back questions for a patient conversation.', render: () => <TeachBackBuilder /> },
    { id: 'multilingual', steps: ['Check which topics have reviewed materials in each language.', 'For anything else, choose a language and paste English text.', 'Copy the prompt; a qualified interpreter must review the result.'], title: 'Reviewed multilingual resources', description: 'Patient education materials released only after clinical and language review.', render: () => <MultilingualLibrary /> },
    { id: 'prompt-builder', steps: ['Pick a template and fill in the fields.', 'Tap Copy prompt and paste it into your own AI tool.', 'Check every answer against the evidence before using it.'], title: 'Communication prompt builder', description: 'Build prompts for plain-language rewriting, multilingual drafts and teach-back.', render: () => <PromptBuilderTool templates={templatesFor('connect')} /> },
  ],
  teach: [
    { id: 'case-builder', steps: ['Choose a case template; the clinical facts stay locked.', 'Set patient characteristics, or create one version for every option.', 'Compare versions, then download as text or JSON.'], title: 'Inclusive case builder', description: 'Generate synthetic case versions with locked clinical facts and independently set context.', render: () => <CaseBuilder /> },
    { id: 'representation', steps: ['Add your teaching cases and tag each patient\'s group.', 'See how many cases represent each group.', 'Fill the gaps before the course runs.'], title: 'Representation auditor', description: 'Count how many teaching cases represent each patient group.', render: () => <NarrativeAuditor view="representation" /> },
    { id: 'narrative-auditor', steps: ['Add each case with its patient group.', 'Tag narratives such as missed appointments or self-advocacy.', 'Compare narratives by group to spot patterns, then download CSV.'], title: 'Narrative association auditor', description: 'See which narratives (such as missed appointments or self-advocacy) are attached to which groups.', render: () => <NarrativeAuditor /> },
    { id: 'mcq-checklist', steps: ['Paste the question stem and options (optional).', 'Work through each checklist item.', 'Copy the review for the item writer.'], title: 'MCQ review checklist', description: 'Check a board-style question for unnecessary demographic cues.', render: () => <McqChecklist /> },
    { id: 'prompt-builder', steps: ['Pick a template and fill in the fields.', 'Tap Copy prompt and paste it into your own AI tool.', 'Check every answer against the evidence before using it.'], title: 'Teaching prompt builder', description: 'Build prompts for inclusive case generation and item review.', render: () => <PromptBuilderTool templates={templatesFor('teach')} /> },
  ],
}
