import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "EazySaaS — SaaS Toolkit & Analytics Platform for Builders",
  description:
    "EazySaaS by MSMESaaS: Complete SaaS infrastructure toolkit. Subscription billing, product analytics, user management, and growth tools. Launch and scale your SaaS faster.",
  alternates: { canonical: "https://msmesaas.com/products/eazysaas" },
  openGraph: {
    title: "EazySaaS — SaaS Toolkit & Analytics Platform",
    description: "Launch and grow your SaaS product with built-in analytics, billing, and growth tools.",
    url: "https://msmesaas.com/products/eazysaas",
  },
};

export default function EazySaasPage() {
  const product = getProduct("eazysaas")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-emerald-800 to-teal-700 text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-teal-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-semibold mb-6">
                🚀 MSMESaaS — SaaS Toolkit
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
                EazySaaS
              </h1>
              <p className="text-2xl font-medium text-teal-200 mb-6">{product.tagline}</p>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-teal-700 font-bold hover:bg-teal-50 hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Start Building
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all"
                >
                  See the Platform
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/60">{product.pricingTier} · Everything to launch faster</p>
            </div>

            {/* SaaS Metrics Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold">SaaS Metrics Dashboard</p>
                <span className="text-xs text-teal-300 font-semibold">Live</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {[
                  { label: "MRR", value: "₹3.24L", change: "+18%", up: true },
                  { label: "Active Users", value: "1,842", change: "+124", up: true },
                  { label: "Churn Rate", value: "2.1%", change: "-0.4%", up: false },
                  { label: "LTV", value: "₹28,400", change: "+12%", up: true },
                ].map((metric) => (
                  <div key={metric.label} className="bg-white/10 rounded-xl p-3 border border-white/10">
                    <p className="text-xs text-white/50 mb-1">{metric.label}</p>
                    <p className="text-lg font-bold">{metric.value}</p>
                    <p className={`text-xs mt-1 font-medium ${metric.up ? "text-green-300" : "text-red-300"}`}>
                      {metric.up ? "↑" : "↓"} {metric.change} vs last month
                    </p>
                  </div>
                ))}
              </div>

              {/* MRR chart */}
              <div className="bg-white/10 rounded-xl p-3 border border-white/10">
                <p className="text-xs text-white/50 mb-2">MRR Growth (6 months)</p>
                <div className="flex items-end gap-1.5 h-12">
                  {[180, 210, 240, 260, 295, 324].map((val, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t"
                      style={{
                        height: `${(val / 324) * 100}%`,
                        background: i === 5 ? "rgba(255,255,255,0.9)" : `rgba(255,255,255,${0.2 + (i * 0.1)})`,
                      }}
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-1">
                  {["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].map((m) => (
                    <span key={m} className="text-xs text-white/40">{m}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">Everything Your SaaS Needs to Scale</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Stop building infrastructure. Focus on your product. EazySaaS handles the platform, so you can handle growth.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {product.features.map((feature, i) => (
              <div key={feature.title} className="flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-teal-50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-teal-100 group-hover:bg-teal-200 text-teal-700 flex items-center justify-center flex-shrink-0 transition-colors text-xl font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack Support */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Modern SaaS Stacks</h2>
              <p className="text-gray-500 mb-6">
                EazySaaS integrates with the tools you already love — from payment gateways to communication platforms.
              </p>
              <div className="space-y-4">
                {[
                  { category: "Payments", tools: "Razorpay, Stripe, PayU, Cashfree" },
                  { category: "Communication", tools: "SendGrid, Twilio, WhatsApp Cloud API" },
                  { category: "Analytics", tools: "Mixpanel, Segment, Google Analytics" },
                  { category: "Auth", tools: "Auth0, Firebase, Supabase, AWS Cognito" },
                  { category: "Infrastructure", tools: "AWS, GCP, Vercel, Railway" },
                ].map((item) => (
                  <div key={item.category} className="flex items-start gap-3">
                    <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-md w-28 flex-shrink-0 text-center mt-0.5">
                      {item.category}
                    </span>
                    <p className="text-sm text-gray-600">{item.tools}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Who Builds with EazySaaS?</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-2 p-3 rounded-lg bg-white border border-gray-100">
                    <svg className="w-4 h-4 text-teal-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-sm text-gray-700">{useCase}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-teal-50 rounded-xl border border-teal-200">
                <p className="text-sm font-semibold text-teal-900 mb-1">🔑 Full API Access Included</p>
                <p className="text-xs text-teal-700">
                  Complete REST API with OpenAPI docs, Postman collections, and SDKs for Node.js, Python, and PHP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-teal-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ship Your SaaS Faster with EazySaaS</h2>
          <p className="text-teal-100 mb-8">{product.pricingTier}. Everything you need from launch to scale.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-teal-700 font-bold hover:bg-teal-50 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Start Building Free
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Book Technical Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
