import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/shared/PageHeader'

/** Placeholder until the companion editorial is published. No text is invented here. */
export default function Article() {
  return (
    <>
      <PageHeader title="Article" />
      <div className="max-w-[70ch] rounded-(--radius-card) border border-line bg-surface-raised p-6">
        <FileText className="size-6 text-primary" aria-hidden="true" />
        <p className="mt-3 font-semibold text-ink">Companion editorial: in preparation</p>
        <p className="mt-1 text-sm text-ink-muted">
          The article accompanying “AI and Systemic Bias: From Bias Amplifier to Equity Tool” will be available here to read and
          download once it is published.
        </p>
        <p className="mt-4 text-sm">
          <Link to="/evidence" className="font-medium text-primary underline underline-offset-2">
            See the lecture references
          </Link>
        </p>
      </div>
    </>
  )
}
