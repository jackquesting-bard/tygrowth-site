import type { Metadata } from "next";
import {
  Book,
  CloseCard,
  SheetList,
  DeskLink,
  DeskPage,
  FaqSection,
  FitSection,
  ProblemSection,
  ServiceHero,
  StepsBoard,
  type Step,
} from "@/components/home/desk/blocks";
import { ListsArt } from "@/components/home/desk/ServiceArt";
import { pageMeta } from "@/lib/seo";

/* =====================================================================
   Services: CRM & Automation. The marketing partner offer with a
   specialty in GoHighLevel, workflows, automations and technical setup.
   Proof is the Simply Jess build. Only list work that's actually done.
   ===================================================================== */

export const metadata: Metadata = pageMeta({
  title: "GoHighLevel and CRM Automation | TY Growth",
  description:
    "GoHighLevel and CRM setup, contact migrations, lead follow-up workflows and win-back campaigns, from a marketing partner who builds the systems too.",
  path: "/services/crm-automation",
  image: "crm-automation.jpg",
  imageAlt: "TYGrowth.com: A marketing partner who builds the systems too.",
});

const PROBLEMS = [
  "Contacts live in your phone, your inbox, a spreadsheet and an old app.",
  "Follow-up depends on someone remembering to do it.",
  "You pay for GoHighLevel or HubSpot and use a fraction of it.",
  "Each brand or location does marketing its own way, so nobody can see the whole picture.",
];

const BUILDS = [
  {
    title: "CRM setup and migration",
    body: "Every contact in one place, cleaned up, tagged and opted in properly.",
    items: [
      "Imports from Shopify, phones, event apps, email and spreadsheets",
      "Deduping, tags and custom fields that match how you sell",
      "Pipelines so you can see where every deal stands",
    ],
  },
  {
    title: "Workflows and automations",
    body: "The follow-up that happens whether or not anyone remembers.",
    items: [
      "Lead follow-up from forms, DMs and bookings",
      "Event invites, reminders, RSVPs and check-ins",
      "Win-back and reactivation campaigns to past customers",
      "Google review requests at the right moment",
    ],
  },
  {
    title: "Technical setup and guidance",
    body: "The plumbing behind the marketing, plus a straight opinion on what you need.",
    items: [
      "Tracking, webhooks and list growth from your site and socials",
      "Content workflows connecting tools like Notion, Dropbox, Make and Publer",
      "Setups for several brands or locations under one roof",
      "SOPs and walkthrough videos so your team can run it",
    ],
  },
];

const STEPS: Step[] = [
  {
    label: "Step 01",
    title: "20-minute fit call",
    body: "Tell me what you’re using and where leads slip. If I’m not the right person for the build, I’ll tell you.",
  },
  {
    label: "Step 02",
    title: "Map what you have",
    body: "I go through your current tools, contacts and follow-up, and rank what to fix first by what it’s costing you.",
  },
  {
    label: "Step 03",
    title: "Build in phases",
    body: "Fixed scope for each phase, with SOPs and walkthroughs so the system doesn’t live in my head.",
  },
  {
    label: "Step 04",
    title: "Keep it running",
    body: "Optional monthly partnership: I tune the workflows, add the next build and advise on the marketing around it.",
  },
];

const FAQS = [
  {
    q: "Do I need GoHighLevel already?",
    a: "No. I can set it up from scratch, clean up an account you already have, or work in what you use today.",
  },
  {
    q: "Do you work in HubSpot or other CRMs?",
    a: "I’ve worked in GoHighLevel and HubSpot. If you use something else, I’ll tell you up front how familiar I am with it before we scope anything.",
  },
  {
    q: "How much GoHighLevel have you built?",
    a: "I’ve built a GoHighLevel CRM for an agency and its clients, including a 3,003-contact migration, opt-in tracking and event and follow-up workflows. If your build needs something I haven’t done before, I’ll say so on the call.",
  },
  {
    q: "Can you handle several brands or locations?",
    a: "Yes. We set up each brand so its leads and follow-up stay separate, with shared templates where it saves time, and one place to see how each is doing.",
  },
  {
    q: "How is it priced?",
    a: "Builds are a fixed price per phase, scoped once we’ve mapped what you have. Ongoing support and advising is a flat monthly rate.",
  },
  {
    q: "Who pays for the software?",
    a: "You do, directly, so you own the account. Not included: software subscriptions, SMS and email usage fees, and ad spend.",
  },
];

export default function CrmAutomationPage() {
  return (
    <DeskPage>
      <ServiceHero
        id="crm-hero-heading"
        note="Services · CRM & Automation"
        title="A marketing partner who builds the systems too."
        art={<ListsArt lists={["Shopify", "Phone", "Event app", "Email"]} />}
        actions={
          <>
            <Book />
            <a href="#builds" className="desk-link">
              See what I build
            </a>
          </>
        }
      >
        <p>
          For businesses that need someone to think through the marketing and build what’s underneath it. GoHighLevel
          and CRM setup, workflows, automations and the technical pieces that keep leads from slipping, plus honest
          advice on how it should all fit together.
        </p>
      </ServiceHero>

      <ProblemSection
        id="problem-heading"
        note="The problem"
        title="The leads are there. The system to follow up on them isn’t."
        body="Most businesses already have more contacts than they use. They’re just spread across tools nobody connected, so past customers go cold and new inquiries wait on whoever has time. A good CRM setup fixes that once, and keeps working after."
        lines={PROBLEMS}
      />

      {/* BUILDS */}
      <section id="builds" aria-labelledby="builds-heading" className="desk-section felt">
        <div className="desk-wrap grid gap-12 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-28 lg:col-span-5">
            <p className="desk-note">What I build</p>
            <h2 id="builds-heading" className="mt-3">
              CRM, workflows, and the setup behind them.
            </h2>
          </div>
          <div className="grid gap-6 lg:col-span-7">
            {BUILDS.map(({ title, body, items }) => (
              <article key={title} className="sheet stock">
                <h3>{title}</h3>
                <p className="mt-3">{body}</p>
                <div className="sheet-rule" />
                <SheetList items={items} />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section id="results" aria-labelledby="results-heading" className="desk-section">
        <div className="desk-wrap">
          <p className="desk-note">A build I’ve done</p>
          <h2 id="results-heading" className="mt-3">
            One CRM out of four contact lists.
          </h2>
          <article className="stock mt-12 grid lg:grid-cols-[1fr_340px]">
            <div className="sheet">
              <h3>Simply Jess Agency</h3>
              <p className="desk-note mt-1">An events and creative agency</p>
              <div className="sheet-rule" />
              <SheetList
                items={[
                  "Migrated contacts from Shopify, her phone, her event app and email into GoHighLevel",
                  "3,003 contacts imported, 2,446 opted in to email and ready for win-back campaigns",
                  "Reactivation, reminder, RSVP and check-in email templates",
                  "GoHighLevel workflows for event invites and follow-up",
                  "Content workflow connecting Notion, Dropbox, Make and Publer, with approvals",
                  "SOPs and setup guides so her team can run it",
                ]}
              />
            </div>
            <div className="sheet-side board ops-dark">
              <p className="sheet-figure">2,446</p>
              <p className="mt-3">past customers opted in and ready to win back</p>
            </div>
          </article>
          <p className="mt-8">
            Run an agency and want to sell builds like this to your clients?{" "}
            <DeskLink href="/services/agency-ops">See Agency Ops</DeskLink>
          </p>
        </div>
      </section>

      <StepsBoard id="how-heading" title="Map it, build it, keep it running." steps={STEPS} />

      <FitSection
        forText="Owners running one or several brands who have contacts and leads spread across tools, are paying for a CRM they barely use, or want one person who can advise on the marketing and build the system behind it."
        notForText="Anyone who wants ad management alone, anyone who won’t share logins and data, or anyone who needs a developer to build custom software."
      />

      <FaqSection faqs={FAQS} />

      <CloseCard
        title="Show me where your leads are slipping."
        body="Book a 20-minute call. Walk me through your tools and follow-up, and I’ll tell you what I’d fix first. If it’s not a fit, I’ll say so."
      />
    </DeskPage>
  );
}
