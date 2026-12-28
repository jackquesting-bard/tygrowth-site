import type { Metadata } from "next";
import AgentTools from "@/components/agent/AgentTools";
import AgentSection from "@/components/agent/AgentSection";
import { CloseCard, DeskPage, FaqSection, ServiceHero, StepsBoard, type Step } from "@/components/home/desk/blocks";
import { NotesArt } from "@/components/home/desk/ServiceArt";
import { EMAIL } from "@/components/home/shared";
import { pageMeta } from "@/lib/seo";

/* =====================================================================
   Personal agent: business and marketing ops handled by an AI agent
   set up on the client's own tools. CTA is email, details on request.
   (Route kept at /agent-ready so existing links still work.)
   ===================================================================== */

export const metadata: Metadata = pageMeta({
  title: "AI Agent for Business and Marketing Ops | TY Growth",
  description:
    "An AI agent on the tools you already use, handling the business and marketing ops that eat your week. You approve what goes out.",
  path: "/agent-ready",
  image: "ai-agents.jpg",
  imageAlt: "TYGrowth.com: Business and marketing ops, handled by your own AI agent.",
});

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent("Personal agent")}&body=${encodeURIComponent(
  "Hi Jack,\n\nMy business: \nThe tasks eating my week: \nTools I use (email, CRM, calendar, etc.): \n",
)}`;

function EmailButton() {
  return (
    <a href={MAILTO} className="press">
      Email me for details
    </a>
  );
}

type UseCase = { title: string; body: string; example: string };

const BUSINESS_OPS: UseCase[] = [
  {
    title: "Inbox triage",
    body: "Sorts your email every morning into what needs you, what it already drafted a reply to, and what can wait.",
    example: "\"Three need you today. I drafted replies to the other eight in your voice.\"",
  },
  {
    title: "Lead follow-up",
    body: "Answers new form fills and DMs within minutes, asks your qualifying questions, and logs them in your CRM.",
    example: "\"New inquiry from a 12-person dental office. Replied, sent your calendar link, added to HubSpot.\"",
  },
  {
    title: "Meetings to action items",
    body: "Turns call notes into tasks with owners and dates, updates the client record, and drafts the follow-up email.",
    example: "\"Recap from your 2pm is drafted. Four tasks created, two are yours.\"",
  },
  {
    title: "Client onboarding",
    body: "When a client signs, it sends the intake form, sets up folders and tasks, and books the kickoff call.",
    example: "\"New client signed. Intake sent, Drive folder ready, kickoff booked for Thursday.\"",
  },
  {
    title: "Invoices and payments",
    body: "Flags overdue invoices and drafts reminders, gentle for good clients and firmer for repeat late payers.",
    example: "\"Two invoices are 15+ days late. Reminders drafted for your OK.\"",
  },
];

const MARKETING_OPS: UseCase[] = [
  {
    title: "Content repurposing",
    body: "Turns one video, podcast or long post into short posts, captions and a newsletter draft, queued for approval.",
    example: "\"Your Tuesday video became 5 posts and a newsletter. Ready to review.\"",
  },
  {
    title: "Weekly marketing report",
    body: "Pulls numbers from your ads, social, website and sales into one plain-English page every Monday.",
    example: "\"Leads up 18% week over week. Meta cost per lead went up; Google stayed flat.\"",
  },
  {
    title: "Reviews",
    body: "Asks happy customers for a Google review at the right moment and drafts replies to new reviews.",
    example: "\"Two new 5-star reviews. Replies drafted. One 3-star needs your eyes.\"",
  },
  {
    title: "Win-back campaigns",
    body: "Finds customers who haven't come back in a while and sends them a timed offer by email or text.",
    example: "\"146 customers haven't visited in 90 days. Draft offer ready to send.\"",
  },
  {
    title: "Competitor watch",
    body: "Checks what competitors post, change and advertise, and sends a short digest of what's worth reacting to.",
    example: "\"Your top competitor launched a holiday bundle. Here's what they're charging.\"",
  },
];

const STEPS: Step[] = [
  {
    label: "Step 01",
    title: "Email me your week",
    body: "Tell me the tasks that eat your time and the tools you use. I'll reply with the first three things your agent should take over.",
  },
  {
    label: "Step 02",
    title: "I set it up on your tools",
    body: "Your email, calendar, CRM and the rest. No new software to learn. You message it like you would an assistant.",
  },
  {
    label: "Step 03",
    title: "You approve, it learns",
    body: "Drafts come to you first. As you trust it with a task, it handles that task on its own.",
  },
  {
    label: "Step 04",
    title: "I keep tuning it",
    body: "I check its work, fix what's off, and add the next task as your business changes.",
  },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Will it send things without me?",
    a: "Not until you say so. Everything starts as a draft you approve. You decide which tasks it can finish on its own.",
  },
  {
    q: "What tools does it work with?",
    a: "The ones you already use: Gmail or Outlook, Google Calendar and Drive, GoHighLevel, HubSpot, Notion, Slack and more. If something can't connect, I'll tell you before we start.",
  },
  {
    q: "Is this a chatbot on my website?",
    a: "No. It works behind the scenes on your business, like an operations assistant, not a widget your customers talk to.",
  },
  {
    q: "What does it cost?",
    a: "It depends on how many tasks it takes over and which tools it connects to. Email me what you need and I'll send you a straight answer.",
  },
  {
    q: "Is my data safe?",
    a: "It only gets access to the tools you approve, and you can remove that access at any time.",
  },
];

/* The job on the page, and the note your agent would leave on a slip beside it. */
function JobList({ items }: { items: UseCase[] }) {
  return (
    <ul className="mt-12">
      {items.map((u) => (
        <li key={u.title} className="job">
          <div>
            <h3>{u.title}</h3>
            <p className="mt-2 max-w-[56ch]">{u.body}</p>
          </div>
          <p className="job-note stock">
            <span className="mr-1.5 font-semibold">Your agent:</span>
            {u.example}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function AgentReadyPage() {
  return (
    <DeskPage
      after={
        <>
          <AgentTools />
          <AgentSection />
        </>
      }
    >
      <ServiceHero
        id="agent-hero-heading"
        note="Your own personal agent"
        title="Business and marketing ops, handled by your own AI agent."
        art={<NotesArt notes={[MARKETING_OPS[0], BUSINESS_OPS[4], BUSINESS_OPS[0]]} />}
        actions={
          <>
            <EmailButton />
            <a href="#use-cases" className="desk-link">
              See what it can do
            </a>
          </>
        }
      >
        <p>
          The follow-ups, reports, inbox and admin that eat your week. I set up an agent on the tools you already use, it
          does the work, and you approve what goes out.
        </p>
      </ServiceHero>

      {/* USE CASES: BUSINESS */}
      <section id="use-cases" aria-labelledby="agent-business-heading" className="desk-section">
        <div className="desk-wrap">
          <p className="desk-note">Business ops</p>
          <h2 id="agent-business-heading" className="mt-3 max-w-[20ch]">
            The admin that keeps the lights on.
          </h2>
          <JobList items={BUSINESS_OPS} />
        </div>
      </section>

      {/* USE CASES: MARKETING */}
      <section aria-labelledby="agent-marketing-heading" className="desk-section felt">
        <div className="desk-wrap">
          <p className="desk-note">Marketing ops</p>
          <h2 id="agent-marketing-heading" className="mt-3 max-w-[20ch]">
            The marketing that never gets done.
          </h2>
          <JobList items={MARKETING_OPS} />
          <p className="mt-10 max-w-[44rem]">
            These are examples, not a menu. Your agent gets built around the tasks that cost you the most time.
          </p>
        </div>
      </section>

      <StepsBoard
        id="agent-how-heading"
        title="Start with one task. Hand over the next when you trust it."
        steps={STEPS}
      />

      <FaqSection faqs={FAQ} id="agent-faq-heading" className="py-[var(--section-gap)]" />

      <CloseCard
        id="agent-cta-heading"
        title="Tell me what eats your week."
        body="Email me the tasks you'd hand off first and the tools you use. I'll reply with what your agent would take over and what it costs."
      >
        <EmailButton />
        <p className="mt-5 text-[16px]">{EMAIL}</p>
      </CloseCard>
    </DeskPage>
  );
}
