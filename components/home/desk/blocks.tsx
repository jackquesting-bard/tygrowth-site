import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { NewTab, type Brand } from "@/components/home/blocks";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeHeader } from "@/components/home/HomeHeader";
import { BOOKING_URL } from "@/components/home/shared";
import { hanken } from "./font";
import "./desk.css";

/* =====================================================================
   "Stationery on a desk" building blocks, shared by the home page and
   every service page. Styles live in desk.css, scoped to .desk.
   ===================================================================== */

/* The shared header, logos and footer read the ops font variables, so point both at one family. */
const fonts = {
  "--font-ops-jakarta": "var(--font-desk)",
  "--font-ops-inter": "var(--font-desk)",
} as CSSProperties;

/** Page wrapper: theme, font, header and footer. `after` sits between the main content and the footer. */
export function DeskPage({ children, after }: { children: ReactNode; after?: ReactNode }) {
  return (
    <div className={hanken.variable}>
      <div
        style={fonts}
        className="theme-ops desk relative min-h-screen font-ops-body text-[17px] leading-[1.6] antialiased selection:bg-ops-lime selection:text-ops-ink md:text-[18px]"
      >
        <HomeHeader />
        <main>{children}</main>
        {after}
        <HomeFooter />
      </div>
    </div>
  );
}

export function Book() {
  return (
    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="press">
      Book a 20-minute call
      <NewTab />
    </a>
  );
}

export function DeskLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="desk-link">
      {children}
    </Link>
  );
}

export function ServiceHero({
  id,
  note,
  title,
  children,
  actions,
  art,
}: {
  id: string;
  note: string;
  title: string;
  children: ReactNode;
  actions: ReactNode;
  art: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="service-hero felt">
      <div className="desk-wrap service-hero-grid">
        <div>
          <p className="desk-note">{note}</p>
          <h1 id={id} className="mt-3">
            {title}
          </h1>
          <div className="mt-5 max-w-[62ch] max-md:text-[16px] max-md:leading-[1.5]">{children}</div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div>
        </div>
        {art}
      </div>
    </section>
  );
}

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

export function Logos({ heading, brands, caption }: { heading: string; brands: Brand[]; caption?: string }) {
  return (
    <>
      <h2 className="text-center !text-[16px] !font-medium !leading-6 !tracking-normal !text-[var(--color-muted)]">
        {heading}
      </h2>
      <ul className={`desk-brands mt-8 ${brands.length < 8 ? "!justify-center lg:!gap-x-10" : ""}`}>
        {brands.map((b) => (
          <li key={b.name}>
            <Logo b={b} />
          </li>
        ))}
      </ul>
      {caption && <p className="mx-auto mt-8 max-w-[42rem] text-center text-[16px]">{caption}</p>}
    </>
  );
}

/** Problem section: heading and text on the page, the problems as lines on a ruled sheet. */
export function ProblemSection({
  id,
  note,
  title,
  body,
  lines,
}: {
  id: string;
  note: string;
  title: string;
  body: ReactNode;
  lines: string[];
}) {
  return (
    <section aria-labelledby={id} className="desk-section">
      <div className="desk-wrap">
        <p className="desk-note">{note}</p>
        <h2 id={id} className="mt-3 max-w-[24ch]">
          {title}
        </h2>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <p className="lg:col-span-5">{body}</p>
          <ul className="ruled stock px-6 py-2 md:px-9 md:py-4 lg:col-span-7">
            {lines.map((l) => (
              <li key={l} className="font-medium text-[var(--color-ink)]">
                {l}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SheetList({ items }: { items: string[] }) {
  return (
    <ul className="sheet-list text-[16px] md:text-[17px]">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export type Step = { label: string; title: string; body: string };

export function StepsBoard({ id, title, steps }: { id: string; title: string; steps: Step[] }) {
  return (
    <section id="how-it-works" aria-labelledby={id} className="desk-section board ops-dark">
      <div className="desk-wrap">
        <p className="desk-note">How it works</p>
        <h2 id={id} className="mt-3 max-w-[18ch]">
          {title}
        </h2>
        <ol className="mt-12">
          {steps.map((s) => (
            <li key={s.label} className="board-step">
              <p className="desk-note">{s.label}</p>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Letter({ quote, name, detail }: { quote: string; name: string; detail: string }) {
  return (
    <figure className="letter stock">
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      <figcaption className="mt-8 text-[17px]">
        <span className="font-semibold text-[var(--color-ink)]">{name}</span>, {detail}
      </figcaption>
    </figure>
  );
}

export function FitSection({ forText, notForText }: { forText: string; notForText: string }) {
  const fit = [
    { title: "For", body: forText },
    { title: "Not for", body: notForText },
  ];
  return (
    <section aria-labelledby="fit-heading" className="desk-section">
      <div className="desk-wrap">
        <p className="desk-note">Fit</p>
        <h2 id="fit-heading" className="mt-3">
          Who it’s for
        </h2>
        <div className="mt-10 grid items-start gap-8 md:grid-cols-[7fr_5fr] md:gap-12">
          {fit.map((f, i) => (
            <div key={f.title} className={i === 0 ? "stock p-7 md:p-10" : "py-7 md:py-10"}>
              <h3>{f.title}</h3>
              <p className="mt-3">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({
  faqs,
  id = "faq-heading",
  className = "pb-[var(--section-gap)]",
}: {
  faqs: { q: string; a: ReactNode }[];
  id?: string;
  className?: string;
}) {
  return (
    <section id="faq" aria-labelledby={id} className={`scroll-mt-20 ${className}`}>
      <div className="desk-wrap grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="desk-note">FAQ</p>
          <h2 id={id} className="mt-3">
            Common questions
          </h2>
        </div>
        <div className="desk-faq lg:col-span-8">
          {faqs.map(({ q, a }) => (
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
  );
}

/** Close: one card on the desk. */
export function CloseCard({
  id = "cta-heading",
  title,
  body,
  children = <Book />,
}: {
  id?: string;
  title: string;
  body: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="felt py-16 md:py-28">
      <div className="desk-wrap">
        <div className="close-card stock">
          <h2 id={id}>{title}</h2>
          <p className="mx-auto mb-8 mt-5 max-w-[34rem]">{body}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
