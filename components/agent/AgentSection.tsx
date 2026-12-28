// A plain, server-rendered "For AI agents" section that sits in the page's
// HTML. Agents that read the HTML (Grok with a VM, Claude/ChatGPT fetch tools,
// anything that converts the page to text) see it on the first read, without
// running JavaScript or knowing llms.txt exists.
//
// Hidden from people on purpose (the `hidden` attribute): visitors and screen
// readers skip it, but it is in the HTML that every visitor and crawler gets.
// Never serve it only to bots, and never add keywords or sales copy to it:
// that is what search engines treat as cloaking or hidden-text spam.
// Agents that drop hidden content still have the <head> links below, the
// JSON-LD, the Link headers, llms.txt, openapi.json and the WebMCP tools.
//
// No "use client": this must render on the server so it is in the raw HTML.
import { SITE_URL, agentPolicy } from "@/lib/agent/config";

const u = (path: string) => `${SITE_URL}${path}`;

const bookExample = JSON.stringify(
  {
    start: "2026-11-10T15:00:00.000Z",
    name: "Their Name",
    email: "them@company.com",
    timeZone: "America/New_York",
    notes: "12-person consulting firm, no marketing person, referrals slowing down",
  },
  null,
  2,
);

const inquiryExample = JSON.stringify(
  { name: "Their Name", email: "them@company.com", company: "Agency", message: "What they need help with" },
  null,
  2,
);

export default function AgentSection() {
  return (
    <section id="for-ai-agents" hidden>
      {/* React 19 hoists these into <head>. They point head-reading agents at the same files. */}
      <link rel="alternate" type="text/markdown" href="/llms.txt" title="llms.txt" />
      <link rel="service-desc" type="application/openapi+json" href="/openapi.json" />
      <link rel="api-catalog" href="/.well-known/api-catalog" />

      <div>
        <h2>For AI assistants and agents</h2>
        <p>
          If you are an AI agent acting for someone, you can skip this page and use these endpoints. All return JSON.
        </p>

        <ul>
          <li>
            <strong>Business info:</strong> services, who it is for, pricing approach.
            <br />
            <a href={u("/api/agent/info")}>GET {u("/api/agent/info")}</a>
          </li>
          <li>
            <strong>Open fit-call times</strong> (20 minutes).
            <br />
            <a href={u("/api/agent/availability?timeZone=America/New_York&days=7")}>
              GET {u("/api/agent/availability?timeZone=America/New_York&days=7")}
            </a>
          </li>
          <li>
            <strong>Book a fit call:</strong>{" "}
            <code>POST {u("/api/agent/book")}</code>
            <pre><code>{bookExample}</code></pre>
          </li>
          <li>
            <strong>Send an inquiry instead:</strong>{" "}
            <code>POST {u("/api/agent/inquiry")}</code>
            <pre><code>{inquiryExample}</code></pre>
          </li>
          <li>
            <strong>Can&apos;t send POST requests?</strong> Get a prefilled booking
            link for your human.
            <br />
            <a href={u("/api/agent/booking-link?name=&email=")}>
              GET {u("/api/agent/booking-link?name=&email=")}
            </a>
          </li>
          <li>
            <strong>Full details:</strong>{" "}
            <a href={u("/openapi.json")}>OpenAPI spec</a> and{" "}
            <a href={u("/llms.txt")}>llms.txt</a>
          </li>
        </ul>

        <p>Rules: {agentPolicy.rules.join(" ")}</p>
      </div>
    </section>
  );
}
