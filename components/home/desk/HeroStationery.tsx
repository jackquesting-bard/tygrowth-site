import { SproutMark } from "@/components/home/motifs";

/* What the work produces, laid out on the desk: the deck, the one-pager and the letter.
   The words on them come from the page itself, so the group is decorative for screen readers. */
export function HeroStationery({ lines }: { lines: string[] }) {
  return (
    <div aria-hidden="true" className="desk-set">
      <div className="desk-deck">
        <SproutMark className="size-8" />
        <p className="desk-deck-title">Company deck</p>
        <p className="desk-deck-foot">TYGrowth.com</p>
      </div>
      <div className="desk-sheet stock">
        <p className="desk-sheet-title">Service one-pager</p>
        <ul>
          {lines.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </div>
      <div className="desk-envelope stock">
        <span className="desk-flap" />
        <span className="desk-stamp">
          <SproutMark className="size-7" />
        </span>
        <p className="desk-address">
          Sales letter
          <br />
          for the owner of a firm
          <br />
          that grows on referrals
        </p>
      </div>
    </div>
  );
}
