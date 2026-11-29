import type { ReactNode } from 'react'
import avatar from '../assets/avatar-320.webp'
import { APP_VERSION } from '../content'

// Modeled on the author's Fetal Monitoring Simulator (pjungwp/linsfht) About panel:
// title and build line, who (photo, name, email), install as an app, rights and use, credits.
// Author facts are copied from that app and CARE-AI; nothing here is invented.
function Section({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="scroll-mt-28 border-t border-line pt-4">
      <h2 id={id ? `${id}-title` : undefined} className="mb-1.5 text-base font-bold text-learn">
        {title}
      </h2>
      <div className="space-y-2 text-ink-muted">{children}</div>
    </section>
  )
}

const list = 'list-disc space-y-1 pl-5'

export default function About() {
  return (
    <article className="mx-auto max-w-[760px] space-y-4">
      <header>
        <h1 className="text-2xl font-bold text-ink min-[600px]:text-[1.75rem]">About Equity Lens</h1>
        <p className="tabular text-sm text-ink-muted">Version {APP_VERSION} (pre-release)</p>
      </header>

      <section aria-label="Author" className="flex items-center gap-4 rounded-(--radius-card) bg-header p-4 text-header-ink shadow-soft">
        <img
          src={avatar}
          alt="Illustrated portrait of Dr. Weiping Lin"
          width={320}
          height={320}
          decoding="async"
          className="size-20 shrink-0 rounded-full ring-2 ring-highlight min-[600px]:size-24"
        />
        <div className="min-w-0">
          <p className="text-lg leading-snug font-bold">Weiping Lin, D.O., FACOG, FACOOG</p>
          <p className="text-sm text-header-muted">Obstetrician-gynecologist, Holy Name Medical Center, New Jersey</p>
          <a
            className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-highlight underline underline-offset-2"
            href="mailto:Wlin@holyname.org?subject=Equity%20Lens%20feedback"
          >
            Wlin@holyname.org
          </a>
        </div>
      </section>

      <p className="text-ink-muted">
        A free, interactive educational app on artificial intelligence, systemic bias and health equity. Adapted from “AI and Systemic
        Bias: From Bias Amplifier to Equity Tool,” presented at the 2026 National Medical Association meeting. A companion editorial is
        planned; it will appear under Article once published.
      </p>

      <Section title="Install as an app">
        <p>Installed, Equity Lens opens full-screen from your home screen or desktop. It still needs an internet connection.</p>
        <ol className="list-decimal space-y-1 pl-5">
          <li>
            <b className="text-ink">Chrome or Edge (Windows, Mac, Chromebook):</b> click the install icon at the right end of the address
            bar, or open the browser menu and choose <em>Install app</em>.
          </li>
          <li>
            <b className="text-ink">Android (Chrome):</b> open the menu (⋮) and choose <em>Install app</em> or <em>Add to Home screen</em>.
          </li>
          <li>
            <b className="text-ink">iPhone / iPad (Safari only):</b> tap Share, then <em>Add to Home Screen</em>.
          </li>
          <li>
            <b className="text-ink">Firefox:</b> desktop Firefox does not install web apps; Equity Lens still runs normally in a tab.
          </li>
        </ol>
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
        <p>© 2026 Weiping Lin, D.O., FACOG, FACOOG. All rights reserved.</p>
        <p>
          You are welcome to use and share Equity Lens for educational and non-commercial purposes with attribution. Commercial
          reproduction, resale, or redistribution is prohibited without written permission from the author. For educational use only, not
          for clinical care.
        </p>
      </Section>

      <Section title="Credits">
        <p>Developed with AI-assisted coding: Claude (Anthropic) and ChatGPT (OpenAI).</p>
        <p>
          The app does not connect to any AI service: AI buttons only create a prompt for you to copy into your own AI tool. Equity Lens is
          not affiliated with or endorsed by OpenAI or Anthropic.
        </p>
      </Section>
    </article>
  )
}
