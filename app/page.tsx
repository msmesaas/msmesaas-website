import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "MSMESaaS — One Platform. Many Business Apps.",
  description:
    "MSMESaaS empowers MSMEs across India with a suite of specialized business apps — event management, clinic software, appointment booking, travel management, and SaaS analytics.",
  alternates: { canonical: "https://msmesaas.com" },
};

const productIcons: Record<string, React.ReactNode> = {
  momantza: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  latrexa: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  appointza: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  dailroam: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  eazysaas: (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
};

const productColors: Record<string, { bg: string; text: string; border: string }> = {
  momantza: { bg: "bg-purple-50", text: "text-purple-700", border: "border-purple-200" },
  latrexa: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  appointza: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  dailroam: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  eazysaas: { bg: "bg-teal-50", text: "text-teal-700", border: "border-teal-200" },
};

// JSON-LD structured data for Organization
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MSMESaaS",
  url: "https://msmesaas.com",
  logo: "https://msmesaas.com/logo.png",
  description:
    "B2B SaaS platform offering a suite of specialized business apps for MSMEs across India.",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-97900-52444",
    contactType: "customer support",
    email: "support@msmesaas.com",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi"],
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  sameAs: [
    "https://twitter.com/msmesaas",
    "https://linkedin.com/company/msmesaas",
    "https://facebook.com/msmesaas",
  ],
};

export default function HomePage() {
  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden bg-white min-h-[calc(100vh-64px)] flex items-center">
        {/* Background gradient */}
        <div className="absolute inset-0 mesh-bg" />
        {/* Decorative circles */}
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-primary/4 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Copy */}
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-semibold text-primary">Built for Indian MSMEs</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight tracking-tight">
                One Platform.{" "}
                <span className="text-primary">All Your</span>
                <br />
                Business Apps.
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-gray-500 leading-relaxed max-w-lg">
                MSMESaaS gives growing businesses a suite of powerful, affordable software apps —
                from event management to clinics, booking to expense tracking.
                <strong className="text-gray-700"> All in one place.</strong>
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-primary text-white font-bold text-base transition-all duration-200 hover:bg-primary-dark hover:shadow-xl hover:-translate-y-0.5"
                >
                  Explore Products
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border-2 border-gray-200 text-gray-700 font-bold text-base transition-all duration-200 hover:border-primary hover:text-primary hover:-translate-y-0.5"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Book a Demo
                </Link>
              </div>

              {/* Trust signals */}
              <div className="mt-10 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {["A", "B", "C", "D"].map((l, i) => (
                    <div
                      key={l}
                      className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                      style={{
                        background: ["#1aa894", "#7c3aed", "#dc2626", "#0284c7"][i],
                      }}
                    >
                      {l}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  <strong className="text-gray-800">1,000+ businesses</strong> already growing with MSMESaaS
                </p>
              </div>
            </div>

            {/* Right: Dashboard Mockup */}
            <div className="relative">
              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden" style={{ aspectRatio: "4/3" }}>
                {/* Window chrome */}
                <div className="flex items-center gap-1.5 px-4 py-3 bg-gray-50 border-b border-gray-100">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="flex-1 mx-4">
                    <div className="h-5 rounded-md bg-gray-200 text-xs flex items-center px-2 text-gray-400 font-mono">
                      app.msmesaas.com
                    </div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div className="flex h-full">
                  {/* Sidebar */}
                  <div className="mockup-sidebar w-14 flex flex-col items-center py-4 gap-3">
                    {[
                      "M", "L", "A", "D", "E"
                    ].map((letter, i) => (
                      <div
                        key={letter}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${i === 0 ? "bg-white text-primary" : "text-white/70 hover:bg-white/10"}`}
                      >
                        {letter}
                      </div>
                    ))}
                  </div>

                  {/* Main content */}
                  <div className="flex-1 p-4 bg-gray-50 overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="h-3 w-24 bg-gray-800 rounded" />
                        <div className="h-2 w-16 bg-gray-300 rounded mt-1" />
                      </div>
                      <div className="h-7 w-20 rounded-lg bg-primary flex items-center justify-center">
                        <div className="h-2 w-12 bg-white/80 rounded" />
                      </div>
                    </div>

                    {/* Stat cards */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                      {[
                        { label: "Revenue", value: "₹2.4L", color: "text-primary", bar: "w-3/4" },
                        { label: "Bookings", value: "143", color: "text-purple-600", bar: "w-1/2" },
                        { label: "Active", value: "89%", color: "text-blue-600", bar: "w-4/5" },
                      ].map((stat) => (
                        <div key={stat.label} className="mockup-card p-3">
                          <div className="h-2 w-10 bg-gray-200 rounded mb-2" />
                          <div className={`text-sm font-bold ${stat.color}`}>{stat.value}</div>
                          <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className={`h-full ${stat.bar} rounded-full mockup-bar`} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Chart area */}
                    <div className="mockup-card p-3 mb-2">
                      <div className="h-2 w-20 bg-gray-200 rounded mb-3" />
                      <div className="flex items-end gap-1.5 h-16">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-t transition-all"
                            style={{
                              height: `${h}%`,
                              background: i === 10 ? "#1aa894" : `rgba(26, 168, 148, ${0.15 + (h / 100) * 0.3})`,
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* List */}
                    <div className="mockup-card p-3">
                      <div className="space-y-2">
                        {[
                          { w: "w-24", color: "bg-green-400" },
                          { w: "w-32", color: "bg-blue-400" },
                          { w: "w-20", color: "bg-purple-400" },
                        ].map((item, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
                            <div className={`h-2 ${item.w} bg-gray-200 rounded`} />
                            <div className="ml-auto h-2 w-8 bg-gray-100 rounded" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -left-6 top-1/3 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 flex items-center gap-3 animate-float">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-800">New Booking</p>
                  <p className="text-xs text-gray-500">Appointza</p>
                </div>
              </div>

              <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3" style={{ animationDelay: "2s" }}>
                <p className="text-xs text-gray-500 mb-1">Monthly Revenue</p>
                <p className="text-lg font-bold text-primary">+34%</p>
                <div className="flex items-center gap-1 mt-1">
                  <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs text-green-600 font-medium">vs last month</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          STATS BAR
      ═══════════════════════════════════════ */}
      <section className="bg-gray-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {[
              { value: "5+", label: "Business Apps", icon: "⚡" },
              { value: "1,000+", label: "Businesses Served", icon: "🏢" },
              { value: "99.9%", label: "Uptime SLA", icon: "🛡️" },
              { value: "24/7", label: "Customer Support", icon: "💬" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-white">{stat.value}</div>
                <div className="text-sm text-gray-400 mt-1 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PRODUCTS GRID
      ═══════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Our Product Suite
            </span>
            <h2 className="section-title">Specialized Apps for Every Business Need</h2>
            <p className="section-subtitle mx-auto text-center">
              From managing events to running clinics, each MSMESaaS app is purpose-built
              with deep domain expertise for your specific industry.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => {
              const colors = productColors[product.id];
              return (
                <Link
                  key={product.id}
                  href={product.href}
                  className="group block bg-white rounded-2xl border border-gray-100 p-6 hover:border-primary hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${colors.bg} ${colors.text} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {productIcons[product.id]}
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm font-medium text-gray-500 mb-3">{product.tagline}</p>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{product.description}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">{product.pricingTier}</span>
                    <span className="flex items-center gap-1 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
                      Learn More
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </Link>
              );
            })}

            {/* View All Card */}
            <Link
              href="/products"
              className="group flex flex-col items-center justify-center bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200 p-6 hover:border-primary hover:bg-primary/5 transition-all duration-300 min-h-[220px]"
            >
              <div className="w-12 h-12 rounded-xl bg-white border border-gray-200 flex items-center justify-center mb-4 group-hover:border-primary group-hover:scale-110 transition-all duration-300">
                <svg className="w-6 h-6 text-gray-400 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <p className="font-semibold text-gray-600 group-hover:text-primary transition-colors">View All Products</p>
              <p className="text-sm text-gray-400 mt-1">Compare features & pricing</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHY MSMESAAS
      ═══════════════════════════════════════ */}
      <section className="section-padding bg-surface">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Why Choose Us
            </span>
            <h2 className="section-title">Built for Businesses That Mean Business</h2>
            <p className="section-subtitle mx-auto text-center">
              We combine enterprise-grade reliability with startup-level agility
              — so you get the best of both worlds.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: "Enterprise Security",
                description:
                  "Bank-grade 256-bit encryption, SOC 2 compliance, role-based access controls, and automatic data backups. Your business data is always safe.",
                color: "text-primary",
                bg: "bg-primary/10",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Mobile First",
                description:
                  "Every app is designed mobile-first. Access your business from anywhere — native apps for iOS & Android, with offline capabilities built in.",
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                ),
                title: "Rapid Deployment",
                description:
                  "Go live in hours, not months. Our guided onboarding, data import tools, and dedicated support team get you up and running at record speed.",
                color: "text-purple-600",
                bg: "bg-purple-50",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Affordable Pricing",
                description:
                  "Pay only for what you use. Flexible monthly and annual plans designed for Indian MSME budgets — no hidden fees, no lock-ins.",
                color: "text-green-600",
                bg: "bg-green-50",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ),
                title: "Seamless Integrations",
                description:
                  "Connect with tools you already use — Razorpay, WhatsApp, Google Calendar, Tally, Zoho, and 50+ more integrations out of the box.",
                color: "text-orange-600",
                bg: "bg-orange-50",
              },
              {
                icon: (
                  <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: "24/7 Dedicated Support",
                description:
                  "Your success is our priority. Access expert support via phone, email, and chat — in English, Hindi, and regional languages.",
                color: "text-pink-600",
                bg: "bg-pink-50",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${item.bg} ${item.color} mb-4`}>
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════ */}
      <section className="section-padding bg-white">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Simple Onboarding
            </span>
            <h2 className="section-title">Get Started in 3 Simple Steps</h2>
            <p className="section-subtitle mx-auto text-center">
              No complex setup. No IT team needed. Just pick your app and start working smarter.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary/30 via-primary to-primary/30" />

            {[
              {
                step: "01",
                title: "Choose Your App",
                description:
                  "Browse our suite of 5 specialized business apps and select the one that fits your needs. Start with one or bundle multiple.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                ),
              },
              {
                step: "02",
                title: "Onboard in Minutes",
                description:
                  "Our guided setup wizard walks you through configuration. Import your data, invite your team, and customize your workspace.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
              {
                step: "03",
                title: "Grow Your Business",
                description:
                  "With automation handling the busywork, focus on growth. Use real-time analytics to make smarter decisions every day.",
                icon: (
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
              },
            ].map((step, index) => (
              <div key={step.step} className="flex flex-col items-center text-center relative">
                {/* Step circle */}
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white mb-6 shadow-lg shadow-primary/30">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed max-w-xs">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-bold text-base hover:bg-primary-dark hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Your Free Trial
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <section className="section-padding bg-surface">
        <div className="section-container">
          <div className="text-center mb-14">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-4">
              Customer Stories
            </span>
            <h2 className="section-title">Businesses Love MSMESaaS</h2>
            <p className="section-subtitle mx-auto text-center">
              Join thousands of businesses across India that have transformed their operations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Momantza completely transformed how we manage our wedding venue. We went from messy spreadsheets to a beautifully organized system. Bookings are up 40% since we started.",
                name: "Priya Sharma",
                title: "Owner, The Grand Celebration Banquet",
                location: "Mumbai, Maharashtra",
                rating: 5,
                product: "Momantza",
                productColor: "text-purple-600",
                initials: "PS",
                avatarColor: "#7c3aed",
              },
              {
                quote:
                  "Latrexa has been a game-changer for our multi-doctor clinic. Patient records, appointments, and billing all in one place. Our staff saves 3+ hours every day on admin work.",
                name: "Dr. Rajesh Kumar",
                title: "Chief Medical Officer, Arogya Clinic",
                location: "Bengaluru, Karnataka",
                rating: 5,
                product: "Latrexa",
                productColor: "text-red-600",
                initials: "RK",
                avatarColor: "#dc2626",
              },
              {
                quote:
                  "Appointza cut our no-shows by 60% with automated WhatsApp reminders. Our salon revenue increased by 28% in just 3 months. Best investment we made this year.",
                name: "Neha Patel",
                title: "Founder, Glamour Studio",
                location: "Ahmedabad, Gujarat",
                rating: 5,
                product: "Appointza",
                productColor: "text-amber-600",
                initials: "NP",
                avatarColor: "#d97706",
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className="text-gray-600 text-sm leading-relaxed flex-1 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3 mt-6 pt-5 border-t border-gray-100">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: testimonial.avatarColor }}
                  >
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-xs text-gray-500">{testimonial.title}</p>
                    <p className="text-xs text-gray-400">{testimonial.location}</p>
                  </div>
                  <span className={`ml-auto text-xs font-semibold ${testimonial.productColor} bg-gray-50 px-2 py-1 rounded-md`}>
                    {testimonial.product}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA BANNER
      ═══════════════════════════════════════ */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="relative rounded-3xl overflow-hidden text-white text-center py-20 px-8"
            style={{ background: "linear-gradient(135deg, #1aa894 0%, #0f766e 60%, #115e59 100%)" }}
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-white blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl translate-x-1/3 translate-y-1/3" />
            </div>

            <div className="relative">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6">
                🚀 Limited Time: 3 Months Free on Annual Plans
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-6 leading-tight">
                Ready to Transform<br />Your Business?
              </h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
                Join 1,000+ businesses across India already using MSMESaaS to work smarter,
                save time, and grow faster. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold text-base hover:bg-gray-50 hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  Start Free Trial
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/40 text-white font-bold text-base hover:border-white hover:bg-white/10 transition-all duration-200"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Talk to Sales
                </Link>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-white/70 text-sm">
                {["No setup fees", "Cancel anytime", "14-day free trial", "Indian data centers"].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
