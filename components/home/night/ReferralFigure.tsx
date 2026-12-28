"use client";

import { Relay } from "@lucasmarkes/hairline/react";

/* The one figure on the page: a signal that hops from node to node, the way a referral does.
   It answers the pointer, plays on its own, and rests under reduced motion. */
export function ReferralFigure() {
  return (
    <Relay
      className="night-figure"
      play
      intensity={0.6}
      theme="dark"
      label="A network of connected points. One lights up and passes the signal along to the next."
    />
  );
}
