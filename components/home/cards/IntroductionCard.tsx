import { EMAIL } from "@/components/home/shared";

/* The hero visual: the card a referral partner would hand over. Every word on it
   already appears in the site footer, so it is decorative for screen readers. */
export function IntroductionCard() {
  return (
    <div aria-hidden="true" className="intro-stack">
      <span className="intro-card intro-card--back" />
      <span className="intro-card intro-card--mid" />
      <div className="intro-card intro-card--front">
        <p className="intro-name">TYGrowth.com</p>
        <p className="intro-role">Marketing partner for B2B firms that don’t have a marketing person yet.</p>
        <p className="intro-foot">
          <span>{EMAIL}</span>
          <span>Celebration, FL</span>
        </p>
      </div>
    </div>
  );
}
