import type { LexiconEntry } from '../../types/schemas'

/**
 * Version-controlled language lexicon (build plan 8.3). Draft for faculty review.
 * Flags are review points, not evidence of bias.
 */
export const LEXICON_VERSION = '0.1.0'

const e = (
  id: string,
  phrase: string,
  variants: string[],
  category: string,
  explanation: string,
  alternativeSuggestions: string[],
  contextualConsiderations: string[] = [],
  referenceIds: string[] = [],
): LexiconEntry => ({ id, phrase, variants, category, explanation, contextualConsiderations, alternativeSuggestions, referenceIds, reviewStatus: 'draft' })

const letters = ['trix-psenka-2003']
const P = 'Personality emphasis'
const E = 'Effort emphasis'
const PO = 'Potential language'
const D = 'Doubt raisers'
const B = 'Behavioral labeling'
const U = 'Unsupported assumptions'

export const languageLexicon: LexiconEntry[] = [
  e('pleasant', 'pleasant', ['pleasant to work with'], P, 'Describes likability rather than performance. Personality words appear more often in evaluations of women and minority trainees.', ['Describe observable professional interactions, such as how they communicated with patients or the team.'], ['Fine in a social description; review when it replaces performance evidence.'], letters),
  e('quiet', 'quiet', ['soft-spoken', 'reserved'], P, 'A personality descriptor that can imply a deficit without evidence.', ['Clarify whether observed communication affected performance, and give a specific example.'], ['May be relevant if communication was assessed; say how.'], letters),
  e('agreeable', 'agreeable', ['easy to work with', 'nice', 'sweet', 'delightful', 'lovely'], P, 'Likability language that says little about competence.', ['Replace with specific contributions to patient care or teamwork.'], [], letters),
  e('caring', 'caring', ['compassionate', 'warm', 'nurturing'], P, 'Communal praise is valuable but can stand in for clinical skill, especially in letters for women.', ['Pair with concrete evidence of clinical reasoning or outcomes.'], ['Appropriate when supported by observed behaviors.'], letters),
  e('emotional', 'emotional', ['sensitive'], P, 'Can carry gendered connotations and imply instability.', ['Describe the specific situation and behavior observed.'], [], letters),
  e('hardworking', 'hardworking', ['hard working', 'hard-working', 'works hard'], E, 'Effort-focused language ("grindstone" words) appears more often in letters for women and can signal effort rather than ability.', ['Describe a specific accomplishment or demonstrated competency.'], ['Effort can be praised alongside, not instead of, achievement.'], letters),
  e('diligent', 'diligent', ['conscientious', 'meticulous', 'thorough', 'dedicated'], E, 'Effort words can be read as substitutes for ability.', ['State what the diligence produced, such as accuracy of notes or completed projects.'], [], letters),
  e('reliable', 'reliable', ['dependable', 'punctual'], E, 'Baseline professional expectations presented as praise can faintly damn.', ['Highlight distinguishing strengths with examples.'], [], letters),
  e('promising', 'promising', ['shows promise', 'great promise', 'shows potential', 'great potential', 'has potential'], PO, 'Potential-focused praise points to the future rather than documented achievement.', ['Document achievements that support this judgment.'], [], letters),
  e('despite', 'despite', ['in spite of', 'although she', 'although he', 'although they'], D, 'Doubt raisers introduce a negative frame even within praise.', ['Remove the contrast, or state the concern directly with evidence.'], [], letters),
  e('surprisingly', 'surprisingly', ['surprisingly well', 'unexpectedly', 'better than expected'], D, 'Implies low expectations of the person.', ['Describe the performance without reference to expectations.'], [], letters),
  e('articulate', 'articulate', ['well-spoken', 'well spoken'], D, 'Can imply surprise at competence, a pattern often directed at Black professionals.', ['Describe specific communication skills, such as clear case presentations.'], ['Context matters; review whether it would be said of every trainee.']),
  e('difficult', 'difficult', ['demanding', 'challenging patient', 'hostile', 'combative'], B, 'Labels the person rather than describing behavior; labels follow patients and shape future care.', ['Describe the specific behavior and its context, quoting the patient if relevant.']),
  e('noncompliant', 'noncompliant', ['non-compliant', 'nonadherent', 'non-adherent', 'refuses to follow'], B, 'Implies willful refusal and may hide barriers such as cost, access or side effects.', ['Describe what was or was not taken, and any reasons or barriers identified.']),
  e('aggressive', 'aggressive', ['angry', 'agitated', 'confrontational'], B, 'Behavioral labels can be applied unevenly across groups.', ['Describe specific words or actions observed.']),
  e('drug-seeking', 'drug-seeking', ['drug seeking', 'narcotic-seeking'], U, 'An assumption about motive that can lead to undertreated pain.', ['Document reported pain, function, and history objectively.']),
  e('unmotivated', 'unmotivated', ['lazy', 'unwilling', 'does not care'], U, 'An assumption about inner state that is rarely observable.', ['Describe observed behavior and ask about barriers.']),
  e('unreliable', 'unreliable historian', ['poor historian', 'unreliable'], U, 'Can reflect language or communication barriers rather than the patient.', ['Note interpreter use, communication barriers, or specific inconsistencies.']),
  e('claims', 'claims', ['claimed', 'insists', 'alleges', 'denies'], U, 'Words that cast doubt on the patient’s account.', ['Use "reports" or "states".'], ['"Denies" is standard in review of systems; review elsewhere.']),
]
