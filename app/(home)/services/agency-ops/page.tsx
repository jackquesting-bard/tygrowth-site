import type { Metadata } from "next";
import { BRANDS, NewTab } from "@/components/home/blocks";
import {
  Book,
  CloseCard,
  SheetList,
  DeskLink,
  DeskPage,
  FaqSection,
  FitSection,
  Letter,
  Logos,
  ProblemSection,
  ServiceHero,
  StepsBoard,
  type Step,
} from "@/components/home/desk/blocks";
import { FilesArt } from "@/components/home/desk/ServiceArt";
import { pageMeta } from "@/lib/seo";

/* =====================================================================
   Services: Agency Ops. Marketing agencies sell to other businesses too,
   so this is the agency version of the marketing partner offer. The
   Simply Jess and BecksTheSocial work is here as a showcase of what
   I can build for other agencies.
   ===================================================================== */

const COMMUNITY_URL = "https://tally.so/r/XxVB6O";

const JESS_QUOTE =
  "My problem was always not getting the content. My problem was executing the content and going into social media. So by us doing this and getting into a systematic flow… I mean, game changer.";

export const metadata: Metadata = pageMeta({
  title: "Agency Ops: Back Office for Marketing Agencies | TY Growth",
  description:
    "I run the back office for small marketing agencies, then build CRM, follow-up and review systems for your clients under your agency's name.",
  path: "/services/agency-ops",
  image: "agency-ops.jpg",
  imageAlt: "TYGrowth.com: Your agency’s back office, handled.",
});

const PROBLEMS = [
  "Onboarding lives in your head instead of in a process.",
  "Client info and contacts are spread across five different tools.",
  "Follow-ups, reports, and decks get done whenever you find the time.",
  "Your content calendar runs on group chats and reminders.",
];

const SERVICE_CARDS = [
  {
    label: "For your agency",
    title: "Your back office, handled",
    body: "You hand me the ops work eating your week, and I take it over. We meet once a week to go over what’s next.",
    items: [
      "Client onboarding and intake forms",
      "CRM setup, with every contact in one place",
      "Client tracking and project boards",
      "Content workflows, from raw files to scheduled posts",
      "Reports, pitch decks, and strategy docs",
    ],
  },
  {
    label: "For your clients",
    title: "Backend services you can sell",
    body: "I build systems for your clients under your agency’s name. You own the relationship and the sale. I build and run it, and we split what the client pays.",
    items: [
      "CRM and lead follow-up",
      "Win-back campaigns to past customers",
      "Google review requests",
      "Event and promo messaging by text and email",
    ],
  },
];

const STEPS: Step[] = [
  { label: "Step 01", title: "20-minute fit call", body: "We go through your week. If I’m not a fit, I’ll tell you." },
  {
    label: "Step 02",
    title: "Start with your list",
    body: "You hand me the tasks you’re stuck doing. I take them over, and we meet once a week.",
  },
  {
    label: "Step 03",
    title: "Turn repeats into systems",
    body: "Work that repeats becomes a template, an automation, or an AI agent, so your hours come back.",
  },
  {
    label: "Step 04",
    title: "Add client services",
    body: "When you’re ready, I build backend systems for your clients. You sell it, I build it, we split it.",
  },
];

const FAQS = [
  {
    q: "Is this software or a service?",
    a: "A service. I do the work myself inside the tools you already use, and build automations and AI agents where they save time.",
  },
  {
    q: "How is it priced?",
    a: "Your agency work is a flat monthly rate, set on the call once we see what’s on your plate. Client builds are priced per project, and we split what your client pays.",
  },
  {
    q: "Who owns the client relationship?",
    a: "You do. Client work goes out under your agency’s name, and I stay behind the scenes.",
  },
  { q: "Do I need GoHighLevel already?", a: "No. I can set it up, or work with what you have." },
  { q: "What do you need from me?", a: "Logins, a list of what’s eating your week, and a weekly call." },
  {
    q: "Do you guarantee revenue?",
    a: "No. I’m responsible for the systems getting built and running, and the time they give back to you. On client campaigns, my part ends at replies and booked calls. Closing is yours.",
  },
  {
    q: "You’re early. Why trust you?",
    a: "I am early, so I keep my client list small and you work with me directly. We start with the tasks already on your list, so you see the work before anything bigger.",
  },
];

export default function AgencyOpsPage() {
  return (
    <DeskPage>
      <ServiceHero
        id="agency-hero-heading"
        note="Services · Agency Ops"
        title="Your agency’s back office, handled."
        art={<FilesArt tabs={["Onboarding", "CRM", "Client tracking", "Reports", "Decks"]} />}
        actions={
          <>
            <Book />
            <a href="#what-i-do" className="desk-link">
              See what I take on
            </a>
          </>
        }
      >
        <p>
          Agencies sell to other businesses too, so this is my marketing partner work, built for agency owners. I take
          the ops off your plate: onboarding, CRM, client tracking, reports, and decks. Anything that repeats becomes a
          system or an AI agent. When you’re ready, I also build backend services for your clients under your
          agency’s name.
        </p>
      </ServiceHero>

      {/* PROOF */}
      <section aria-label="Agencies I work with" className="scroll-mt-20 pt-14 md:pt-16">
        <div className="desk-wrap">
          <Logos
            heading="Agencies I’ve built for"
            brands={[BRANDS.simplyJess, BRANDS.visualsByJess, BRANDS.becks]}
            caption="Ops and systems work for Simply Jess Agency and BecksTheSocial. It’s here to show the kind of thing I can build for your agency."
          />
          <div className="mx-auto mt-14 max-w-[920px]">
            <Letter quote={JESS_QUOTE} name="Jess Marquez" detail="Simply Jess Agency" />
          </div>
        </div>
      </section>

      <ProblemSection
        id="problem-heading"
        note="The problem"
        title="You started an agency to do the work. Now you run the back office."
        body="Every new client adds another login, another spreadsheet, and another follow-up you have to remember. Your CRM, inbox, project board, and calendar each hold part of the picture, and you end up being the glue between them. That glue work eats the hours you meant to spend on clients and growth."
        lines={PROBLEMS}
      />

      {/* WHAT I DO */}
      <section id="what-i-do" aria-labelledby="what-heading" className="desk-section felt">
        <div className="desk-wrap">
          <p className="desk-note">What I do</p>
          <div className="mt-3 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 id="what-heading" className="lg:col-span-6">
              One partner, two ways to use me.
            </h2>
            <p className="lg:col-span-6">
              I start inside your agency. Once your back office runs without you in the middle, I can also build for
              your clients.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-6 md:grid-cols-2">
            {SERVICE_CARDS.map(({ label, title, body, items }) => (
              <article key={label} className="sheet stock">
                <p className="desk-note">{label}</p>
                <h3 className="mt-2">{title}</h3>
                <p className="mt-3">{body}</p>
                <div className="sheet-rule" />
                <SheetList items={items} />
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-12">
            <h3 className="lg:col-span-5">It gets lighter every month.</h3>
            <p className="lg:col-span-7">
              Anything we do more than twice becomes a template, an automation, or an AI agent. The same work takes less
              time each month, and my time moves to the next thing on your list.
            </p>
          </div>

          <p className="mt-10 text-[16px]">Not included: software subscriptions, SMS and email usage fees, ad spend.</p>
        </div>
      </section>

      <StepsBoard id="how-heading" title="Start small. Build from there." steps={STEPS} />

      {/* WHAT I'VE BUILT */}
      <section id="results" aria-labelledby="results-heading" className="desk-section felt">
        <div className="desk-wrap">
          <p className="desk-note">What I can build</p>
          <h2 id="results-heading" className="mt-3">
            What I’ve built for two agencies
          </h2>
          <p className="mt-5 max-w-[42rem]">
            Every agency is set up a little differently, but the problems rhyme. Here’s the work, so you can picture what
            it would look like in yours.
          </p>

          <article className="stock mt-12 grid lg:grid-cols-[1fr_340px]">
            <div className="sheet">
              <h3>Simply Jess Agency</h3>
              <p className="desk-note mt-1">An events and creative agency</p>
              <div className="sheet-rule" />
              <SheetList
                items={[
                  "Merged contacts from Shopify, her phone, her event app, and email into one CRM",
                  "2,446 past customers opted in to email and ready for her first win-back campaign",
                  "Built the content workflow her editors use, from raw files to scheduled posts",
                  "Her white-label tech partner: she sells CRM and automation to her clients, and I build it",
                ]}
              />
            </div>
            <div className="sheet-side board ops-dark">
              <p className="sheet-figure">4 → 1</p>
              <p className="mt-3">contact lists merged into one CRM</p>
            </div>
          </article>

          <article className="sheet stock mt-6">
            <h3>BecksTheSocial</h3>
            <p className="desk-note mt-1">A Miami social media agency</p>
            <div className="sheet-rule" />
            <SheetList
              items={[
                "Weekly ops support for the owner: I take over the tasks she hands me",
                "Each week we pick the next piece of her workflow to turn into a system",
                "White-label client strategy decks with positioning, content pillars, cadence and a 90-day plan",
                "A repeatable Canva and PowerPoint pipeline, so new decks start from discovery notes",
              ]}
            />
          </article>
        </div>
      </section>

      <FitSection
        forText="Owners of small marketing, social media, content, or creative agencies who are still the glue between their CRM, inbox, project board, and calendar. Especially if you’ve been thinking about hiring an ops person or a VA."
        notForText="Anyone looking for ad management or lead generation alone, anyone who won’t share logins and data, and anyone who wants a guaranteed revenue number."
      />

      <FaqSection faqs={FAQS} />

      <CloseCard
        title="See what I can take off your plate."
        body="Book a 20-minute call. We’ll walk through your week, and you’ll leave knowing the first thing I’d take over. If it’s not a fit, I’ll tell you."
      />

      {/* FREE AGENCY-OWNER GROUP */}
      <section id="community" aria-labelledby="community-heading" className="desk-section">
        <div className="desk-wrap grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="desk-note">Free community</p>
            <h2 id="community-heading" className="mt-3">
              Want to join a free group with other Marketing Agency Owners?
            </h2>
            <p className="mt-5">Sign up here to request a seat. Limited spots available.</p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a href={COMMUNITY_URL} target="_blank" rel="noopener noreferrer" className="press press--card">
              Request a seat
              <NewTab />
            </a>
          </div>
          <p className="border-t border-[var(--color-rule)] pt-6 lg:col-span-12">
            Not an agency? <DeskLink href="/services/b2b-marketing-partner">See B2B Marketing Partner</DeskLink>
          </p>
        </div>
      </section>
    </DeskPage>
  );
}
