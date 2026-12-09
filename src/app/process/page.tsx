import Link from "next/link";

const circuitRoles = [
  { name: "Spark", sub: "Starts ideas", color: "oklch(0.7 0.18 30)" },
  { name: "Amplifier", sub: "Wins support", color: "oklch(0.82 0.15 75)" },
  { name: "Filter", sub: "Refines ideas", color: "oklch(0.6 0.2 180)" },
  { name: "Ground", sub: "Gets work done", color: "oklch(0.55 0.2 150)" },
  { name: "Conductor", sub: "Coordinates", color: "oklch(0.6 0.2 280)" },
];

const frictionPoints = [
  "Missing role on the team",
  "Weak demand in the target market",
  "Plans with no owner",
  "Stronger demand in a neighboring market",
  "Broken handoffs between teams",
  "Stalled fundraising or sales",
];

const meWayOur = [
  {
    label: "ME",
    id: "find-me",
    title: "Find Your Me",
    color: "oklch(0.6 0.2 280)",
    points: [
      "What decisions are yours to make?",
      "Where would a partner or specialist help?",
    ],
  },
  {
    label: "WAY",
    id: "find-way",
    title: "Find Your Way",
    color: "oklch(0.82 0.15 75)",
    points: [
      "Which customers have the strongest reason to buy?",
      "What evidence supports that choice?",
    ],
  },
  {
    label: "OUR",
    id: "find-our",
    title: "Find Your Our",
    color: "oklch(0.55 0.2 160)",
    points: [
      "Who owns the work from decision to delivery?",
      "Which role or relationship is missing?",
    ],
  },
];

const steps = [
  { num: "01", label: "The Call" },
  { num: "02", label: "Flow Circuit" },
  { num: "03", label: "Build Team" },
  { num: "04", label: "10 Priorities Beyond Capital" },
  { num: "05", label: "Top 25 Targets" },
  { num: "06", label: "Start the Work" },
  { num: "07", label: "90-Day Review" },
];

const summaryRows = [
  {
    label: "What You Bring",
    text: "The problem you’re trying to solve and what needs to happen next.",
  },
  {
    label: "What We Bring",
    text: "25 years of relationships, $10B in transaction intelligence, and a specialist who knows your industry.",
  },
];

export default function ProcessPage() {
  return (
    <main>
      {/* Hero */}
      <section
        className="relative pt-32 pb-20 overflow-hidden"
        style={{ background: "var(--dark)" }}
      >
        <div className="glass-orb glass-orb-blue w-[400px] h-[400px] -top-40 -right-40" />
        <div className="glass-orb glass-orb-amber w-[300px] h-[300px] bottom-0 -left-32" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <span
              className="text-base font-semibold tracking-[0.2em] uppercase mb-4 block"
              style={{
                color: "oklch(0.82 0.15 75)",
                fontFamily: "var(--font-body)",
              }}
            >
              RampRate’s Process
            </span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How We Work With You
            </h1>
            <p
              className="text-white/90 text-lg leading-relaxed mb-8"
              style={{ fontFamily: "var(--font-body)" }}
            >
              We start by finding where work is getting stuck. Then we put the
              right people on it, make targeted introductions, and review what
              moved at 90 days.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-10">
              {[
                { value: "7", label: "Steps" },
                { value: "90", label: "Days to review" },
                { value: "25", label: "Years of experience" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-4">
                  <div
                    className="text-2xl font-bold mb-1"
                    style={{
                      color: "oklch(0.82 0.15 75)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-base text-white/90"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href="#find-me"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-lg border-2 hover:bg-white/10 transition-all"
                style={{
                  borderColor: "oklch(0.6 0.2 280)",
                  background: "oklch(0.6 0.2 280 / 0.1)",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="oklch(0.6 0.2 280)"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 10-16 0" />
                </svg>
                <span
                  className="text-base font-bold tracking-wider uppercase text-white"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Find Your{" "}
                  <span style={{ color: "oklch(0.90 0.05 80)" }}>Me</span>
                </span>
              </a>
              <a
                href="#find-way"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-lg border-2 hover:bg-white/10 transition-all"
                style={{
                  borderColor: "oklch(0.82 0.15 75)",
                  background: "oklch(0.82 0.15 75 / 0.1)",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="oklch(0.82 0.15 75)"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
                <span
                  className="text-base font-bold tracking-wider uppercase text-white"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Find Your{" "}
                  <span style={{ color: "oklch(0.90 0.05 80)" }}>Way</span>
                </span>
              </a>
              <a
                href="#find-our"
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-lg border-2 hover:bg-white/10 transition-all"
                style={{
                  borderColor: "oklch(0.55 0.2 160)",
                  background: "oklch(0.55 0.2 160 / 0.1)",
                }}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="oklch(0.55 0.2 160)"
                  strokeWidth="2"
                >
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87" />
                  <path d="M16 3.13a4 4 0 010 7.75" />
                </svg>
                <span
                  className="text-base font-bold tracking-wider uppercase text-white"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Find Your{" "}
                  <span style={{ color: "oklch(0.90 0.05 80)" }}>Our</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Me / Way / Our */}
      <section
        id="me-way-our"
        className="relative section-dark py-20 sm:py-28 scroll-mt-20 overflow-hidden"
      >
        <div className="glass-orb glass-orb-blue w-[350px] h-[350px] -top-40 -right-40" />
        <div className="glass-orb glass-orb-amber w-[200px] h-[200px] bottom-20 -left-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-16">
            <span
              className="text-base tracking-[0.3em] uppercase text-white/90 mb-4 block"
              style={{ fontFamily: "var(--font-body)" }}
            >
              The Journey
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Start With Your Role, Market, and Team
            </h2>
            <p
              className="mt-5 text-base sm:text-lg text-white/90 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-body)" }}
            >
              We look at who makes decisions, where customers see value, and who
              can carry the work through.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {meWayOur.map((item) => (
              <div
                key={item.label}
                id={item.id}
                className="glass-card p-7 relative overflow-hidden scroll-mt-24"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: item.color }}
                />
                <div className="flex items-center justify-between mb-6">
                  <h3
                    className="text-4xl font-bold"
                    style={{
                      color: "oklch(0.90 0.05 80)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {item.label}
                  </h3>
                </div>
                <h4
                  className="text-base font-bold uppercase tracking-wider text-white mb-5"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.title}
                </h4>
                <ul className="space-y-3">
                  {item.points.map((p, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2.5 text-base text-white/90"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <span className="text-white/20 mt-0.5">-</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Phase 1 · Diagnose */}
      <section
        id="flow-circuit"
        className="relative section-warm py-20 sm:py-28 scroll-mt-20 overflow-hidden"
      >
        <div className="glass-orb glass-orb-rust w-[300px] h-[300px] -bottom-32 -right-32" />
        <div className="glass-orb glass-orb-amber w-[180px] h-[180px] top-10 -left-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-14">
            <span
              className="text-base font-semibold tracking-[0.2em] uppercase"
              style={{
                color: "oklch(0.55 0.15 30)",
                fontFamily: "var(--font-body)",
              }}
            >
              Phase 1 · Diagnose
            </span>
            <h2
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Find Where the Work Gets Stuck
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card-warm p-7">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
                  style={{ background: "oklch(0.55 0.2 190 / 0.1)" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(0.55 0.2 190)"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013 6.68a2 2 0 012-2.18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L9.91 11.5a16 16 0 006.29 6.29l1.14-1.14a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-base font-bold tracking-wider"
                    style={{
                      color: "oklch(0.55 0.2 190)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    01
                  </span>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    The Call
                  </h3>
                </div>
              </div>
              <p
                className="text-base leading-relaxed mb-4"
                style={{
                  color: "oklch(0.35 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Tell us what you’re trying to accomplish and where progress
                stopped. We come back within 48 hours with an initial
                assessment.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: "oklch(0.45 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                We look at who owns the work, whether the offer fits the market,
                and where deals or funding conversations stall.
              </p>
            </div>
            <div className="glass-card-warm p-7">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
                  style={{ background: "oklch(0.82 0.15 75 / 0.1)" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(0.82 0.15 75)"
                    strokeWidth="2"
                  >
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-base font-bold tracking-wider"
                    style={{
                      color: "oklch(0.45 0.10 75)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    02
                  </span>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Flow Circuit Assessment
                  </h3>
                </div>
              </div>
              <p
                className="text-base leading-relaxed mb-4"
                style={{
                  color: "oklch(0.35 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                We use Flow Circuit to see who generates ideas, tests them, gets
                people on board, and follows through.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: "oklch(0.45 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                We look for stalled handoffs and unclear ownership, then
                estimate what those delays cost.
              </p>
            </div>
          </div>
          <div className="mt-10">
            <h3
              className="text-base font-bold tracking-[0.2em] uppercase mb-5"
              style={{
                color: "oklch(0.45 0.02 50)",
                fontFamily: "var(--font-body)",
              }}
            >
              The Circuit Roles
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {circuitRoles.map((role) => (
                <div
                  key={role.name}
                  className="rounded-lg p-4 text-center"
                  style={{
                    backgroundColor: `color-mix(in oklch, ${role.color} 12%, oklch(0.97 0.01 80))`,
                  }}
                >
                  <div
                    className="text-base font-bold"
                    style={{
                      color: "oklch(0.30 0.04 50)",
                      fontFamily: "var(--font-display)",
                    }}
                  >
                    {role.name}
                  </div>
                  <div
                    className="text-base mt-0.5"
                    style={{
                      color: "oklch(0.45 0.02 50)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {role.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10">
            <h3
              className="text-base font-bold tracking-[0.2em] uppercase mb-4"
              style={{
                color: "oklch(0.45 0.02 50)",
                fontFamily: "var(--font-body)",
              }}
            >
              Common Friction Points We Find
            </h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {frictionPoints.map((fp) => (
                <div
                  key={fp}
                  className="flex items-center gap-2.5 text-base"
                  style={{
                    color: "oklch(0.35 0.02 50)",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(0.55 0.15 30)"
                    strokeWidth="2"
                    className="shrink-0"
                  >
                    <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <span>{fp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Phase 2 · Plan */}
      <section className="relative section-dark py-20 sm:py-28 overflow-hidden">
        <div className="glass-orb glass-orb-blue w-[280px] h-[280px] top-10 -right-32" />
        <div className="glass-orb glass-orb-rust w-[200px] h-[200px] -bottom-20 left-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-14">
            <span
              className="text-base tracking-[0.3em] uppercase text-white/90 mb-4 block"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Phase 2 · Plan
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Choose the Team and Targets
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                num: "03",
                title: "Assemble the Team",
                p1: "RampRate principals lead the work. We bring in a specialist who knows your industry.",
                p2: "When the assessment shows a gap in your team, we identify who can fill it.",
              },
              {
                num: "04",
                title: "10 Priorities Beyond Capital",
                p1: "We ask what would move the business forward: a first customer, a channel partner, a key hire, or another specific need.",
                p2: "We rank those needs with you before we make introductions.",
              },
              {
                num: "05",
                title: "Top 25 Targets",
                p1: "We shortlist 25 prospects or partners from our network based on what you need and why each conversation makes sense.",
                p2: "We use existing relationships to make the introductions.",
              },
            ].map((item) => (
              <div key={item.num} className="glass-card p-7">
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="text-base font-bold tracking-wider"
                    style={{
                      color: "oklch(0.55 0.2 190)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {item.num}
                  </span>
                </div>
                <h3
                  className="text-lg font-bold text-white mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-base text-white/90 leading-relaxed mb-4"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.p1}
                </p>
                <p
                  className="text-base text-white/90 leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.p2}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Phase 3 - Execute */}
      <section className="relative section-warm py-20 sm:py-28 overflow-hidden">
        <div className="glass-orb glass-orb-amber w-[300px] h-[300px] -top-32 -left-32" />
        <div className="glass-orb glass-orb-rust w-[180px] h-[180px] bottom-20 right-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-14">
            <span
              className="text-base font-semibold tracking-[0.2em] uppercase"
              style={{
                color: "oklch(0.55 0.15 30)",
                fontFamily: "var(--font-body)",
              }}
            >
              Phase 3 · Deliver
            </span>
            <h2
              className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold leading-tight tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Make the Introductions and Track Progress
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card-warm p-7">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
                  style={{ background: "oklch(0.55 0.2 190 / 0.1)" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(0.55 0.2 190)"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-base font-bold tracking-wider"
                    style={{
                      color: "oklch(0.55 0.2 190)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    06
                  </span>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Start the Work
                  </h3>
                </div>
              </div>
              <p
                className="text-base leading-relaxed mb-4"
                style={{
                  color: "oklch(0.35 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                Once we agree on the scope, we make introductions and help move
                negotiations forward. A RampRate principal joins every call, and
                you get a weekly progress report.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{
                  color: "oklch(0.45 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                We use what we learn from those conversations to adjust the
                target list and focus on the opportunities that are moving.
              </p>
            </div>
            <div className="glass-card-warm p-7">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center"
                  style={{ background: "oklch(0.55 0.2 160 / 0.1)" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="oklch(0.55 0.2 160)"
                    strokeWidth="2"
                  >
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z" />
                    <path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z" />
                  </svg>
                </div>
                <div>
                  <span
                    className="text-base font-bold tracking-wider"
                    style={{
                      color: "oklch(0.55 0.2 160)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    07
                  </span>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    90-Day Checkpoint
                  </h3>
                </div>
              </div>
              <p
                className="text-base leading-relaxed mb-4"
                style={{
                  color: "oklch(0.35 0.02 50)",
                  fontFamily: "var(--font-body)",
                }}
              >
                At 90 days, we review the results with you. If we haven’t
                delivered measurable results, you can end the engagement without
                penalty.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <p
              className="text-base font-bold tracking-[0.2em] uppercase mb-3"
              style={{
                color: "oklch(0.55 0.15 30)",
                fontFamily: "var(--font-body)",
              }}
            >
              The Economics
            </p>
            <div
              className="flex flex-wrap gap-x-6 gap-y-2 text-base"
              style={{
                color: "oklch(0.35 0.02 50)",
                fontFamily: "var(--font-body)",
              }}
            >
              <span>$15K–$50K/month</span>
              <span style={{ color: "oklch(0.7 0.02 50)" }}>·</span>
              <span>Equity-forward available</span>
              <span style={{ color: "oklch(0.7 0.02 50)" }}>·</span>
              <span>Industry specialist: about 20% of the fee</span>
              <span style={{ color: "oklch(0.7 0.02 50)" }}>·</span>
              <span>Clawbacks</span>
              <span style={{ color: "oklch(0.7 0.02 50)" }}>·</span>
              <span>Historical: 20X multiplier</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Seven Steps at a Glance */}
      <section className="relative section-dark py-20 sm:py-28 overflow-hidden">
        <div className="glass-orb glass-orb-amber w-[350px] h-[350px] -bottom-40 -right-40" />
        <div className="glass-orb glass-orb-blue w-[200px] h-[200px] top-20 -left-20" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Seven Steps at a Glance
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-7 mb-14">
            {steps.map((step) => (
              <div key={step.num} className="flex flex-col items-center">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-white font-bold text-base"
                  style={{
                    background: "oklch(0.55 0.2 190)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {step.num}
                </div>
                <span
                  className="mt-2 text-base text-white/90 text-center max-w-28"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            {summaryRows.map((row) => (
              <div
                key={row.label}
                className="glass-card flex flex-col sm:flex-row gap-4 sm:gap-8 p-5"
              >
                <div className="sm:w-44 shrink-0">
                  <span
                    className="text-base font-bold uppercase tracking-wider"
                    style={{
                      color: "oklch(0.55 0.2 190)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {row.label}
                  </span>
                </div>
                <p
                  className="text-base text-white/90 leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {row.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[oklch(0.32_0.12_270)] py-20 sm:py-28">
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tell Us Where You’re Stuck
          </h2>
          <p
            className="mt-6 text-base sm:text-lg text-white/90 max-w-xl mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            A RampRate principal responds within 24 hours.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-md text-base font-semibold bg-white hover:bg-white/90 transition-all shadow-lg"
              style={{
                color: "oklch(0.25 0.15 260)",
                fontFamily: "var(--font-body)",
              }}
            >
              Talk to a RampRate Principal
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
