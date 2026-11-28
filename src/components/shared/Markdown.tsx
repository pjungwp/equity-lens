import { Fragment, type ReactNode } from 'react'

/**
 * Minimal, safe Markdown renderer for curriculum text. Supports paragraphs,
 * "- " bullet lists, "1. " numbered lists, "> " quotes, **bold** and *italic*.
 * It never injects HTML, so content files cannot introduce markup or scripts.
 */
export function Markdown({ source, className = '' }: { source: string; className?: string }) {
  const blocks = source.trim().split(/\n{2,}/)
  return (
    <div className={`space-y-4 leading-relaxed ${className}`}>
      {blocks.map((block, i) => renderBlock(block, i))}
    </div>
  )
}

function renderBlock(block: string, key: number): ReactNode {
  const lines = block.split('\n')
  if (lines.every((l) => l.startsWith('- '))) {
    return (
      <ul key={key} className="list-disc space-y-1.5 pl-6">
        {lines.map((l, i) => (
          <li key={i}>{inline(l.slice(2))}</li>
        ))}
      </ul>
    )
  }
  if (lines.every((l) => /^\d+\. /.test(l))) {
    return (
      <ol key={key} className="list-decimal space-y-1.5 pl-6">
        {lines.map((l, i) => (
          <li key={i}>{inline(l.replace(/^\d+\. /, ''))}</li>
        ))}
      </ol>
    )
  }
  if (lines.every((l) => l.startsWith('> '))) {
    return (
      <blockquote key={key} className="rounded-r-xl border-l-4 border-learn bg-learn-soft px-4 py-3 italic">
        {inline(lines.map((l) => l.slice(2)).join(' '))}
      </blockquote>
    )
  }
  return <p key={key}>{inline(lines.join(' '))}</p>
}

export function inline(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>
    return <Fragment key={i}>{part}</Fragment>
  })
}
