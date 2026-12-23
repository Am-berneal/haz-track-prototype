import Image from "next/image";
import Link from "next/link";

type Row = { name: string; good: string; bad: string };

const ROWS: Row[] = [
  {
    name: "BBMP FixMyStreet, Pune Road Mitra, Mumbai Pothole QuickFix",
    good: "Easy photo + location reporting, routes to a department",
    bad: "Closure is a one-sided claim — no independent check, no permanent record if disputed",
  },
  {
    name: "Bengaluru Sahaaya (double-escalation feature)",
    good: "Lets a citizen escalate an unresolved ticket a second time",
    bad: "Citizens still report the same ticket closed/reopened a dozen+ times with no resolution — escalation resets, it doesn't accumulate publicly",
  },
  {
    name: "Swachhata app (since 2016), Ahmedabad CCRS 2.0 (AI photo verification)",
    good: "Large-scale, real, government-run; CCRS 2.0 even uses AI to catch fake \u201cfixed\u201d photos",
    bad: "Verifies the photo is real — does not track a pattern of repeated disputes against an agency over time",
  },
  {
    name: "iRAD (national road accident database)",
    good: "Has a real post-crash site-visit and engineering-review mechanism",
    bad: "Triggers only after a fatal/injury crash; no citizen input channel exists at all",
  },
  {
    name: "Rio de Janeiro\u2019s \u201c1746\u201d AI citizen-service chatbot (Dialogflow + Gemini)",
    good: "Real, large-scale deployment \u2014 cuts response time from 30 min to 5 min across 30,000+ monthly conversations on urban maintenance requests",
    bad: "Faster intake, same gap: once a request is marked resolved, there\u2019s still no independent check and no record of disputed resolutions",
  },
];

const PRIMARY_TOPICS = [
  "Road Safety",
  "Pedestrian & Two-Wheeler Safety",
  "Civic Tech",
  "Government Accountability",
  "Citizen Grievance Reporting",
  "Urban Infrastructure",
  "Vision Zero / Road Deaths Prevention",
];

const SECONDARY_TOPICS = [
  "Smart Cities & Governance",
  "Open & Public Data",
  "Trust & Verification Systems",
  "Crowdsourced Safety Data",
  "Pre-Crash Accident Prevention",
  "Digital Public Services (GovTech)",
  "Road Infrastructure Audits",
  "Non-Motorized Transport (NMT)",
  "Walkability & Footpath Access",
  "Participatory / Open Governance",
  "Municipal Service Delivery",
  "Public Sector Accountability Tech",
  "Localization (English + Hindi)",
  "Progressive Web Prototype (Next.js)",
  "AI Citizen-Service Chatbots",
  "Public-Sector Oversight & Audit AI",
];

export default function ResearchPage() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-8 w-full">
      <header className="mb-8 rounded-2xl bg-gradient-to-br from-maroon-700 via-maroon-700 to-maroon-800 px-6 py-6 shadow-sm">
        <div className="flex items-center gap-2.5 mb-3">
          <div className="bg-white rounded-lg p-1.5">
            <Image
              src="/brand/icon-mark-maroon-transparent.png"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7"
              priority
            />
          </div>
          <h1 className="text-xl font-bold text-white">Research &amp; prior art</h1>
        </div>
        <p className="text-sm" style={{ color: "#f3d9e0" }}>
          Why this project exists: a side-by-side of real reporting systems we checked, and where
          every one of them still leaves the same gap open.
        </p>
        <Link
          href="/"
          className="inline-block mt-4 text-xs font-medium text-gold-300 hover:text-gold-200"
        >
          ← Back to dashboard
        </Link>
      </header>

      <section className="rounded-xl bg-white border border-neutral-200 shadow-sm p-5 mb-6">
        <h2 className="text-sm font-semibold text-maroon-800 mb-3">
          Why existing apps keep failing at this one point
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="text-left bg-maroon-700 text-white px-3 py-2 rounded-tl-md font-semibold">
                  Existing app / system
                </th>
                <th className="text-left bg-maroon-700 text-white px-3 py-2 font-semibold">
                  What it does well
                </th>
                <th className="text-left bg-maroon-700 text-white px-3 py-2 rounded-tr-md font-semibold">
                  Where it fails
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row, i) => (
                <tr key={row.name} className={i % 2 === 0 ? "bg-maroon-50/40" : "bg-white"}>
                  <td className="align-top px-3 py-2.5 border-b border-neutral-100 font-medium text-neutral-800">
                    {row.name}
                  </td>
                  <td className="align-top px-3 py-2.5 border-b border-neutral-100 text-neutral-600">
                    {row.good}
                  </td>
                  <td className="align-top px-3 py-2.5 border-b border-neutral-100 text-neutral-600">
                    {row.bad}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-neutral-400 mt-3">
          Checked against Google Cloud&rsquo;s own compiled catalog of real-world government AI
          deployments to confirm even AI-enhanced municipal reporting channels share this exact
          gap, not just the manual ones above. Full research trail in this project&rsquo;s own{" "}
          <code className="bg-maroon-50 px-1 rounded text-maroon-700">FEATURE-RESEARCH.md</code>{" "}
          and <code className="bg-maroon-50 px-1 rounded text-maroon-700">DEVLOG.md</code>.
        </p>
      </section>

      <section className="rounded-xl bg-white border border-neutral-200 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-maroon-800 mb-3">Most related topics</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {PRIMARY_TOPICS.map((topic) => (
            <span
              key={topic}
              className="text-xs font-semibold px-2.5 py-1 rounded-full bg-maroon-700 text-white"
            >
              {topic}
            </span>
          ))}
        </div>
        <h2 className="text-sm font-semibold text-maroon-800 mb-3">Also related</h2>
        <div className="flex flex-wrap gap-2">
          {SECONDARY_TOPICS.map((topic) => (
            <span
              key={topic}
              className="text-xs px-2.5 py-1 rounded-full border border-gold-400 text-gold-700 bg-gold-50"
            >
              {topic}
            </span>
          ))}
        </div>
      </section>

      <footer className="mt-10 pt-5 border-t border-neutral-200 flex items-center justify-between text-xs text-neutral-400">
        <span>Haz-Track — prototype, no backend, no real agency integration</span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
          Road Safety Hackathon
        </span>
      </footer>
    </main>
  );
}
