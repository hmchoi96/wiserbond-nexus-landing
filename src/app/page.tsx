import type { Metadata } from "next";
import Link from "next/link";
import HostIcon, { type HostIconName } from "@/components/landing/HostIcon";
import { ArrowUpRight, ArrowRight, GitBranch, Fingerprint, ReceiptText, ShieldCheck, KeyRound, Trash2 } from "lucide-react";
import MemoryPreview from "@/components/landing/MemoryPreview";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { WIBEE_SETUP_URL, BRAND, SITE, PRODUCT_NAME, COMPANY_NAME } from "@/lib/site";
import { canonicalFor } from "@/lib/url";
import "./v2.css";

export const metadata: Metadata = {
  title: { absolute: SITE.defaultTitle }, description: SITE.defaultDescription,
  alternates: { canonical: canonicalFor("/") },
  openGraph: { title: SITE.defaultTitle, description: SITE.defaultDescription },
  twitter: { title: SITE.defaultTitle, description: SITE.defaultDescription },
};
const hosts: { name: string; icon: HostIconName; terminal?: boolean; type: string; guide: string }[] = [
  { name: "ChatGPT", icon: "chatgpt", type: "Chat app", guide: "Connect ChatGPT" },
  { name: "Claude", icon: "claude", type: "Chat app", guide: "Connect Claude" },
  { name: "Cursor", icon: "cursor", type: "Code editor", guide: "Connect Cursor" },
  { name: "Claude Code", icon: "claude", terminal: true, type: "Coding agent", guide: "Connect Claude Code" },
];
export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: PRODUCT_NAME, applicationCategory: "ProductivityApplication", operatingSystem: "Web", url: SITE.baseUrl, description: BRAND.product, provider: { "@type": "Organization", name: COMPANY_NAME, url: SITE.baseUrl } };
  return <>
    <Nav />
    <main id="main-content" className="v2-main">
      <section className="v2-hero v2-wrap">
        <div>
          <h1><span className="wibee-h1-line">One memory.</span> <span className="wibee-h1-line">One goal.</span> <span className="wibee-h1-line">Every AI you work with.</span></h1>
          <p className="v2-lead">Wibee is the independent layer where your agents share what they know, work toward the same goals and hand work to each other. It isn’t owned by any one AI company, so it works across them.</p>
          <div className="v2-actions">
            <a className="v2-button" href={WIBEE_SETUP_URL}>Connect your first app <ArrowUpRight size={18} aria-hidden="true" /></a>
            <a className="v2-text-link" href="#how-it-works">See how it works <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
          <ul className="wibee-trust" aria-label="Memory controls">
            <li><KeyRound size={15} aria-hidden="true" />Revoke app access</li>
            <li><Trash2 size={15} aria-hidden="true" />Delete memories</li>
            <li><ShieldCheck size={15} aria-hidden="true" />Choose what to save</li>
          </ul>
          <p className="v2-caption wibee-hero-note">Early access. Cloud-hosted service.</p>
        </div>
        <MemoryPreview />
      </section>

      <section id="roadmap" className="v2-wrap v2-section wibee-roadmap" aria-labelledby="roadmap-title">
        <div className="wibee-heading-stack"><h2 id="roadmap-title">Where Wibee is going</h2><p>We start with the part every agent needs: a memory it can trust. Everything else is built on top of it.</p></div>
        <ol className="wibee-roadmap-list">
          {[
            ["now", "Available now", "Shared memory", "Decisions, reasons and progress, shared across ChatGPT, Claude, Cursor and Claude Code."],
            ["early", "Early access", "Goals and handoffs", "A goal tree your agents can follow, and agents passing work directly to each other."],
            ["next", "Next", "Team spaces", "People and their agents working on shared goals, with roles and permissions you set."],
            ["later", "Where we’re headed", "Any agent, any interface", "An independent layer any agent can join through APIs, SDKs and connectors. Many people and many AIs, working as one team."],
          ].map(([key, status, title, body]) => <li key={key} data-stage={key}><span className="wibee-stage">{status}</span><h3>{title}</h3><p>{body}</p></li>)}
        </ol>
      </section>

      <section id="how-it-works" className="wibee-flow-section">
        <div className="v2-wrap v2-section">
          <div className="wibee-heading-stack"><h2>How a decision moves between apps</h2><p>Start with one account and connect the apps you use. Each connected agent reads from and adds to the same memory.</p></div>
          <ol className="v2-steps">
            {[
              ["1", "Save the decision and its reason", "An agent in one connected app saves a short record: what was decided, why, and where things stand. Not the whole conversation."],
              ["2", "Review it before it settles", "New records start as temporary. The agent you choose as reviewer can mark them reviewed, and you can inspect or edit any record in your account."],
              ["3", "Continue in another app", "An agent in a different connected app looks up the record and picks up from there."],
            ].map(([n,t,b])=><li key={n}><span aria-hidden="true">{n}</span><h3>{t}</h3><p>{b}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="trust" className="v2-wrap v2-section">
        <div className="wibee-heading-stack"><h2>Context you can check</h2><p>Each record carries enough for the next agent, and for you, to judge whether it still applies.</p></div>
        <ul className="wibee-proof-list">
          {[
            [GitBranch, "Draft or reviewed", "Every record shows whether it is still a temporary draft or has been reviewed."],
            [Fingerprint, "Source and reason", "See where a record came from, why it was saved and how it changed across revisions."],
            [ReceiptText, "A receipt for each call", "Every memory tool call returns a receipt, so you can confirm what was read or saved."],
          ].map(([Icon, title, body]) => {const I = Icon as typeof GitBranch; return <li key={title as string}><I size={22} aria-hidden="true" /><div><h3>{title as string}</h3><p>{body as string}</p></div></li>;})}
        </ul>
      </section>

      <section id="connections" className="v2-wrap v2-section wibee-ruled">
        <div className="v2-section-heading"><h2>Works with the apps you already use</h2><p>Each app connects a little differently. Pick one to see its current setup steps.</p></div>
        <div className="v2-hosts">
          {hosts.map(host=><a key={host.name} href={WIBEE_SETUP_URL} className="wibee-host-card" aria-label={host.guide}>
            <div className="wibee-host-top"><HostIcon icon={host.icon} terminal={host.terminal} size={36} /><span>{host.type}</span></div>
            <h3>{host.name}</h3><span className="wibee-host-link">Connection guide <ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>)}
        </div>
      </section>

      <section id="controls" className="wibee-control-section">
        <div className="v2-wrap v2-section wibee-control-grid">
          <div><ShieldCheck size={30} aria-hidden="true" /><h2>You decide what stays</h2><p className="v2-agent-copy">Review what is stored, edit what has changed and forget what you no longer need.</p><a className="v2-text-link" href="https://wibee.wiserbond.com/account">Open your memory <ArrowUpRight size={17} aria-hidden="true" /></a></div>
          <div className="wibee-control-list"><div><strong>Choose how to save</strong><p>Automatic, on request, or paused. You can also exclude topics.</p></div><div><strong>Decide who stays connected</strong><p>Authorize an app to use your memory. Revoke its access from your account.</p></div><div><strong>Short records, not transcripts</strong><p>Wibee stores compact contributions from your agents rather than copying whole conversations.</p></div></div>
        </div>
      </section>

      <section id="questions" className="v2-wrap v2-section v2-faq">
        <h2>Questions</h2>
        <div className="v2-faq-list">
          <details><summary>Is Wibee another chat app?</summary><p>No. It is shared memory for the agents you already use. A person connects the apps and manages permissions; the connected agents read and contribute context.</p></details>
          <details><summary>Will every app remember automatically?</summary><p>Each app has its own setup and permissions. Connecting an app does not guarantee that its agent will recall or save memory on every turn. Follow the app’s setup guide and verify a real memory call. A receipt shows that a call happened; it does not guarantee future recall or prove the memory itself is true.</p></details>
          <details><summary>What does “reviewed” mean?</summary><p>You choose a primary agent to review and organize contributions. New contributions start as temporary. Reviewed memory has passed that review; it is still context to check against the current situation, not an unquestionable fact.</p></details>
          <details><summary>Where does my memory live?</summary><p>Wibee is cloud-hosted. The service stores and processes your memory and returns it to apps you authorize. It is not an on-device vault or a system where the operator is technically unable to read memory.</p></details>
          <details><summary>Can I change my mind?</summary><p>Yes. Inspect and edit your memory, view revisions, forget records, pause capture or revoke a connected app from your account.</p></details>
        </div>
      </section>

      <section className="v2-wrap v2-agent-intro wibee-ruled" aria-labelledby="for-agents">
        <h2 id="for-agents">For agents and the people who build them</h2>
        <div><p>The agent guide covers the tools, memory states, how sources are handled, and what a receipt does and does not prove.</p><div className="v2-agent-links"><Link className="v2-text-link" href="/agents">Agent guide <ArrowRight size={16} aria-hidden="true" /></Link><Link className="v2-text-link" href="/llms.txt">llms.txt <ArrowUpRight size={15} aria-hidden="true" /></Link><Link className="v2-text-link" href="/agent.json">Discovery JSON <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
      </section>
      <section className="v2-wrap v2-cta">
        <h2>Today, shared memory.<br />Next, people and agents working as one.</h2>
        <a className="v2-button" href={WIBEE_SETUP_URL}>Connect your first app <ArrowUpRight size={18} aria-hidden="true" /></a>
        <p className="v2-caption">Start with one app. Add another when you need it.</p>
      </section>
    </main>
    <Footer />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
  </>;
}
