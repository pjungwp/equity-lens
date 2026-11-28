import { Card } from '../components/cards/Card'
import { PageHeader } from '../components/shared/PageHeader'
import { APP_VERSION } from '../content'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="About Equity Lens">
        A free, interactive educational app on artificial intelligence, systemic bias and health equity.
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-semibold text-ink">Source presentation</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Adapted from “AI and Systemic Bias: From Bias Amplifier to Equity Tool,” presented at the 2026 National
            Medical Association meeting. A companion editorial is planned; its link will appear here once published.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Author</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Weiping Lin, D.O.
            <br />
            Department of Obstetrics and Gynecology, Holy Name Medical Center, Teaneck, NJ
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Privacy</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
            <li>No account is needed and nothing is sent to a server.</li>
            <li>Your progress and settings are saved only in this browser. You can erase them in Settings.</li>
            <li>There is no tracking or analytics.</li>
            <li>Do not enter patient or identifiable learner information into any tool.</li>
            <li>Prompts you copy to an outside AI service leave this app and follow that service's policies.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Limitations</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-muted">
            <li>For education only. This is not clinical decision support.</li>
            <li>Simulations are illustrative models, not published clinical results.</li>
            <li>Flagged words are review points, not proof of bias.</li>
            <li>Content marked as a draft is awaiting faculty review.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Disclosures</h2>
          <p className="mt-2 text-sm text-ink-muted">
            AI tools were used for ideation and drafting support. All content is reviewed and revised by the author.
          </p>
        </Card>
        <Card>
          <h2 className="font-semibold text-ink">Version</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Version {APP_VERSION} (pre-release). Citation details will be added with the first published release.
          </p>
        </Card>
      </div>
    </>
  )
}
