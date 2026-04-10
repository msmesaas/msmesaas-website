import type { Metadata } from "next";
import Link from "next/link";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Dailroam — Business Travel & Expense Management Software",
  description:
    "Dailroam by MSMESaaS: Streamline business travel and expense management. Book travel, capture receipts, manage approvals, and get real-time spend analytics. Built for Indian businesses.",
  alternates: { canonical: "https://msmesaas.com/products/dailroam" },
  openGraph: {
    title: "Dailroam — Travel & Expense Management",
    description: "Streamline business travel bookings and expense reporting for your team.",
    url: "https://msmesaas.com/products/dailroam",
  },
};

export default function DailroamPage() {
  const product = getProduct("dailroam")!;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-cyan-800 to-blue-700 text-white py-24 lg:py-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-white blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-cyan-300 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-white/90 text-sm font-semibold mb-6">
                ✈️ MSMESaaS — Travel & Expense
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
                Dailroam
              </h1>
              <p className="text-2xl font-medium text-cyan-200 mb-6">{product.tagline}</p>
              <p className="text-lg text-white/75 leading-relaxed mb-8 max-w-lg">
                {product.longDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 hover:shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Start Free Trial
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all"
                >
                  Request Demo
                </Link>
              </div>
              <p className="mt-4 text-sm text-white/60">{product.pricingTier} · Eliminate manual expense reports</p>
            </div>

            {/* Expense Dashboard Mockup */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold">Expense Overview — April</p>
                <span className="text-xs bg-blue-400/20 text-blue-200 px-2 py-1 rounded-full">₹ INR</span>
              </div>

              {/* Spend bars */}
              <div className="space-y-3 mb-4">
                {[
                  { category: "Flights", amount: "₹48,500", pct: 75 },
                  { category: "Hotels", amount: "₹32,000", pct: 50 },
                  { category: "Local Travel", amount: "₹12,800", pct: 20 },
                  { category: "Meals", amount: "₹8,400", pct: 13 },
                ].map((item) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-white/80">{item.category}</span>
                      <span className="font-semibold">{item.amount}</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent expenses */}
              <div className="space-y-2">
                <p className="text-xs text-white/50 font-semibold uppercase tracking-wider">Pending Approvals</p>
                {[
                  { name: "Rahul M.", desc: "Indigo DEL-BOM · Apr 12", amount: "₹5,400", urgent: true },
                  { name: "Preethi S.", desc: "Bangalore Marriott · Apr 14", amount: "₹8,200", urgent: false },
                ].map((exp) => (
                  <div key={exp.name} className="bg-white/10 rounded-lg p-2.5 flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {exp.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium">{exp.name}</p>
                      <p className="text-xs text-white/50 truncate">{exp.desc}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs font-bold">{exp.amount}</p>
                      {exp.urgent && <p className="text-xs text-yellow-300">Urgent</p>}
                    </div>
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
            <h2 className="text-3xl font-bold text-gray-900">End-to-End Travel & Expense Control</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              From booking to reimbursement, Dailroam automates the entire travel expense lifecycle for your team.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {product.features.map((feature, i) => (
              <div key={feature.title} className="flex gap-5 p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-blue-100 group-hover:bg-blue-200 text-blue-700 flex items-center justify-center flex-shrink-0 transition-colors text-xl font-bold">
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

      {/* Policy & Compliance */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Policy Enforcement, Automatically</h2>
              <p className="text-gray-500 mb-6">
                Set your travel policy once. Dailroam enforces it every time — no awkward conversations required.
              </p>
              <div className="space-y-4">
                {[
                  { title: "Travel Policy Rules", desc: "Define per-diem limits, hotel star ratings, booking windows, and preferred vendors" },
                  { title: "Out-of-Policy Alerts", desc: "Employees get instant alerts when booking outside policy, with override request option" },
                  { title: "Multi-Level Approvals", desc: "Configure approval chains by department, amount, or destination — fully automated" },
                  { title: "GST Input Credit", desc: "Automatic GST extraction from invoices to maximize input tax credit claims" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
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
              <h3 className="text-xl font-bold text-gray-900 mb-4">Industries We Serve</h3>
              <div className="grid grid-cols-2 gap-3">
                {product.useCases.map((useCase) => (
                  <div key={useCase} className="flex items-center gap-2 p-3 rounded-lg bg-white border border-gray-100">
                    <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span className="text-sm text-gray-700">{useCase}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <p className="text-sm font-semibold text-blue-900 mb-1">💳 Corporate Cards Integration</p>
                <p className="text-xs text-blue-700">
                  Connect HDFC, ICICI, or SBI corporate cards for automatic expense syncing — no more manual entry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Take Control of Business Travel Spend</h2>
          <p className="text-blue-200 mb-8">{product.pricingTier}. Save 20%+ on average travel costs in the first quarter.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-all hover:-translate-y-0.5 hover:shadow-lg">
              Start Free Trial
            </Link>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all">
              Talk to Finance Expert
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
