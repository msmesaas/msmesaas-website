import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Latrexa — Clinic & Medical Practice Management Software",
  description:
    "Latrexa by MSMESaaS: HIPAA-compliant clinic management platform for doctors and healthcare providers. Electronic health records, appointment scheduling, billing, and telemedicine.",
  alternates: { canonical: "https://msmesaas.com/products/latrexa" },
  openGraph: {
    title: "Latrexa — Clinic & Medical Practice Management",
    description: "Complete healthcare management system for clinics and medical practices.",
    url: "https://msmesaas.com/products/latrexa",
  },
};

export default function LatrexaPage() {
  const product = getProduct("latrexa")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-red-900 via-rose-800 to-red-700 text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-rose-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-semibold mb-6">
                🏥 MSMESaaS — Healthcare
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
                Latrexa
              </h1>
              <p className="text-2xl font-medium text-red-200 mb-6">{product.tagline}</p>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-red-700 font-bold hover:bg-red-50 hover:shadow-lg transition-all hover:-translate-y-0.5"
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
              <p className="mt-4 text-sm text-white/60">{product.pricingTier} · NABH-ready · Secure</p>
            </div>

            {/* EHR Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold">Patient Dashboard</p>
                <span className="text-xs bg-green-400/20 text-green-300 px-2 py-1 rounded-full">Today</span>
              </div>
              <div className="space-y-2 mb-4">
                {[
                  { name: "Meera Rao", age: 34, issue: "Diabetes Follow-up", time: "10:30 AM", status: "In Progress" },
                  { name: "Arjun Singh", age: 45, issue: "Hypertension Review", time: "11:00 AM", status: "Waiting" },
                  { name: "Sunita Devi", age: 62, issue: "Orthopedic Consult", time: "11:30 AM", status: "Scheduled" },
                ].map((patient) => (
                  <div key={patient.name} className="bg-white/10 rounded-xl p-3 border border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-sm">{patient.name} <span className="text-white/50 font-normal">({patient.age})</span></p>
                        <p className="text-xs text-white/60 mt-0.5">{patient.issue} · {patient.time}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                        patient.status === "In Progress" ? "bg-green-400/20 text-green-300" :
                        patient.status === "Waiting" ? "bg-yellow-400/20 text-yellow-300" :
                        "bg-blue-400/20 text-blue-300"
                      }`}>
                        {patient.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "Today's OPD", value: "24" },
                  { label: "Pending Bills", value: "₹18K" },
                  { label: "Avg. Wait", value: "12 min" },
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
            <h2 className="text-3xl font-bold text-gray-900">Complete Healthcare Management Suite</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Everything your clinic needs to deliver better patient care while running a smoother practice.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {product.features.map((feature, i) => (
              <div key={feature.title} className="flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-red-50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-red-100 group-hover:bg-red-200 text-red-700 flex items-center justify-center flex-shrink-0 transition-colors text-xl font-bold">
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

      {/* Compliance & Security */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Built for Healthcare Compliance</h2>
              <p className="text-gray-500 mb-8">
                Latrexa is designed with healthcare privacy and security standards at its core, so you can focus on patient care.
              </p>
              <div className="space-y-4">
                {[
                  { title: "Data Privacy Compliant", desc: "Follows Indian DPDP Act and healthcare data guidelines" },
                  { title: "Audit Trail", desc: "Complete log of all patient record access and modifications" },
                  { title: "Role-Based Access", desc: "Control who sees what — doctors, nurses, admin staff, billing" },
                  { title: "Encrypted Records", desc: "All patient data encrypted at rest and in transit" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Who Uses Latrexa?</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-2 p-3 rounded-lg bg-white border border-gray-100">
                    <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className="text-sm text-gray-700">{useCase}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-red-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Modernize Your Medical Practice Today</h2>
          <p className="text-red-200 mb-8">{product.pricingTier}. 14-day free trial. Dedicated healthcare onboarding specialist.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-red-700 font-bold hover:bg-red-50 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Start Free Trial
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Talk to Healthcare Expert
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
