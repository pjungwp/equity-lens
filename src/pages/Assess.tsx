import { Card } from '../components/cards/Card'
import { InDevelopment, SafetyNote } from '../components/shared/Notice'
import { PageHeader } from '../components/shared/PageHeader'
import { assessmentOutline } from '../content'

export default function Assess() {
  return (
    <>
      <PageHeader eyebrow="Stage 02" title="Assess">
        Formative multiple-choice questions with an explanation for every answer option.
      </PageHeader>
      <div className="space-y-4">
        <InDevelopment phase={assessmentOutline.phase} />
        <Card>
          <h2 className="font-semibold text-ink">What this section will include</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-muted">
            {assessmentOutline.parts.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </Card>
        <SafetyNote>
          Scores are for your own learning and stay in this browser. They are not a certification of AI competence or a
          validated measure of bias awareness.
        </SafetyNote>
      </div>
    </>
  )
}
