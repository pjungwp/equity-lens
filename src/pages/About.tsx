import type { ReactNode } from 'react'
import avatar from '../assets/avatar-320.webp'
import { APP_VERSION } from '../content'

// Structure mirrors the author's other MedEdLab apps (CARE-AI): what it is, who made it,
// how it was built, please know, your privacy, rights and use. Facts are copied from those apps.
function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="scroll-mt-28 border-t border-line pt-5">
      <h2 id={id ? `${id}-title` : undefined} className="mb-2 text-lg font-bold text-learn">
        {title}
      </h2>
      <div className="space-y-2 text-ink-muted">{children}</div>
    </section>
  )
}

const list = 'list-disc space-y-1.5 pl-5'

export default function About() {
  return (
    <article className="mx-auto max-w-[760px] space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-ink min-[600px]:text-[1.75rem]">About Equity Lens</h1>
        <p className="mt-2 text-ink-muted">
          <b className="text-ink">Equity Lens</b> is a free, interactive educational app on artificial intelligence, systemic bias and
          health equity. Learn how bias enters clinical AI, test yourself, and put four practical pillars into practice.
        </p>
      </header>

      <section aria-labelledby="author-title" className="flex items-center gap-4 rounded-(--radius-card) bg-header p-5 text-header-ink shadow-soft">
        <img src={avatar} alt="Illustrated portrait of Dr. Weiping Lin" width={320} height={320} decoding="async" className="size-20 shrink-0 rounded-full ring-2 ring-highlight min-[600px]:size-24" />
        <div className="min-w-0">
          <h2 id="author-title" className="text-xs font-bold tracking-[0.16em] text-highlight uppercase">
            Who made it
          </h2>
          <p className="mt-1 text-lg leading-snug font-bold">Weiping Lin, D.O., FACOG, FACOOG</p>
          <p className="text-sm text-header-muted">Obstetrician-gynecologist, Holy Name Medical Center, Teaneck, New Jersey</p>
          <p className="mt-2 text-sm">
            Questions or feedback:{' '}
            <a className="font-semibold text-highlight underline underline-offset-2" href="mailto:Wlin@holyname.org?subject=Equity%20Lens%20feedback">
              Wlin@holyname.org
            </a>
          </p>
        </div>
      </section>

      <Section title="Source presentation">
        <p>
          Adapted from “AI and Systemic Bias: From Bias Amplifier to Equity Tool,” presented at the 2026 National Medical Association
          meeting. A companion editorial is planned; it will appear under Article once published.
        </p>
      </Section>

      <Section title="How it was built">
        <p>
          Equity Lens was designed by Dr. Lin and built with AI assistance from Claude (Anthropic). All content is reviewed and revised by
          the author. The app does not connect to any AI service: AI buttons only create a prompt for you to copy into your own AI tool.
          Equity Lens is not affiliated with or endorsed by Anthropic.
        </p>
      </Section>

      <Section title="Please know">
        <ul className={list}>
          <li>For education only. Nothing here is medical advice, and it is not clinical decision support.</li>
          <li>Cases and simulations are fictional, illustrative models, not published clinical results.</li>
          <li>Flagged words are review points, not proof of bias.</li>
          <li>Content marked as a draft is awaiting faculty review.</li>
          <li>Do not enter real patient information.</li>
        </ul>
      </Section>

      <Section title="Your privacy" id="privacy">
        <ul className={list}>
          <li>No account is needed and nothing is sent to a server.</li>
          <li>Your progress and settings are saved only in this browser. You can erase them in Settings.</li>
          <li>There is no tracking or analytics.</li>
          <li>Prompts you copy to an outside AI service leave this app and follow that service's policies.</li>
        </ul>
      </Section>

      <Section title="Rights and use">
        <p>
          © 2026 Weiping Lin, D.O. All rights reserved. Equity Lens is free to use for education and other non-commercial purposes.
          Commercial use or reproduction is not permitted without written permission.
        </p>
        <p className="tabular text-sm">Version {APP_VERSION} (pre-release)</p>
      </Section>
    </article>
  )
}
