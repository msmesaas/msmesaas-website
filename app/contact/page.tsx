import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact MSMESaaS — Get in Touch, Book a Demo, or Start Free Trial",
  description:
    "Contact the MSMESaaS team for product demos, sales inquiries, or support. Reach us at support@msmesaas.com or +91 97900 52444. Based in India.",
  alternates: { canonical: "https://msmesaas.com/contact" },
  openGraph: {
    title: "Contact MSMESaaS",
    description: "Get in touch with our team for demos, sales, and support.",
    url: "https://msmesaas.com/contact",
  },
};

const contactChannels = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email Us",
    value: "support@msmesaas.com",
    href: "mailto:support@msmesaas.com",
    note: "We reply within 4 business hours",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Call Us",
    value: "+91 97900 52444",
    href: "tel:+919790052444",
    note: "Mon–Sat, 9 AM – 7 PM IST",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 3H3v18l4-4h14V3z" />
      </svg>
    ),
    label: "Live Chat",
    value: "Start a conversation",
    href: "#chat",
    note: "Typically responds in under 5 minutes",
    color: "text-green-600",
    bg: "bg-green-50",
  },
];

const offices = [
  {
    city: "Chennai",
    type: "Headquarters",
    address: "123 Anna Salai, Nandanam, Chennai 600 035, Tamil Nadu",
    flag: "🏢",
  },
  {
    city: "Bengaluru",
    type: "Engineering Hub",
    address: "456 Outer Ring Road, Marathahalli, Bengaluru 560 037, Karnataka",
    flag: "💻",
  },
];

const faqs = [
  {
    q: "Is there a free trial available?",
    a: "Yes! Every MSMESaaS product comes with a 14-day free trial — no credit card required. You get full access to all features during the trial.",
  },
  {
    q: "Can I use multiple MSMESaaS products together?",
    a: "Absolutely. All MSMESaaS products share a common platform, so data flows seamlessly between apps. We also offer bundle pricing for multiple products.",
  },
  {
    q: "Do you offer onboarding support?",
    a: "Yes, every new customer gets a dedicated onboarding specialist for the first 30 days. We also offer optional premium implementation services for complex setups.",
  },
  {
    q: "Is my data stored in India?",
    a: "Yes. All customer data is stored in AWS data centers located in India (Mumbai region), fully compliant with Indian data protection regulations.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept credit/debit cards, UPI, net banking, and NEFT/RTGS for annual plans. All payments are processed securely via Razorpay.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel at any time. Monthly plans end at the billing cycle. Annual plans are eligible for a pro-rated refund within 30 days of purchase.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-semibold mb-6">
            Get in Touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Whether you&apos;re ready to start your free trial, want a product demo, or have a
            question — our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact channels */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-6 mb-16">
            {contactChannels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="block bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md hover:border-gray-200 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl ${channel.bg} ${channel.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {channel.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{channel.label}</h3>
                <p className={`font-semibold text-sm ${channel.color} mb-1`}>{channel.value}</p>
                <p className="text-xs text-gray-400">{channel.note}</p>
              </a>
            ))}
          </div>

          {/* Contact Form + Info */}
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h2>
              <p className="text-gray-500 mb-8 text-sm">Fill out the form and we&apos;ll get back to you within one business day.</p>

              <form className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-gray-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      placeholder="Arjun"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      placeholder="Sharma"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="arjun@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Acme Pvt. Ltd."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="product" className="block text-sm font-semibold text-gray-700 mb-2">
                    Product of Interest
                  </label>
                  <select
                    id="product"
                    name="product"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Select a product...</option>
                    <option value="momantza">Momantza — Event & Venue Management</option>
                    <option value="latrexa">Latrexa — Clinic & Medical Management</option>
                    <option value="appointza">Appointza — Appointment Booking</option>
                    <option value="dailroam">Dailroam — Travel & Expense Management</option>
                    <option value="eazysaas">EazySaaS — SaaS Toolkit & Analytics</option>
                    <option value="multiple">Multiple Products / Bundle</option>
                    <option value="other">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="inquiry" className="block text-sm font-semibold text-gray-700 mb-2">
                    Type of Inquiry
                  </label>
                  <select
                    id="inquiry"
                    name="inquiry"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-white"
                  >
                    <option value="">Select inquiry type...</option>
                    <option value="demo">Book a Product Demo</option>
                    <option value="trial">Start Free Trial</option>
                    <option value="pricing">Pricing & Plans</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership Inquiry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell us about your business and what you're looking for..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary-dark hover:shadow-lg transition-all hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                >
                  Send Message →
                </button>

                <p className="text-xs text-gray-400 text-center">
                  By submitting this form, you agree to our{" "}
                  <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
                  We&apos;ll never share your information with third parties.
                </p>
              </form>
            </div>

            {/* Right sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Offices */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Our Offices</h3>
                <div className="space-y-4">
                  {offices.map((office) => (
                    <div key={office.city} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                      <div className="flex items-center gap-2 mb-2">
                        <span>{office.flag}</span>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{office.city}</p>
                          <p className="text-xs text-primary font-medium">{office.type}</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{office.address}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response time */}
              <div className="bg-primary/5 rounded-xl p-5 border border-primary/20">
                <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Our Response Times
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { channel: "Email", time: "4 hours" },
                    { channel: "Live Chat", time: "5 minutes" },
                    { channel: "Phone", time: "Immediate" },
                    { channel: "Support Ticket", time: "1 business day" },
                  ].map((item) => (
                    <div key={item.channel} className="flex justify-between">
                      <span className="text-gray-600">{item.channel}</span>
                      <span className="font-semibold text-gray-900">{item.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business hours */}
              <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-3">Business Hours</h3>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday – Friday</span>
                    <span className="font-semibold text-gray-900">9 AM – 7 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-semibold text-gray-900">10 AM – 5 PM IST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sunday</span>
                    <span className="text-gray-400">Closed (email monitored)</span>
                  </div>
                </div>
                <p className="text-xs text-primary mt-3 font-medium">
                  🌐 Critical support available 24/7 for Enterprise customers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <p className="text-gray-500 mt-3">Quick answers to common questions before you reach out.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
