import type { Metadata } from "next";
import Link from "next/link";
import { Archivo } from "next/font/google";
import HostIcon, { type HostIconName } from "@/components/landing/HostIcon";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import WaggleHero from "@/components/landing/WaggleHero";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import { WIBEE_SETUP_URL, BRAND, SITE, PRODUCT_NAME, COMPANY_NAME } from "@/lib/site";
import { canonicalFor } from "@/lib/url";
import "./home.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  title: { absolute: SITE.defaultTitle },
  description: SITE.defaultDescription,
  alternates: { canonical: canonicalFor("/") },
  openGraph: { title: SITE.defaultTitle, description: SITE.defaultDescription },
  twitter: { title: SITE.defaultTitle, description: SITE.defaultDescription },
};

const hosts: { name: string; icon: HostIconName; terminal?: boolean; type: string; guide: string }[] = [
  { name: "ChatGPT", icon: "chatgpt", type: "Chat app", guide: "ChatGPT setup guide" },
  { name: "Claude", icon: "claude", type: "Chat app", guide: "Claude setup guide" },
  { name: "Cursor", icon: "cursor", type: "Code editor", guide: "Cursor setup guide" },
  { name: "Claude Code", icon: "claude", terminal: true, type: "Coding agent", guide: "Claude Code setup guide" },
];

const stages = [
  ["now", "Available now", "Shared memory", "Decisions, reasons and progress, shared across ChatGPT, Claude, Cursor and Claude Code."],
  ["early", "Early access", "Goals and handoffs", "A goal tree your agents can follow, and agents passing work directly to each other."],
  ["next", "Next", "Team spaces", "People and their agents working on shared goals, with roles and permissions you set."],
  ["later", "Where we’re headed", "Any agent, any interface", "An independent layer any agent can join through APIs, SDKs and connectors. Many people and many AIs, working as one team."],
];

const steps = [
  ["Save the decision and its reason", "An agent in one connected app saves a short record: what was decided, why, and where things stand. Not the whole conversation."],
  ["Review it before it counts", "New records start as drafts. The agent you choose as reviewer can mark them reviewed, and you can open or edit any record in your account."],
  ["Continue in another app", "An agent in a different connected app looks up the record and picks up from there."],
];

const checks = [
  ["Draft or reviewed", "Every record says whether it is still a draft or has been reviewed."],
  ["Where it came from, and why", "See which app saved a record, the reason it was saved and how it changed over time."],
  ["Proof of every read and save", "Each memory call returns a receipt you can look up, so you can confirm what was read or saved."],
];

const controls = [
  ["Choose how to save", "Automatic, only when you ask, or paused. You can also keep topics out."],
  ["Decide which apps stay connected", "Let an app use your memory, and take that access away from your account at any time."],
  ["Short records, not transcripts", "Wibee keeps short notes from your agents rather than copying whole conversations."],
];

const faqs = [
  ["Is Wibee another chat app?", "No. It is shared memory for the AI apps you already use. You connect the apps and set permissions; their agents read and add context."],
  ["Will every app remember automatically?", "Each app has its own setup and permissions. Connecting an app does not guarantee that its agent will look up or save memory every time. Follow the app’s setup guide and check that a real memory call happens. A receipt shows that a call happened; it does not guarantee future recall or prove the memory itself is true."],
  ["What does “reviewed” mean?", "You choose one agent to review and organize what gets saved. New records start as drafts. A reviewed record has passed that check; it is still context to weigh against the current situation, not an unquestionable fact."],
  ["Where does my memory live?", "Wibee is cloud-hosted. The service stores and processes your memory and returns it to apps you authorize. It is not an on-device vault or a system where the operator is technically unable to read memory."],
  ["Can I change my mind?", "Yes. Open and edit your memory, see past versions, delete records, pause saving or disconnect an app from your account."],
];

export default function Page() {
  const schema = { "@context": "https://schema.org", "@type": "SoftwareApplication", name: PRODUCT_NAME, applicationCategory: "ProductivityApplication", operatingSystem: "Web", url: SITE.baseUrl, description: BRAND.product, provider: { "@type": "Organization", name: COMPANY_NAME, url: SITE.baseUrl } };
  return (
    <div className={`${archivo.variable} wh`}>
      <Nav tone="honey" />
      <main id="main-content">
        <section className="wh-hero wh-honey">
          <div className="wh-wrap">
            <div className="wh-hero-top">
              <h1><span>One memory.</span> <span>One goal.</span> <span>Every AI you work with.</span></h1>
              <div className="wh-hero-side">
                <p className="wh-lead">Wibee is the independent layer where your agents share what they know, work toward the same goals and hand work to each other. No single AI company owns it, so it works across all of them.</p>
                <div className="wh-actions">
                  <a className="wh-button" href={WIBEE_SETUP_URL}>Connect your first app</a>
                  <a className="wh-link" href="#how-it-works">See how it works</a>
                </div>
                <p className="wh-fine">Early access. Cloud-hosted. You can delete memories or disconnect an app at any time.</p>
              </div>
            </div>
            <WaggleHero />
          </div>
        </section>

        <section id="roadmap" className="wh-navy wh-band" aria-labelledby="roadmap-title">
          <div className="wh-wrap">
            <h2 id="roadmap-title">Where Wibee is going</h2>
            <p className="wh-intro">We start with the part every agent needs: a memory it can trust. Everything else is built on top of it.</p>
            <ol className="wh-stages">
              {stages.map(([key, status, title, body]) => (
                <li key={key} data-stage={key}><span className="wh-stage">{status}</span><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="how-it-works" className="wh-wax wh-band" aria-labelledby="how-title">
          <div className="wh-wrap">
            <h2 id="how-title">How a decision moves between apps</h2>
            <p className="wh-intro">Make one account and connect the apps you use. Each connected agent reads from and adds to the same memory.</p>
            <ol className="wh-steps">
              {steps.map(([title, body], i) => (
                <li key={title}><span className="wh-step-n" aria-hidden="true">{i + 1}</span><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="trust" className="wh-wax wh-band wh-band-tight" aria-labelledby="trust-title">
          <div className="wh-wrap wh-split">
            <div><h2 id="trust-title">Context you can check</h2><p className="wh-intro">Each record carries enough for the next agent, and for you, to judge whether it still applies.</p></div>
            <dl className="wh-rules">
              {checks.map(([title, body]) => (<div key={title}><dt>{title}</dt><dd>{body}</dd></div>))}
            </dl>
          </div>
        </section>

        <section id="connections" className="wh-honey wh-band" aria-labelledby="connections-title">
          <div className="wh-wrap">
            <h2 id="connections-title">Works with the apps you already use</h2>
            <p className="wh-intro">Each app connects a little differently. Open its guide for the current steps.</p>
            <ul className="wh-hosts">
              {hosts.map((host) => (
                <li key={host.name}>
                  <a href={WIBEE_SETUP_URL} aria-label={host.guide}>
                    <span className="wh-host-icon"><HostIcon icon={host.icon} terminal={host.terminal} size={34} /></span>
                    <span className="wh-host-name">{host.name}</span>
                    <span className="wh-host-type">{host.type}</span>
                    <span className="wh-host-go">Setup guide <ArrowUpRight size={18} aria-hidden="true" /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="controls" className="wh-navy wh-band" aria-labelledby="controls-title">
          <div className="wh-wrap wh-split">
            <div>
              <h2 id="controls-title">You decide what stays</h2>
              <p className="wh-intro">See what is stored, edit what has changed and delete what you no longer need.</p>
              <a className="wh-button wh-button-honey" href="https://wibee.wiserbond.com/account">Open your memory</a>
            </div>
            <dl className="wh-rules">
              {controls.map(([title, body]) => (<div key={title}><dt>{title}</dt><dd>{body}</dd></div>))}
            </dl>
          </div>
        </section>

        <section id="questions" className="wh-wax wh-band" aria-labelledby="faq-title">
          <div className="wh-wrap wh-split">
            <h2 id="faq-title">Questions</h2>
            <div className="wh-faq">
              {faqs.map(([q, a]) => (
                <details key={q}><summary>{q}<ChevronDown size={22} aria-hidden="true" /></summary><p>{a}</p></details>
              ))}
            </div>
          </div>
        </section>

        <section className="wh-wax wh-agents" aria-labelledby="for-agents">
          <div className="wh-wrap">
            <h2 id="for-agents">Building an agent?</h2>
            <p>The agent guide covers the tools, record states, how sources are handled and what a receipt does and does not prove.</p>
            <div className="wh-agent-links">
              <Link className="wh-link" href="/agents">Agent guide</Link>
              <Link className="wh-link" href="/llms.txt">llms.txt</Link>
              <Link className="wh-link" href="/agent.json">agent.json</Link>
            </div>
          </div>
        </section>

        <section className="wh-honey wh-close" aria-labelledby="close-title">
          <div className="wh-wrap">
            <h2 id="close-title"><span>Today, shared memory.</span> <span>Next, people and agents working as one.</span></h2>
            <div className="wh-actions">
              <a className="wh-button" href={WIBEE_SETUP_URL}>Connect your first app</a>
              <span className="wh-fine">Start with one app. Add another when you need it.</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
