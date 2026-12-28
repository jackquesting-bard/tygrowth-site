import type { Metadata } from "next";
import Image from "next/image";
import {
  Book,
  CloseCard,
  DeskLink,
  DeskPage,
  FaqSection,
  FitSection,
  ProblemSection,
  ServiceHero,
  SheetList,
  StepsBoard,
  type Step,
} from "@/components/home/desk/blocks";
import { SitesArt } from "@/components/home/desk/ServiceArt";
import { SITE_URL, business, usd, websitePricing } from "@/lib/agent/config";
import { pageMeta } from "@/lib/seo";

/* =====================================================================
   Services: Website Design & Upkeep. Prices come from websitePricing in
   lib/agent/config.ts, so the page and the agent files always match.
   ===================================================================== */

const BUILD = usd(websitePricing.build);
const EXTRA = usd(websitePricing.extraPage);
const UPKEEP = usd(websitePricing.upkeepMonthly);

export const metadata: Metadata = pageMeta({
  title: "Website Design and Upkeep for Small Businesses | TY Growth",
  description: `Pick from three designs and get unlimited revisions until launch. ${BUILD} flat for up to five pages, with optional monthly website upkeep for ${UPKEEP}.`,
  path: "/services/website-design",
  image: "website-design.jpg",
  imageAlt: "TYGrowth.com: A website you pick, and someone to keep it current.",
});

const PROBLEMS = [
  "You approved one design because it was the only one you were shown.",
  "The revisions ran out before the site felt right.",
  "Last season’s offer is still on the home page.",
  "Every small change means finding the login or chasing whoever built it.",
];

const OPTIONS = [
  { src: "/images/site-options/desk.jpg", alt: "Design one: a cream and green page with printed sales materials laid on a desk", label: "Design one", note: "Printed pieces on a desk. This is the one I picked." },
  { src: "/images/site-options/cards.jpg", alt: "Design two: a flat page with plain introduction cards", label: "Design two", note: "Flat, with introduction cards." },
  { src: "/images/site-options/night.jpg", alt: "Design three: a dark page with a fine line drawing", label: "Design three", note: "Dark, with one line drawing." },
];

const STEPS: Step[] = [
  {
    label: "Step 01",
    title: "20-minute fit call",
    body: "We go over what the site needs to do, which pages it needs, and what you already have.",
  },
  {
    label: "Step 02",
    title: "Pick from three designs",
    body: "You see three different versions of your home page with the same words, so you’re choosing the look and nothing else.",
  },
  {
    label: "Step 03",
    title: "Revise until it’s right",
    body: "I build out the rest of the pages in the design you picked. You send changes, and I keep going until you’re happy with it.",
  },
  {
    label: "Step 04",
    title: "Launch, then keep it current",
    body: "The site goes live when you approve it. After that you can run it yourself, or add monthly upkeep and send me the changes.",
  },
];

const FAQS = [
  {
    q: "What does unlimited revisions cover?",
    a: `The base site: the pages we agreed on, in the design you picked, until you approve it for launch. Adding pages is ${EXTRA} each. Starting over with a new design or adding custom features gets its own quote first.`,
  },
  {
    q: "What counts as an update request?",
    a: "One list of changes to the pages you already have. A new promotion, fresh photos, a price change and an edited paragraph can all go in the same request. You can send one every two weeks.",
  },
  {
    q: "Do I have to sign up for upkeep?",
    a: "No. It’s optional and month to month. The site is yours either way.",
  },
  {
    q: "Do unused updates roll over?",
    a: "No. Each two-week window has one request, and it doesn’t carry forward.",
  },
  {
    q: "What isn’t included?",
    a: "Your domain, hosting, and any paid software or stock photos. Online stores, member logins and other custom features are quoted separately.",
  },
  {
    q: "Will the site get me to the top of Google?",
    a: "Nobody can promise that. I set up the basics so Google can find and read every page, and I add a plain-text summary of your business that AI assistants can read.",
  },
  {
    q: "Do you use AI?",
    a: "Yes. It’s how I can show you three full designs instead of one. I check everything, and nothing goes live until you approve it.",
  },
];

const serviceData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design & Upkeep",
  serviceType: "Website design",
  description: business.services.find((s) => s.id === "website-design")?.description,
  url: `${SITE_URL}/services/website-design`,
  areaServed: "US",
  provider: { "@type": "ProfessionalService", name: business.name, url: SITE_URL, email: business.email },
  offers: [
    {
      "@type": "Offer",
      name: `Website design, up to ${websitePricing.pages} pages`,
      price: websitePricing.build,
      priceCurrency: "USD",
    },
    {
      "@type": "Offer",
      name: "Monthly website upkeep",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: websitePricing.upkeepMonthly,
        priceCurrency: "USD",
        unitCode: "MON",
      },
    },
  ],
};

export default function WebsiteDesignPage() {
  return (
    <DeskPage
      after={<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceData) }} />}
    >
      <ServiceHero
        id="website-hero-heading"
        note="Services · Website Design"
        title="A website you pick, and someone to keep it current."
        art={<SitesArt options={["Design one", "Design two", "Your pick"]} />}
        actions={
          <>
            <Book />
            <a href="#pricing" className="desk-link">
              See pricing
            </a>
          </>
        }
      >
        <p>
          I design three versions of your home page and you choose one. Then I build the site and keep revising it until
          you’re happy. After launch, you can send me new promotions, photos and offers, and I’ll put them up for you.
        </p>
      </ServiceHero>

      <ProblemSection
        id="problem-heading"
        note="The problem"
        title="Your business keeps changing. Your site should too."
        body="Getting a website built usually means one design, a set number of changes, and then you’re on your own. The next time you run a promotion or change a price, the site doesn’t keep up, and it’s often the first thing a new customer checks."
        lines={PROBLEMS}
      />

      <section id="pricing" aria-labelledby="pricing-heading" className="desk-section felt">
        <div className="desk-wrap">
          <p className="desk-note">Pricing</p>
          <div className="mt-3 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 id="pricing-heading" className="lg:col-span-6">
              One price to build it. One to keep it current.
            </h2>
            <p className="lg:col-span-6">
              The build is a flat fee. Upkeep is optional, and you can add it at launch or later.
            </p>
          </div>

          <div className="mt-12 grid items-start gap-6 md:grid-cols-2">
            <article className="sheet stock">
              <p className="desk-note">The build</p>
              <h3 className="mt-2">Website design</h3>
              <p className="price">
                <b>{BUILD}</b> flat, up to five pages
              </p>
              <div className="sheet-rule" />
              <SheetList
                items={[
                  "Three home page designs to pick from",
                  "Unlimited revisions to the base site until launch",
                  "Built for phones and desktops",
                  "Page titles, descriptions, sitemap and share images set up for search",
                  "A plain-text summary of your business that AI assistants can read",
                  `Extra pages are ${EXTRA} each`,
                ]}
              />
            </article>
            <article className="sheet stock">
              <p className="desk-note">Optional</p>
              <h3 className="mt-2">Monthly upkeep</h3>
              <p className="price">
                <b>{UPKEEP}</b> a month, month to month
              </p>
              <div className="sheet-rule" />
              <SheetList
                items={[
                  "One update request every two weeks",
                  "New promotions, deals and offers",
                  "New photos and images",
                  "Changes to prices, hours, services and text",
                  "Several small changes can go in one request",
                ]}
              />
            </article>
          </div>
          <p className="mt-10 text-[16px]">Not included: domain, hosting, paid software, and stock photos.</p>
        </div>
      </section>

      <StepsBoard id="how-heading" title="You choose. I keep going until it’s right." steps={STEPS} />

      <section id="example" aria-labelledby="example-heading" className="desk-section felt">
        <div className="desk-wrap">
          <p className="desk-note">An example</p>
          <h2 id="example-heading" className="mt-3 max-w-[22ch]">
            I did this with my own site first.
          </h2>
          <p className="mt-5 max-w-[42rem]">
            These are the three designs made for the TY Growth home page. The words are the same in each one. The first
            became the site you’re on now.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {OPTIONS.map((o) => (
              <figure key={o.src} className="option-print stock">
                <Image src={o.src} alt={o.alt} width={1200} height={900} sizes="(min-width: 768px) 360px, 90vw" />
                <figcaption>
                  <span className="font-semibold text-[var(--color-ink)]">{o.label}.</span> {o.note}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <FitSection
        forText="Small businesses and B2B firms that need a clear site of about five pages, want a say in how it looks, and would rather send a quick list of changes than log in and make them."
        notForText="Large online stores, custom web apps, anyone who needs same-day changes, or anyone who wants a guaranteed spot on Google."
      />

      <FaqSection faqs={FAQS} />

      <CloseCard
        title="See what your site could look like."
        body="Book a 20-minute call. We’ll go over what you have now and what the new site needs to do. If you don’t need a new one, I’ll tell you."
      >
        <Book />
        <p className="mt-8 text-[16px]">
          Need the marketing behind it too?{" "}
          <DeskLink href="/services/b2b-marketing-partner">See B2B Marketing Partner</DeskLink>
        </p>
      </CloseCard>
    </DeskPage>
  );
}
