import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About MSMESaaS — Our Story, Mission & Team",
  description:
    "Learn about MSMESaaS — a B2B SaaS platform on a mission to empower MSMEs across India with smart, affordable business software. Our story, values, and the team behind the platform.",
  alternates: { canonical: "https://msmesaas.com/about" },
  openGraph: {
    title: "About MSMESaaS — Our Mission",
    description: "Empowering MSMEs across India with smart, affordable business software.",
    url: "https://msmesaas.com/about",
  },
};

const careerMilestones = [
  {
    org: "iSOFT R&D",
    title: "Platform Engineer — NHS Lorenzo",
    detail:
      "Core platform team for Lorenzo Regional Care, the UK's NHS system connecting health records for 30M+ patients. Worked on web framework architecture, platform design, and performance engineering alongside Microsoft and CSC at HP Performance Labs, Germany.",
    color: "#0284c7",
    abbr: "NHS",
  },
  {
    org: "Citi",
    title: "AVP — Market Risk",
    detail:
      "Architected real-time systems delivering global P&L and Risk within seconds for 100,000+ trades. Led real-time PnL ticking systems, global risk aggregation, trade cache services, and performance engineering across Derivatives, FX & IR.",
    color: "#dc2626",
    abbr: "CITI",
  },
  {
    org: "SaaS Ventures",
    title: "Co-Founder — KareInfinity & QuantoRetail ERP",
    detail:
      "Applied enterprise-scale thinking to early-stage product companies. Co-founded two focused vertical SaaS products — one in healthcare and one in retail ERP — sharpening product instincts alongside architectural depth.",
    color: "#7c3aed",
    abbr: "SAAS",
  },
  {
    org: "MSMESaaS",
    title: "CEO & Co-Founder",
    detail:
      "Building a multi-product SaaS platform for MSMEs — Momantza, Latrexa, Appointza, Dailroam, and EazySaaS. Focused on vertical SaaS for underserved industries, multi-tenant architecture, AI-assisted development, and lean team execution.",
    color: "#1aa894",
    abbr: "NOW",
  },
];

const expertise = [
  "Multi-tenant Architecture",
  "Real-time Systems",
  "Vertical SaaS",
  "Performance Engineering",
  "AI-assisted Development",
  "Platform Design",
  "Market Risk Systems",
  "Lean SaaS Execution",
];

const productsBuilt = [
  { name: "Momantza", desc: "Booking & ops SaaS for marriage halls", href: "/products/momantza" },
  { name: "Latrexa", desc: "Clinic & medical management", href: "/products/latrexa" },
  { name: "Appointza", desc: "Appointment booking platform", href: "/products/appointza" },
  { name: "Dailroam", desc: "Business workflow & travel management", href: "/products/dailroam" },
  { name: "EazySaaS", desc: "SaaS toolkit & analytics", href: "/products/eazysaas" },
];

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Customer First, Always",
    description: "Every decision starts with one question: does this make our customers more successful? Their growth is our growth.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064" />
      </svg>
    ),
    title: "Built for Bharat",
    description: "We understand the unique challenges of Indian MSMEs. We build for the real India — not a Western SaaS template.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Move Fast, Stay Reliable",
    description: "We ship every two weeks — but never at the cost of stability. Fast and reliable isn't a contradiction; it's our standard.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Security is Non-Negotiable",
    description: "Your business data is sacred. We treat security as a first-class feature — not an afterthought or compliance checkbox.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Transparent Pricing",
    description: "No hidden fees. No lock-ins. No fine-print surprises. Long-term relationships are built on trust, not traps.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Grow Together",
    description: "When our customers grow, we grow. We invest in education, onboarding, and success — beyond just software.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white py-28 overflow-hidden">
        {/* Subtle teal glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-semibold mb-6 border border-primary/30">
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              Our Story
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
              Enterprise Thinking.<br />
              <span className="text-primary">MSME Scale.</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-2xl">
              MSMESaaS was built by an engineer who spent years designing systems for the NHS and Citi —
              then asked a simple question: why can&apos;t India&apos;s 63 million small businesses get the same quality of software?
            </p>
          </div>
        </div>
      </section>

      {/* Founder Spotlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 items-start">

            {/* Left — Identity */}
            <div className="lg:col-span-2 flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Avatar */}
              <div className="relative mb-6">
                <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary to-[#138a7a] flex items-center justify-center shadow-xl">
                  <span className="text-4xl font-extrabold text-white tracking-tight">ES</span>
                </div>
                <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-gray-900">Elayaraja Sambasivam</h2>
              <p className="text-primary font-semibold mt-1 text-sm">CEO & Co-Founder, MSMESaaS</p>

              {/* Expertise tags */}
              <div className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start">
                {expertise.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Products built */}
              <div className="mt-8 w-full">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Currently Building</p>
                <div className="space-y-2">
                  {productsBuilt.map((p) => (
                    <Link
                      key={p.name}
                      href={p.href}
                      className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-primary/5 transition-all group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{p.name}</p>
                        <p className="text-xs text-gray-400 truncate">{p.desc}</p>
                      </div>
                      <svg className="w-4 h-4 text-gray-300 group-hover:text-primary ml-auto flex-shrink-0 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — Career & Philosophy */}
            <div className="lg:col-span-3">
              {/* Philosophy quote */}
              <blockquote className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 mb-10 text-white overflow-hidden">
                <div className="absolute top-4 left-6 text-7xl text-primary/20 font-serif leading-none select-none">&ldquo;</div>
                <p className="relative text-lg leading-relaxed text-gray-200 font-medium">
                  AI coding tools are transforming product velocity. With structured thinking and domain clarity,
                  it is now possible to turn ideas into working SaaS platforms in weeks — not months.
                  Small, focused teams can build scalable systems once reserved for large enterprises.
                </p>
                <footer className="mt-4 text-sm text-gray-400 font-semibold">— Elayaraja Sambasivam</footer>
              </blockquote>

              {/* Career timeline */}
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-6">Career Trajectory</h3>
              <div className="relative space-y-0">
                {/* Vertical line */}
                <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gradient-to-b from-primary via-gray-200 to-gray-100" />

                {careerMilestones.map((m, i) => (
                  <div key={m.org} className="flex gap-6 pb-8 last:pb-0 relative">
                    {/* Node */}
                    <div className="flex-shrink-0 relative z-10">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-extrabold shadow-md"
                        style={{ background: m.color }}
                      >
                        {m.abbr === "NOW" ? (
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-white" />
                          </span>
                        ) : (
                          <span className="text-[9px] font-black tracking-tight">{m.abbr}</span>
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="bg-gray-50 rounded-2xl p-5 flex-1 border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{m.title}</p>
                          <p className="text-xs font-semibold mt-0.5" style={{ color: m.color }}>{m.org}</p>
                        </div>
                        {i === careerMilestones.length - 1 && (
                          <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                            Present
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed mt-3">{m.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-widest">The Problem We Saw</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-3 mb-6">
                Great software existed. Just not for MSMEs.
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Having built systems for the NHS and Citi, we knew what great software looked like.
                  What we also saw: India&apos;s 63 million MSMEs — wedding venues drowning in Excel sheets,
                  clinics losing patients to no-shows, travel companies buried in manual expense reports.
                </p>
                <p>
                  Existing software was either enterprise-grade (too expensive and complex) or consumer-grade
                  (too basic for real business needs). Nothing in between — purpose-built, powerful, and affordable.
                </p>
                <p>
                  MSMESaaS fills that gap. Vertical products, built right, priced for the real India.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { value: "5+", label: "Products" },
                  { value: "Multi-tenant", label: "Architecture" },
                  { value: "India-first", label: "Design" },
                ].map((stat) => (
                  <div key={stat.label} className="border-l-2 border-primary pl-4">
                    <div className="text-xl font-extrabold text-gray-900">{stat.value}</div>
                    <div className="text-xs text-gray-400 mt-1 font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline visual */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
              <h3 className="font-bold text-gray-900 mb-6 text-base flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                Platform Roadmap
              </h3>
              <div className="space-y-5">
                {[
                  { label: "Momantza", desc: "Event & marriage hall management", done: true },
                  { label: "Appointza", desc: "Appointment booking & automation", done: true },
                  { label: "Latrexa", desc: "Clinic & patient management", done: true },
                  { label: "Dailroam", desc: "Business travel & expense mgmt", done: true },
                  { label: "EazySaaS", desc: "SaaS toolkit & growth analytics", done: true },
                  { label: "Next Product", desc: "Coming soon — stay tuned", done: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className={`w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center ${item.done ? "bg-primary" : "bg-gray-100 border-2 border-dashed border-gray-300"}`}>
                      {item.done && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-sm font-semibold ${item.done ? "text-gray-900" : "text-gray-400"}`}>{item.label}</span>
                      <span className="text-xs text-gray-400 ml-2">{item.desc}</span>
                    </div>
                    {item.done && <span className="text-xs text-primary font-semibold">Live</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">Principles</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-3">What We Stand For</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-sm leading-relaxed">
              Our values aren&apos;t words on a wall. They shape how we build, how we sell, and how we support customers every day.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value) => (
              <div key={value.title} className="group bg-gray-50 rounded-2xl p-6 border border-transparent hover:border-primary/20 hover:bg-white hover:shadow-md transition-all duration-200">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-200">
                  {value.icon}
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Work Together?</h2>
          <p className="text-gray-400 mb-10 leading-relaxed">
            Whether you&apos;re a business looking for the right software, or a builder who shares our vision — we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Get in Touch
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/10 transition-all"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
