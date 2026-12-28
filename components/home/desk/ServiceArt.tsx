import type { CSSProperties } from "react";
import { SproutMark } from "@/components/home/motifs";

/* One desk drawing per service page. Every word on them is already on the page,
   so all of them are decorative for screen readers. */

/** B2B Marketing Partner: the working rhythm on a planner page, with the deck behind it. */
export function PlanArt({ steps }: { steps: { label: string; title: string }[] }) {
  return (
    <div aria-hidden="true" className="art">
      <div className="art-plan">
        <div className="art-plan-deck">
          <SproutMark />
        </div>
        <ul className="art-plan-sheet stock">
          {steps.map((s) => (
            <li key={s.label}>
              <span className="art-small">{s.label}</span>
              <span className="art-big">{s.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Agency Ops: the back office as a stack of tabbed folders. */
export function FilesArt({ tabs }: { tabs: string[] }) {
  return (
    <div aria-hidden="true" className="art">
      <div className="art-files">
        {tabs.map((t, i) => (
          <div key={t} className="art-file" style={{ "--i": i } as CSSProperties}>
            <span className="art-file-tab stock">{t}</span>
            <span className="art-file-body stock" />
            {i === tabs.length - 1 && <SproutMark />}
          </div>
        ))}
      </div>
    </div>
  );
}

/** CRM & Automation: scattered contact lists going into one CRM. */
export function ListsArt({ lists }: { lists: string[] }) {
  return (
    <div aria-hidden="true" className="art">
      <div className="art-lists">
        {lists.map((l) => (
          <div key={l} className="art-list stock">
            <p className="art-big">{l}</p>
            <i />
            <i />
          </div>
        ))}
        <div className="art-crm">
          <p>One CRM</p>
          <SproutMark />
        </div>
      </div>
    </div>
  );
}

/** AI agents: notes the agent leaves for you to approve. */
export function NotesArt({ notes }: { notes: { title: string; example: string }[] }) {
  return (
    <div aria-hidden="true" className="art">
      <div className="art-notes">
        {notes.map((n) => (
          <div key={n.title} className="art-note stock">
            <p className="art-small">{n.title}</p>
            <p className="art-line">{n.example}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Website Design: three designs of the same page, with one picked. */
export function SitesArt({ options }: { options: string[] }) {
  return (
    <div aria-hidden="true" className="art">
      <div className="art-sites">
        {options.map((o, i) => (
          <div key={o} className="art-site stock">
            <p className="art-small">{o}</p>
            <span className="art-site-page">
              <b />
              <b />
              <i />
              <i />
              <em />
            </span>
            {i === options.length - 1 && <SproutMark />}
          </div>
        ))}
      </div>
    </div>
  );
}
