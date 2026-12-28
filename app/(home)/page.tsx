import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import AgentTools from "@/components/agent/AgentTools";
import AgentJsonLd from "@/components/agent/AgentJsonLd";
import AgentSection from "@/components/agent/AgentSection";
import { BRANDS, MoreLink, NewTab, type Brand } from "@/components/home/blocks";
import { hanken } from "@/components/home/desk/font";
import { HeroStationery } from "@/components/home/desk/HeroStationery";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { BOOKING_URL, SERVICES } from "@/components/home/shared";
import "./desk.css";

/* =====================================================================
   HOME: Marketing partner for B2B firms without a marketing person.
   Built from what clients like a NetSuite partner firm and a fractional
   CFO firm said they needed. Service details live under /services.
   ===================================================================== */

const JESS_QUOTE =
  "My problem was always not getting the content. My problem was executing the content and going into social media. So by us doing this and getting into a systematic flow… I mean, game changer.";

export const metadata: Metadata = {
  title: { absolute: "TY Growth | Marketing Partner for B2B Firms Without a Marketing Person" },
  description:
    "A marketing partner for founder-led B2B firms that grow on referrals. I find your best-fit clients, keep you in front of them, and build the sales materials that close. About an hour a week of your time.",
  icons: { icon: "/icons/sprout.svg" },
};

const PROBLEMS = [
  "New work mostly comes from referrals, so growth stalls when those slow down.",
  "Your LinkedIn has gone quiet, and it’s usually the first place a referral checks you out.",
  "The company deck and service one-pagers don’t match how you sell today.",
  "You’ve tried a freelancer or agency, and the content could’ve been about any firm in your space.",
];

const ROLE = [
  {
    title: "Find your best-fit clients",
    body: "Who actually buys from you, why they buy, and what they ask before signing. Pulled from your past wins, sales calls and client stories, so everything else aims at the right people.",
  },
  {
    title: "Stay in front of them",
    body: "LinkedIn for you and your company page, a monthly email to clients and referral partners, and blog posts when they help. Built from your stories and opinions, so you’re the first call when they’re ready.",
  },
  {
    title: "Sales materials that close",
    body: "Company deck, service one-pagers and sales letters, plus partner versions that follow a partner’s brand rules. Leads who’ve seen your site want something to forward.",
  },
  {
    title: "Referral relationships",
    body: "Past clients and referral partners stay warm, and partners get something easy to pass along. We track who sends what, so you know where the work comes from.",
  },
];

const STEPS = [
  {
    label: "Weeks 1 to 2",
    title: "Setup",
    body: "An interview, a voice guide, a look at what you already have, and starting numbers for LinkedIn, your website and email.",
  },
  {
    label: "Every week or two",
    title: "Check-in",
    body: "I bring at least five ideas from your industry’s news. You bring what happened that week.",
  },
  {
    label: "In between",
    title: "I build and ship",
    body: "You approve, and posts still go out when you’re traveling or with clients.",
  },
  {
    label: "Every month",
    title: "Review",
    body: "What moved, where the time went, and what we focus on next.",
  },
];

const STANDARDS = [
  "If it could’ve been written about your competitor, it doesn’t go out. Everything starts from your stories, opinions and client work.",
  "I’ll tell you when I haven’t done something before. If I say I’ll look into it, I will.",
  "I’ll have opinions, and I’ll show you the data behind them.",
  "You get starting numbers in the first two weeks, so every monthly review compares against something real.",
  "Three months to start. After that it’s month to month, and only if we both want to keep going.",
];

const FAQS = [
  {
    q: "How is this different from hiring a marketing coordinator?",
    a: "A coordinator needs a plan and someone to check their work. I bring the plan, do the work, and tell you what I’d change. You spend about an hour a week with me, mostly on the parts only you can do.",
  },
  {
    q: "How is it priced?",
    a: "A flat monthly rate, scoped on the call by what’s on your plate. Most engagements start around $3,000 a month, beginning with a three-month engagement that includes the two-week setup.",
  },
  {
    q: "Do you use AI?",
    a: "Yes, for research and first drafts. Nothing goes out that isn’t built on your input, and you approve everything before it ships.",
  },
  {
    q: "Do you guarantee leads?",
    a: "No. I’m responsible for the work getting done, done well, and on time. We track which posts, emails and materials turn into conversations, and adjust from there.",
  },
  {
    q: "What do you need from me?",
    a: "About an hour a week, access to your LinkedIn and existing materials, and honest feedback on drafts.",
  },
  {
    q: "We run an agency. Is this for us?",
    a: (
      <>
        Yes, agencies sell to other businesses too. There’s a version built for agency owners that also covers your
        back office and client builds.{" "}
        <MoreLink href="/services/agency-ops">See Agency Ops</MoreLink>
      </>
    ),
  },
];

/* Add new client logos here (and their files in /public/logos/brands/). */
const CLIENTS = [
  BRANDS.closir,
  BRANDS.lexipol,
  BRANDS.simplyJess,
  BRANDS.easternFulfillment,
  BRANDS.trileader,
  BRANDS.nomedic,
  BRANDS.backgammonCash,
  BRANDS.visualsByJess,
  BRANDS.specops,
  BRANDS.successMappers,
  BRANDS.becks,
  BRANDS.luzMac,
];

const FIT = [
  {
    title: "For",
    body: "Owners and partners of B2B service firms (consultancies, accounting and finance firms, software and tech partners, agencies), roughly 5 to 50 people, growing on referrals, with nobody focused on marketing. Especially if you’d rather have someone think alongside you than someone to manage.",
  },
  {
    title: "Not for",
    body: "Anyone who wants a guaranteed number of leads next month, daily posting for the sake of volume, or the cheapest option available.",
  },
];

function Logo({ b }: { b: Brand }) {
  const name = (
    <span className="whitespace-nowrap font-ops-heading text-[18px] font-semibold tracking-[-0.01em]">{b.name}</span>
  );
  const mark = b.logo ? (
    <span className="flex items-center gap-3">
      <Image src={b.logo.src} alt={`${b.name} logo`} width={b.logo.width} height={b.logo.height} className={b.size} />
      {b.withName && name}
    </span>
  ) : (
    <span role="img" aria-label={`${b.name} logo`}>
      {name}
    </span>
  );
  if (!b.href) return mark;
  return (
    <a href={b.href} target="_blank" rel="noopener noreferrer" className="block rounded-md">
      {mark}
      <NewTab />
    </a>
  );
}

function Book() {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="press">
      Book a 20-minute call
      <NewTab />
    </a>
  );
}

/* The shared header, logos and footer read the ops font variables, so point both at one family. */
const fonts = {
  "--font-ops-jakarta": "var(--font-desk)",
  "--font-ops-inter": "var(--font-desk)",
} as CSSProperties;

export default function HomePage() {
  return (
    <div className={hanken.variable}>
      <div
        style={fonts}
        className="theme-ops desk relative min-h-screen font-ops-body text-[17px] leading-[1.6] antialiased selection:bg-ops-lime selection:text-ops-ink md:text-[18px]"
      >
        <HomeHeader />

        <main>
          {/* HERO */}
          <section id="top" aria-labelledby="hero-heading" className="desk-hero felt">
            <div className="desk-wrap">
              <div className="desk-hero-text">
                <p className="desk-note">Marketing partner for B2B firms</p>
                <h1 id="hero-heading" className="mt-3">
                  The marketing person your firm doesn’t have yet.
                </h1>
                <p className="mt-5 max-md:text-[16px] max-md:leading-[1.5]">
                  For founder-led firms that grow on referrals and have nobody focused on marketing. I work out who you
                  sell to best, keep you in front of them every week, and build the decks and one-pagers your leads and
                  partners actually read. You spend about an hour a week with me, and there’s nobody new to manage.
                </p>
                <div className="desk-actions mt-7">
                  <Book />
                  <a href="#how-it-works" className="desk-link">
                    See how it works
                  </a>
                </div>
              </div>
              <HeroStationery lines={ROLE.map((r) => r.title)} />
            </div>
          </section>

          {/* BRANDS */}
          <section id="clients" aria-label="Brands I’ve worked with" className="scroll-mt-20 pt-14 md:pt-16">
            <div className="desk-wrap">
              <h2 className="!text-[16px] !font-medium !leading-6 !tracking-normal !text-[var(--color-muted)] text-center">
                Brands I’ve worked with
              </h2>
              <ul className="desk-brands mt-8">
                {CLIENTS.map((b) => (
                  <li key={b.name}>
                    <Logo b={b} />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* PROBLEM */}
          <section aria-labelledby="problem-heading" className="desk-section">
            <div className="desk-wrap">
              <p className="desk-note">The problem</p>
              <h2 id="problem-heading" className="mt-3 max-w-[22ch] md:!text-[clamp(3rem,5.2vw,4.25rem)]">
                Referrals built the firm. They don’t tell anyone else you exist.
              </h2>
              <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <p className="lg:col-span-5">
                  Most firms like yours win work through relationships, and that works until the referrals slow down. By
                  the time a new lead reaches out, they’ve usually checked your LinkedIn, your website, and whatever
                  deck got forwarded to them. According to 6sense, B2B buyers are nearly 70% of the way through their
                  decision before they talk to anyone.
                </p>
                <ul className="ruled stock px-6 py-2 md:px-9 md:py-4 lg:col-span-7">
                  {PROBLEMS.map((p) => (
                    <li key={p} className="font-medium text-[var(--color-ink)]">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* WHAT I DO */}
          <section id="what-i-do" aria-labelledby="what-heading" className="desk-section felt">
            <div className="desk-wrap grid gap-12 lg:grid-cols-12">
              <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
                <p className="desk-note">What I do</p>
                <h2 id="what-heading" className="mt-3">
                  Someone who thinks alongside you, so you’re not managing one more person.
                </h2>
                <p className="mt-6 max-w-[34rem]">
                  Hiring a marketing coordinator usually means writing the plan and checking the work yourself. I bring
                  the plan, do the work, and tell you honestly what’s working. That buys your time back for the clients.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="index-cards">
                  {ROLE.map((r, i) => (
                    <article key={r.title} className="index-card stock" style={{ "--i": i } as CSSProperties}>
                      <h3>{r.title}</h3>
                      <p className="mt-4">{r.body}</p>
                    </article>
                  ))}
                </div>
                <p className="mt-8 text-[16px]">
                  Also handled when you need it: picking an email platform, CRM setup, tracking, and AI where it
                  actually saves time.
                </p>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section id="services" aria-labelledby="services-heading" className="desk-section">
            <div className="desk-wrap">
              <p className="desk-note">Services</p>
              <div className="mt-3 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
                <h2 id="services-heading" className="lg:col-span-6">
                  One partner, a few specialties.
                </h2>
                <p className="lg:col-span-6">
                  Most clients start with the marketing partner role. The others are the same partnership, pointed at a
                  specific problem.
                </p>
              </div>
              <div className="mt-12">
                {SERVICES.map((s) => (
                  <article key={s.href} className="service-row">
                    <h3>{s.label}</h3>
                    <p>{s.blurb}</p>
                    <Link href={s.href} className="desk-link justify-self-start">
                      Learn more
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="how-it-works" aria-labelledby="how-heading" className="desk-section board ops-dark">
            <div className="desk-wrap">
              <p className="desk-note">How it works</p>
              <h2 id="how-heading" className="mt-3 max-w-[16ch]">
                A short setup. Then it runs every week.
              </h2>
              <ol className="mt-12">
                {STEPS.map((s) => (
                  <li key={s.label} className="board-step">
                    <p className="desk-note">{s.label}</p>
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* PROOF */}
          <section id="results" aria-labelledby="results-heading" className="desk-section felt">
            <div className="desk-wrap">
              <p className="desk-note">What clients say</p>
              <h2 id="results-heading" className="mt-3">
                In their words.
              </h2>
              <div className="mt-12 grid items-start gap-12 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-16">
                <figure className="photo-print stock mx-auto w-full max-w-[340px]">
                  <video
                    className="aspect-[9/16] w-full rounded-[3px] bg-[var(--color-ink)] object-cover"
                    src="/videos/mike-closir-testimonial.mp4"
                    poster="/images/mike-closir-poster.jpg"
                    controls
                    preload="none"
                    playsInline
                  >
                    Your browser does not support the video tag.
                  </video>
                  <figcaption className="px-2 pt-4">
                    <p className="font-semibold text-[var(--color-ink)]">Mike Chojnacki</p>
                    <p className="text-[16px]">CEO and co-founder, Closir</p>
                  </figcaption>
                </figure>
                <div className="flex flex-col gap-10">
                  <article>
                    <p className="desk-note">Closir · Investor relations software</p>
                    <p className="mt-3 max-w-[40rem]">
                      Mike had the expertise and the client interviews, and no time to turn them into posts. I built a
                      LinkedIn content system around his own words: five content pillars, a 16-post calendar with hooks
                      and calls to action, and a post-level tracker so we could see what landed.
                    </p>
                  </article>
                  <figure className="letter stock">
                    <blockquote>
                      <p>{JESS_QUOTE}</p>
                    </blockquote>
                    <figcaption className="mt-8 text-[17px]">
                      <span className="font-semibold text-[var(--color-ink)]">Jess Marquez</span>, Simply Jess Agency
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* STANDARDS */}
          <section aria-labelledby="standards-heading" className="desk-section">
            <div className="desk-wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="desk-note">How I work</p>
                <h2 id="standards-heading" className="mt-3">
                  A few rules I hold myself to.
                </h2>
              </div>
              <ul className="rules lg:col-span-8">
                {STANDARDS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* FIT */}
          <section aria-labelledby="fit-heading" className="pb-[var(--section-gap)]">
            <div className="desk-wrap">
              <p className="desk-note">Fit</p>
              <h2 id="fit-heading" className="mt-3">
                Who it’s for
              </h2>
              <div className="mt-10 grid items-start gap-8 md:grid-cols-[7fr_5fr] md:gap-12">
                {FIT.map((f, i) => (
                  <div key={f.title} className={i === 0 ? "stock p-7 md:p-10" : "py-7 md:py-10"}>
                    <h3>{f.title}</h3>
                    <p className="mt-3">{f.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 pb-[var(--section-gap)]">
            <div className="desk-wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="desk-note">FAQ</p>
                <h2 id="faq-heading" className="mt-3">
                  Common questions
                </h2>
              </div>
              <div className="desk-faq lg:col-span-8">
                {FAQS.map(({ q, a }) => (
                  <details key={q} className="group">
                    <summary>
                      {q}
                      <Plus
                        className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="pb-7 pr-11">{a}</div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* CLOSE */}
          <section aria-labelledby="cta-heading" className="felt py-16 md:py-28">
            <div className="desk-wrap">
              <div className="close-card stock">
                <h2 id="cta-heading">See what a marketing partner would do first.</h2>
                <p className="mx-auto mb-8 mt-5 max-w-[34rem]">
                  Book a 20-minute call. I’ll tell you what I’d focus on in month one, and if it’s not a fit, I’ll say
                  so.
                </p>
                <Book />
              </div>
            </div>
          </section>
        </main>

        {/* Agent layer: structured data, WebMCP tools for browser agents, and a visible section for HTML-reading agents. */}
        <AgentJsonLd />
        <AgentTools />
        <AgentSection />
        <HomeFooter />
      </div>
    </div>
  );
}
