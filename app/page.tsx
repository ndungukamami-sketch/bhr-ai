import type { ReactNode } from "react";
import HeroStage from "@/components/HeroStage";
import { Logo } from "@/components/Mark";

const WHATSAPP_URL = "https://wa.me/254721287760";
const EMAIL = "ndungukamami@gmail.com";
const whatsappWith = (text: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
const RATE_CARD_URL = whatsappWith("Hi Mark, please send me the rate card for AI video ads.");
const DASHBOARD_URL = whatsappWith("Hi Mark, we need a dashboard for our reporting.");
const LINKEDIN_URL = "https://www.linkedin.com/in/ndungu-kamami-automation";
const GITHUB_URL = "https://github.com/ndungukamami-sketch";

type Project = {
  id: string;
  name: string;
  line: string;
  body: string;
  link: { href: string; label: string };
  /** Which side the words sit on, and whether they are dark or light. */
  side: "left" | "right";
  tone: "ink" | "white";
  /** Screenshots in public/work. Sites use -d and -m, the app uses two phone screens. */
  shots: { kind: "site" | "app"; alt: string };
};

const projects: Project[] = [
  {
    id: "arctos",
    name: "Arctos",
    line: "A review of Kenya’s foreign agreements.",
    body: "Our own publication, with more than fifteen briefs out. It reads the agreements that bind Kenya against the constitution and the record, with an AI monitor that finds and scores the developments worth a brief.",
    link: { href: "https://www.arctos.africa", label: "Read Arctos" },
    side: "right",
    tone: "ink",
    shots: { kind: "site", alt: "Arctos home page" },
  },
  {
    id: "ironhold",
    name: "Ironhold",
    line: "A discipline tracker, built for one purpose.",
    body: "Our own app, live on Google Play. A streak that runs to the second, 17 milestones from day 1 to day 300, and a Panic button for when an urge hits. No account, and everything stays encrypted on the phone.",
    link: {
      href: "https://play.google.com/store/apps/details?id=com.markko.ironhold",
      label: "Get it on Google Play",
    },
    side: "left",
    tone: "white",
    shots: {
      kind: "app",
      alt: "Ironhold home screen with a three day streak, and the Panic screen with box breathing, pushups and cold exposure",
    },
  },
  {
    id: "tan",
    name: "TAN Property",
    line: "Six Nairobi developments, each with its own page.",
    body: "A marketing website for a Nairobi property firm, with enquiries by phone, WhatsApp and email.",
    link: { href: "https://tanproperty.com/", label: "Visit tanproperty.com" },
    side: "left",
    tone: "ink",
    shots: { kind: "site", alt: "TAN Property home page" },
  },
  {
    id: "dreamfort",
    name: "Dreamfort Realtors",
    line: "A home in Kenya, bought from anywhere.",
    body: "Built for Kenyans abroad: a mortgage calculator, a converter to shillings, Nairobi time beside their own, and guided video tours.",
    link: { href: "https://dreamfortgroup.com/", label: "Visit dreamfortgroup.com" },
    side: "right",
    tone: "white",
    shots: { kind: "site", alt: "Dreamfort Realtors home page" },
  },
  {
    id: "gap",
    name: "G.A.P on Everything Dogs",
    line: "Training, K9, grooming and a dog motel.",
    body: "A page for every service and seven locations, with WhatsApp one tap away on each.",
    link: { href: "https://gapondogs.com/", label: "Visit gapondogs.com" },
    side: "right",
    tone: "ink",
    shots: { kind: "site", alt: "G.A.P on Everything Dogs home page" },
  },
  {
    id: "sacco",
    name: "SACCO credit scoring",
    line: "A loan score that explains itself.",
    body: "A working demo. Change an application and it returns a score, a recommendation and its reasons in plain English. It is trained on synthetic data, and a person makes every final decision.",
    link: {
      href: "https://ndungukamami-sketch.github.io/loan-scoring-demo/",
      label: "Try the demo",
    },
    side: "left",
    tone: "white",
    shots: { kind: "site", alt: "SACCO credit scoring demo" },
  },
];

const tools = [
  {
    name: "Gmail MCP Server",
    body: "Gives AI agents controlled access to email, with OAuth 2.0 and encrypted token storage. In daily use.",
    stack: "Python, FastAPI, MCP",
  },
  {
    name: "AI Automation Audit Agent",
    body: "Reads an organisation’s documents and SOPs, analyses its processes, and writes a report with workflow blueprints ready to import into Make.com.",
    stack: "FastAPI, Streamlit, LangChain, ChromaDB, Docker",
  },
  {
    name: "RoloDex",
    body: "A contact organiser that encrypts sensitive details field by field.",
    stack: "FastAPI, PostgreSQL, Redis, Next.js",
  },
];

const services: { title: string; body: string; tools?: string; more?: [string, string] }[] = [
  {
    title: "Agents and MCP integrations",
    body: "Custom agents that read your inbox, query your databases, draft your documents, and act inside the tools you already use. They extend your stack rather than replace it.",
    tools: "Workflow automation in n8n, Make.com and Airtable",
  },
  {
    title: "Automation audits",
    body: "We read your documents and procedures, look at how the work really runs, and hand you a report on what is worth automating first, with blueprints ready to build.",
  },
  {
    title: "RAG pipelines",
    body: "Systems that ground every answer in your documents, your contracts and your institutional knowledge. Answers your team can verify, with sources attached.",
  },
  {
    title: "Fine tuned models",
    body: "Off the shelf models are generalists. We adapt open and proprietary models to your domain, your voice and your data, so the output sounds like your team wrote it.",
  },
  {
    title: "AI video ads",
    body: "Short ads for social and digital, scripted and generated end to end, from KES\u00a012,000 per spot.",
    more: ["#ads", "See video ads"],
  },
  {
    title: "Dashboards",
    body: "Reporting and evaluation dashboards built from the forms and spreadsheets your team already fills in.",
    more: ["#dashboards", "See dashboards"],
  },
  {
    title: "Web platforms",
    body: "Marketing sites and internal tools, shipped end to end with payments wired in.",
    tools: "Payments through M-Pesa Daraja, Stripe and Paystack",
  },
  {
    title: "Mobile apps",
    body: "Consumer apps, taken from the first idea to the store. Our own, Ironhold, is live on Google Play.",
    more: ["#ironhold", "See Ironhold"],
  },
];

const steps = [
  {
    title: "Discover",
    fact: "A short paid sprint",
    body: "We map your workflows, find the highest leverage problem, and write a scope you can take to any builder.",
  },
  {
    title: "Build",
    fact: "Two to six week cycles",
    body: "Working software, not multi quarter projects. You see progress weekly and own the code at every stage.",
  },
  {
    title: "Deploy",
    fact: "Retainer or handover",
    body: "Hardening, monitoring and handover. We stay on to maintain it, or hand the keys to your team.",
  },
];

/** Where each sculpture stands on the wide hero, as percentages of the picture. */
const sculptures = [
  { id: "arctos", name: "Arctos", left: 2, bottom: 15.5, width: 18, height: 33 },
  { id: "dreamfort", name: "Dreamfort Realtors", left: 24.5, bottom: 15.5, width: 19, height: 33 },
  { id: "tan", name: "TAN Property", left: 45, bottom: 15.5, width: 18, height: 60 },
  { id: "ironhold", name: "Ironhold", left: 64.5, bottom: 15, width: 15, height: 29 },
  { id: "gap", name: "G.A.P on Everything Dogs", left: 81, bottom: 15.5, width: 15, height: 32 },
];

function ExternalLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** A full colour scene: the wide render behind the words, or above them on phones. */
function Scene({ id }: { id: string }) {
  return (
    <picture className="scene">
      <source media="(max-width: 899px)" srcSet={`/silk/${id}-m.webp`} />
      <img src={`/silk/${id}.webp`} alt="" loading="lazy" decoding="async" />
    </picture>
  );
}

function Shots({ id, shots }: { id: string; shots: Project["shots"] }) {
  if (shots.kind === "app") {
    return (
      <div className="phones" role="img" aria-label={shots.alt}>
        <img src={`/work/${id}-a.webp`} alt="" loading="lazy" width={720} height={1530} />
        <img src={`/work/${id}-b.webp`} alt="" loading="lazy" width={720} height={1530} />
      </div>
    );
  }
  return (
    <div className="shots">
      <img src={`/work/${id}-d.webp`} alt={shots.alt} loading="lazy" width={1600} height={1000} />
      <img src={`/work/${id}-m.webp`} alt="" loading="lazy" width={640} height={1385} />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>

      <header className="site-header">
        <Logo href="#top" label="BHR AI, top of page" />
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#dashboards">Dashboards</a>
          <a href="#ads">Video ads</a>
          <a href="#about">About</a>
          <ExternalLink href={WHATSAPP_URL} className="btn">
            WhatsApp us
          </ExternalLink>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero">
          <HeroStage />
          <h1>
            <span>AI systems,</span> <span>built to fit.</span>
          </h1>
          <div className="sculptures">
            {sculptures.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                style={{
                  left: `${s.left}%`,
                  bottom: `${s.bottom}%`,
                  width: `${s.width}%`,
                  height: `${s.height}%`,
                }}
              >
                <span>{s.name}</span>
              </a>
            ))}
          </div>
          <div className="hero-foot">
            <p>
              Agents, models, websites and apps, cut to the way your team already works. Made in
              Nairobi.
            </p>
            <a href="#work" className="btn">
              See the work
            </a>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="intro">
            <h2 id="work-title">Every shape under the silk is something we built.</h2>
            <p>Lift it and there is a live product underneath.</p>
          </div>

          {projects.map((p) => (
            <article
              key={p.id}
              id={p.id}
              className={`world words-${p.side} tone-${p.tone}`}
              aria-labelledby={`${p.id}-title`}
            >
              <Scene id={p.id} />
              <div className="words">
                <h3 id={`${p.id}-title`}>{p.name}</h3>
                <p className="line">{p.line}</p>
                <Shots id={p.id} shots={p.shots} />
                <p className="body">{p.body}</p>
                <ExternalLink href={p.link.href} className="btn">
                  {p.link.label}
                </ExternalLink>
              </div>
            </article>
          ))}
        </section>

        <div className="plain">
          <section id="services" aria-labelledby="services-title">
            <h2 id="services-title">What we build.</h2>
            <p className="statement">
              Most AI deployments fail because they were never built for the work. We build systems
              that match how your team actually operates, then maintain them as the work evolves.
            </p>
            <ul className="services">
              {services.map((s) => (
                <li key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  {s.tools && <p className="note">{s.tools}</p>}
                  {s.more && (
                    <p className="links">
                      <a href={s.more[0]}>{s.more[1]}</a>
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="process-title">
            <h2 id="process-title">How we fit it.</h2>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <img
                    src={`/silk/step-${i + 1}.webp`}
                    alt=""
                    loading="lazy"
                    width={900}
                    height={900}
                  />
                  <h3>
                    {i + 1}. {s.title}
                  </h3>
                  <p className="note">{s.fact}</p>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="tools-title">
            <h2 id="tools-title" className="smaller">
              Also built here.
            </h2>
            <ul className="tools">
              {tools.map((t) => (
                <li key={t.name}>
                  <h3>{t.name}</h3>
                  <p>{t.body}</p>
                  <p className="note">{t.stack}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          id="dashboards"
          className="world words-right tone-ink"
          aria-labelledby="dashboards-title"
        >
          <Scene id="dash" />
          <div className="words">
            <h2 id="dashboards-title">Dashboards for reporting and evaluation.</h2>
            <p className="line">For teams that answer to donors, boards and ministries.</p>
            <p className="body">
              We start from the forms and spreadsheets you already fill in, and turn them into
              charts your team and your funders can read at a glance. Data can come straight from
              the field, so the report is not a scramble at the end of the month.
            </p>
            <p className="body">
              Our latest are prototypes for Kenyan NGOs: a monthly clinic report drawn from the
              Ministry of Health form, and a case tracker.
            </p>
            <ExternalLink href={DASHBOARD_URL} className="btn">
              Ask about a dashboard<span className="sr-only"> on WhatsApp</span>
            </ExternalLink>
          </div>
        </section>

        <section id="ads" className="world words-left tone-ink" aria-labelledby="ads-title">
          <Scene id="ads" />
          <div className="words">
            <h2 id="ads-title">AI video ads, scripted and shipped.</h2>
            <p className="price">
              <span>From</span> KES 12,000 <span>per spot, 15 to 30 seconds</span>
            </p>
            <p className="body">
              Short ads for social and digital, generated end to end. Scripting and revision rounds
              are included. No film crew, no agency retainer, no month long timeline. The more ads
              in a pack, the less you pay per ad.
            </p>
            <ExternalLink href={RATE_CARD_URL} className="btn">
              Ask for the rate card<span className="sr-only"> on WhatsApp</span>
            </ExternalLink>
          </div>
        </section>

        <section id="about" className="plain about" aria-labelledby="about-title">
          <h2 id="about-title">Built by Mark&nbsp;Kamami.</h2>
          <div>
            <p className="statement">
              AI builder and foreign policy analyst, based in Nairobi. Founder of BHR AI and of
              Arctos.
            </p>
            <p>
              Mark has about three years of hands on experience building AI systems, and started
              this studio in 2025. He holds a BA in International Studies from the University of
              Nairobi, and works in English and Kiswahili.
            </p>
            <p>
              He builds production systems for clients in East Africa and remote teams abroad. He
              writes code, ships products, and treats every client engagement as a long
              collaboration rather than a transaction.
            </p>
            <p className="links">
              <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
              <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
            </p>
          </div>
        </section>

        <section
          id="contact"
          className="world words-left tone-white next"
          aria-labelledby="contact-title"
        >
          <Scene id="next" />
          <div className="words">
            <h2 id="contact-title">
              Yours <br />
              is next.
            </h2>
            <p className="body">
              Tell us what your team is stuck on, in English or Kiswahili. We will build the thing
              that fits.
            </p>
            <p className="actions">
              <ExternalLink href={WHATSAPP_URL} className="btn">
                WhatsApp +254 721 287 760
              </ExternalLink>
              <a href={`mailto:${EMAIL}`} className="btn btn-line">
                {EMAIL}
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <p>BHR AI, Nairobi, Kenya</p>
        <nav aria-label="Footer">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#dashboards">Dashboards</a>
          <a href="#ads">Video ads</a>
          <a href="#about">About</a>
        </nav>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: "BHR AI",
            description:
              "Custom AI agents, fine tuned models, RAG pipelines, reporting dashboards, and full stack web and app development.",
            foundingDate: "2025",
            areaServed: "Worldwide",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Nairobi",
              addressCountry: "KE",
            },
            email: EMAIL,
            telephone: "+254721287760",
            logo: "https://bhr-ai.vercel.app/images/logo-mark.png",
            founder: {
              "@type": "Person",
              name: "Mark Kamami",
              sameAs: [LINKEDIN_URL, GITHUB_URL],
            },
            url: "https://bhr-ai.vercel.app",
          }),
        }}
      />
    </>
  );
}
