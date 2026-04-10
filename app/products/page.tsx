import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "All Products — MSMESaaS Suite",
  description:
    "Explore MSMESaaS's complete suite of business apps: Momantza (events), Latrexa (clinics), Appointza (bookings), Dailroam (travel), EazySaaS (SaaS toolkit). Purpose-built for MSMEs.",
  alternates: { canonical: "https://msmesaas.com/products" },
  openGraph: {
    title: "All Products — MSMESaaS Suite",
    description: "5 specialized business apps for every MSME need.",
    url: "https://msmesaas.com/products",
  },
};

const productAccents: Record<string, { gradient: string; iconBg: string; iconText: string; badge: string }> = {
  momantza: {
    gradient: "from-purple-600 to-violet-700",
    iconBg: "bg-purple-100",
    iconText: "text-purple-700",
    badge: "bg-purple-100 text-purple-700",
  },
  latrexa: {
    gradient: "from-red-500 to-rose-700",
    iconBg: "bg-red-100",
    iconText: "text-red-700",
    badge: "bg-red-100 text-red-700",
  },
  appointza: {
    gradient: "from-amber-500 to-orange-600",
    iconBg: "bg-amber-100",
    iconText: "text-amber-700",
    badge: "bg-amber-100 text-amber-700",
  },
  dailroam: {
    gradient: "from-blue-500 to-cyan-700",
    iconBg: "bg-blue-100",
    iconText: "text-blue-700",
    badge: "bg-blue-100 text-blue-700",
  },
  eazysaas: {
    gradient: "from-teal-500 to-emerald-700",
    iconBg: "bg-teal-100",
    iconText: "text-teal-700",
    badge: "bg-teal-100 text-teal-700",
  },
};

const productEmoji: Record<string, string> = {
  momantza: "🗓️",
  latrexa: "🏥",
  appointza: "⏰",
  dailroam: "✈️",
  eazysaas: "🚀",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-900 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-6">
            The MSMESaaS Suite
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
            5 Powerful Apps.<br />
            <span className="text-primary">One Unified Platform.</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
            Each MSMESaaS app is purpose-built for a specific industry, deeply integrated with
            the platform, and designed for Indian MSMEs that want enterprise features at
            startup-friendly prices.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              Start Free Trial
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-700 text-gray-300 font-semibold hover:border-gray-500 hover:text-white transition-all"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Products list */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {products.map((product, index) => {
            const accent = productAccents[product.id];
            const isEven = index % 2 === 0;

            return (
              <div
                key={product.id}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-gray-200"
              >
                <div className={`grid lg:grid-cols-5 ${isEven ? "" : "lg:flex-row-reverse"}`}>
                  {/* Color Panel */}
                  <div
                    className={`lg:col-span-2 bg-gradient-to-br ${accent.gradient} p-10 flex flex-col justify-between min-h-48 ${isEven ? "lg:order-first" : "lg:order-last"}`}
                  >
                    <div>
                      <span className="text-4xl">{productEmoji[product.id]}</span>
                      <h2 className="text-3xl font-extrabold text-white mt-4">{product.name}</h2>
                      <p className="text-white/80 mt-2 font-medium">{product.tagline}</p>
                    </div>
                    <div className="mt-8">
                      <p className="text-white/70 text-sm">{product.pricingTier}</p>
                      <Link
                        href={product.href}
                        className="mt-3 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-semibold text-sm transition-all border border-white/20"
                      >
                        Explore {product.name}
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Content Panel */}
                  <div className={`lg:col-span-3 p-8 lg:p-10 ${isEven ? "lg:order-last" : "lg:order-first"}`}>
                    <div className="mb-6">
                      <p className="text-gray-600 leading-relaxed">{product.longDescription}</p>
                    </div>

                    {/* Features grid */}
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      {product.features.map((feature) => (
                        <div key={feature.title} className="flex items-start gap-3">
                          <div className={`w-8 h-8 rounded-lg ${accent.iconBg} ${accent.iconText} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">{feature.title}</p>
                            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Target audience */}
                    <div className="flex items-center gap-2 pt-5 border-t border-gray-100">
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span className="text-xs text-gray-500">
                        <strong className="text-gray-700">Best for:</strong> {product.targetAudience}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison table teaser */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900">All Plans Include</h2>
            <p className="text-gray-500 mt-3">Every MSMESaaS app comes with these core platform features.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: "🔒", title: "Data Encryption", desc: "AES-256 encryption at rest & in transit" },
              { icon: "☁️", title: "Cloud Hosting", desc: "AWS India region with 99.9% uptime SLA" },
              { icon: "📱", title: "Mobile Apps", desc: "Native iOS & Android apps included" },
              { icon: "🔌", title: "API Access", desc: "Full REST API for custom integrations" },
              { icon: "📊", title: "Analytics Dashboard", desc: "Real-time reports and business insights" },
              { icon: "👥", title: "Team Management", desc: "Unlimited users on Business+ plans" },
              { icon: "🤝", title: "Dedicated Support", desc: "Priority email, chat & phone support" },
              { icon: "🔄", title: "Auto Backups", desc: "Daily automated backups, 30-day retention" },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-4 border border-gray-100 flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{item.icon}</span>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Not Sure Which App to Start With?</h2>
          <p className="text-gray-500 mb-8">
            Our product experts will help you identify the right solution and create a custom
            implementation plan for your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary-dark hover:shadow-lg transition-all hover:-translate-y-0.5"
            >
              Talk to an Expert
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-primary hover:text-primary transition-all"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
