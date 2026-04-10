import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Appointza — Online Appointment Booking Software for Businesses",
  description:
    "Appointza by MSMESaaS: Smart appointment booking platform for service businesses. 24/7 online booking, automated reminders, staff management. Reduce no-shows by 60%.",
  alternates: { canonical: "https://msmesaas.com/products/appointza" },
  openGraph: {
    title: "Appointza — Smart Appointment Booking Platform",
    description: "Effortless online appointment booking for service-based businesses.",
    url: "https://msmesaas.com/products/appointza",
  },
};

export default function AppointazaPage() {
  const product = getProduct("appointza")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-800 via-orange-700 to-amber-600 text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-amber-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-semibold mb-6">
                ⏰ MSMESaaS — Booking Platform
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
                Appointza
              </h1>
              <p className="text-2xl font-medium text-amber-200 mb-6">{product.tagline}</p>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-amber-700 font-bold hover:bg-amber-50 hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all"
                >
                  See Live Demo
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/60">{product.pricingTier} · Reduce no-shows by 60%</p>
            </div>

            {/* Booking Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <p className="font-semibold mb-4">Today&apos;s Appointments</p>
              <div className="space-y-2 mb-4">
                {[
                  { name: "Kavya Menon", service: "Hair Color & Cut", staff: "Priya", time: "10:00 AM", duration: "90 min" },
                  { name: "Rohit Gupta", service: "Beard Styling", staff: "Amit", time: "11:30 AM", duration: "30 min" },
                  { name: "Anjali Shah", service: "Facial Treatment", staff: "Sneha", time: "12:00 PM", duration: "60 min" },
                  { name: "Vikram Nair", service: "Hair Cut", staff: "Priya", time: "02:00 PM", duration: "45 min" },
                ].map((apt) => (
                  <div key={apt.name} className="bg-white/10 rounded-lg p-2.5 border border-white/10 flex items-center gap-3">
                    <div className="text-center w-14 flex-shrink-0">
                      <p className="text-xs font-bold">{apt.time}</p>
                      <p className="text-xs text-white/50">{apt.duration}</p>
                    </div>
                    <div className="h-8 w-px bg-white/20" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{apt.name}</p>
                      <p className="text-xs text-white/60 truncate">{apt.service} · {apt.staff}</p>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Today", value: "12" },
                  { label: "No-shows", value: "0" },
                  { label: "Revenue", value: "₹8.4K" },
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
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900">Never Lose a Booking Again</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Appointza gives your customers the convenience of booking anytime, while giving you full control over your schedule.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {product.features.map((feature, i) => (
              <div key={feature.title} className="flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-amber-50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-amber-100 group-hover:bg-amber-200 text-amber-700 flex items-center justify-center flex-shrink-0 transition-colors text-xl font-bold">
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

      {/* Use Cases + Numbers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Results Our Customers See</h2>
              <div className="space-y-6">
                {[
                  { metric: "60%", label: "Reduction in no-shows", desc: "Automated SMS & WhatsApp reminders keep customers informed and accountable" },
                  { metric: "3x", label: "More online bookings", desc: "24/7 booking availability means you capture customers even when you're closed" },
                  { metric: "2 hrs", label: "Saved daily on admin", desc: "No more manual scheduling, call-backs, or WhatsApp back-and-forth" },
                ].map((result) => (
                  <div key={result.label} className="flex gap-4">
                    <div className="text-3xl font-extrabold text-amber-600 w-16 flex-shrink-0">{result.metric}</div>
                    <div>
                      <p className="font-bold text-gray-900">{result.label}</p>
                      <p className="text-sm text-gray-500 mt-1">{result.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Perfect For</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-2 p-3 rounded-lg bg-white border border-gray-100">
                    <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-gray-700">{useCase}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                <p className="text-sm font-semibold text-amber-900 mb-1">🔗 Booking Widget</p>
                <p className="text-xs text-amber-700">
                  Embed your Appointza booking widget on your website, Instagram, or WhatsApp Business — one link, everywhere.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-amber-600 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Start Booking More Clients Today</h2>
          <p className="text-amber-100 mb-8">{product.pricingTier}. Set up your booking page in under 15 minutes.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-amber-700 font-bold hover:bg-amber-50 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Start Free Trial
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Watch Demo Video
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
