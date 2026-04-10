import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Momantza — Smart Event & Venue Management Software",
  description:
    "Momantza by MSMESaaS: Complete event and venue management platform. Manage bookings, guests, budgets, and post-event analytics. Built for Indian event businesses.",
  alternates: { canonical: "https://msmesaas.com/products/momantza" },
  openGraph: {
    title: "Momantza — Smart Event & Venue Management",
    description: "End-to-end event and venue management platform for modern businesses.",
    url: "https://msmesaas.com/products/momantza",
  },
};

export default function MomantzaPage() {
  const product = getProduct("momantza")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-violet-800 to-purple-700 text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-purple-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-semibold mb-6">
                🗓️ MSMESaaS — Event & Venue
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
                Momantza
              </h1>
              <p className="text-2xl font-medium text-purple-200 mb-6">{product.tagline}</p>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-purple-700 font-bold hover:bg-purple-50 hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all"
                >
                  Book a Demo
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/60">{product.pricingTier} · No credit card required</p>
            </div>

            {/* Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-semibold">Upcoming Events</p>
                  <span className="text-xs bg-green-400/20 text-green-300 px-2 py-1 rounded-full">Live</span>
                </div>
                {[
                  { name: "Sharma Wedding Reception", venue: "Grand Ballroom A", date: "Apr 15", guests: 350, status: "Confirmed" },
                  { name: "TechConf 2026", venue: "Conference Hall B", date: "Apr 18", guests: 120, status: "Pending" },
                  { name: "Annual Corporate Gala", venue: "Rooftop Terrace", date: "Apr 22", guests: 200, status: "Confirmed" },
                ].map((event) => (
                  <div key={event.name} className="bg-white/10 rounded-xl p-3 border border-white/10">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-sm">{event.name}</p>
                        <p className="text-xs text-white/60 mt-0.5">{event.venue} · {event.date}</p>
                        <p className="text-xs text-white/50 mt-0.5">{event.guests} guests expected</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${event.status === "Confirmed" ? "bg-green-400/20 text-green-300" : "bg-yellow-400/20 text-yellow-300"}`}>
                        {event.status}
                      </span>
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-2 mt-4">
                  {[
                    { label: "This Month", value: "₹4.2L" },
                    { label: "Booked Days", value: "18/30" },
                    { label: "Satisfaction", value: "4.9★" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white/10 rounded-lg p-2 text-center">
                      <p className="text-base font-bold">{stat.value}</p>
                      <p className="text-xs text-white/60">{stat.label}</p>
                    </div>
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
            <h2 className="text-3xl font-bold text-gray-900">Everything You Need to Run Your Venue</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Momantza brings together all the tools for professional event and venue management in one seamless platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {product.features.map((feature, i) => (
              <div key={feature.title} className="flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-purple-50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-purple-100 group-hover:bg-purple-200 text-purple-700 flex items-center justify-center flex-shrink-0 transition-colors text-xl font-bold">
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

      {/* Use Cases */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Who Uses Momantza?</h2>
              <p className="text-gray-500 mb-8">
                From intimate wedding venues to large convention centers, Momantza adapts to every type of event business.
              </p>
              <ul className="space-y-3">
                {product.useCases.map((useCase) => (
                  <li key={useCase} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700 font-medium">{useCase}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Platform Integrations</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Razorpay Payments", "WhatsApp Notifications", "Google Calendar", "SMS Gateway",
                  "Tally Accounting", "Digital Invitations", "QR Code Check-in", "Email Campaigns"
                ].map((integration) => (
                  <div key={integration} className="flex items-center gap-2 p-3 rounded-lg border border-gray-100 bg-gray-50">
                    <svg className="w-4 h-4 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-sm text-gray-700 font-medium">{integration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-16 bg-purple-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Start Managing Events Like a Pro</h2>
          <p className="text-purple-200 mb-8">
            {product.pricingTier}. 14-day free trial. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-purple-700 font-bold hover:bg-purple-50 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Start Free Trial
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Schedule a Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
