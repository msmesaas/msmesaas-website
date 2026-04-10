import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — MSMESaaS",
  description:
    "MSMESaaS Terms of Service: The agreement between you and MSMESaaS governing your use of our platform and products. Please read carefully before using our services.",
  alternates: { canonical: "https://msmesaas.com/terms" },
};

export default function TermsPage() {
  const lastUpdated = "January 1, 2026";

  return (
    <>
      {/* Header */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Terms of Service</h1>
          <p className="text-gray-400">Last updated: {lastUpdated}</p>
          <p className="text-gray-400 mt-2 text-sm">
            Please read these terms carefully. By using MSMESaaS, you agree to be bound by them.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* TOC */}
            <aside className="lg:w-56 flex-shrink-0">
              <div className="sticky top-24">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Contents</p>
                <nav className="space-y-2">
                  {[
                    "1. Acceptance",
                    "2. Services",
                    "3. Account Registration",
                    "4. Payment Terms",
                    "5. Acceptable Use",
                    "6. Intellectual Property",
                    "7. Data & Privacy",
                    "8. Confidentiality",
                    "9. Warranties & Disclaimers",
                    "10. Limitation of Liability",
                    "11. Indemnification",
                    "12. Term & Termination",
                    "13. Governing Law",
                    "14. Changes to Terms",
                    "15. Contact",
                  ].map((item) => (
                    <a
                      key={item}
                      href={`#t-section-${item.split(".")[0]}`}
                      className="block text-sm text-gray-500 hover:text-primary transition-colors py-0.5"
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Terms content */}
            <div className="flex-1 prose-content">
              <div id="t-section-1">
                <h2>1. Acceptance of Terms</h2>
                <p>
                  These Terms of Service (&ldquo;Terms&rdquo;) constitute a legally binding agreement between you
                  (&ldquo;Customer&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) and MSMESaaS Private Limited (&ldquo;MSMESaaS&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;),
                  a company incorporated in India.
                </p>
                <p>
                  By accessing or using MSMESaaS services, you confirm that: (a) you have read and
                  understood these Terms; (b) you are authorized to enter into this agreement on
                  behalf of your organization; and (c) you agree to be bound by these Terms.
                </p>
                <p>
                  If you do not agree to these Terms, you must not access or use our services.
                </p>
              </div>

              <div id="t-section-2">
                <h2>2. Services</h2>
                <p>
                  MSMESaaS provides a suite of cloud-based business software applications including
                  Momantza, Latrexa, Appointza, Dailroam, and EazySaaS (collectively, the &ldquo;Services&rdquo;).
                </p>
                <p>The Services are provided on an &ldquo;as a service&rdquo; basis, and include:</p>
                <ul>
                  <li>Access to the software applications via web browser and mobile apps</li>
                  <li>Data storage and processing as described in each product&apos;s documentation</li>
                  <li>Standard customer support as per your subscription plan</li>
                  <li>Software updates and security patches</li>
                </ul>
                <p>
                  We reserve the right to modify, update, or discontinue any feature of the Services
                  with reasonable notice. We will not materially reduce the core functionality of the
                  Services during your subscription term without your consent.
                </p>
              </div>

              <div id="t-section-3">
                <h2>3. Account Registration</h2>
                <p>To use MSMESaaS, you must:</p>
                <ul>
                  <li>Register for an account with accurate, current, and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Promptly notify us of any unauthorized access or security breach</li>
                  <li>Take responsibility for all activities under your account</li>
                </ul>
                <p>
                  You may not share account credentials or allow multiple individuals to use a single
                  licensed user account. We may suspend accounts that violate this requirement.
                </p>
                <p>
                  You must be at least 18 years of age and legally capable of entering into binding
                  contracts to create an account. Business accounts must be registered by an authorized
                  representative of the organization.
                </p>
              </div>

              <div id="t-section-4">
                <h2>4. Payment Terms</h2>
                <h3>4.1 Fees</h3>
                <p>
                  Subscription fees are as listed on our pricing page at the time of purchase.
                  All fees are in Indian Rupees (INR) unless otherwise stated, and are exclusive of
                  applicable taxes (including GST).
                </p>

                <h3>4.2 Billing Cycles</h3>
                <p>
                  Monthly subscriptions are billed at the beginning of each billing cycle.
                  Annual subscriptions are billed in advance for the full year and receive a
                  discount as displayed at purchase.
                </p>

                <h3>4.3 Payment Methods</h3>
                <p>
                  We accept credit/debit cards, UPI, net banking, and NEFT/RTGS for annual plans.
                  All payments are processed securely through Razorpay. By providing payment information,
                  you authorize us to charge the applicable fees.
                </p>

                <h3>4.4 Late Payments</h3>
                <p>
                  If payment is not received by the due date, we may suspend access to your account
                  after a 7-day grace period. Accounts suspended for non-payment may be terminated
                  after 30 days.
                </p>

                <h3>4.5 Refund Policy</h3>
                <p>
                  Monthly subscriptions are non-refundable. Annual subscriptions are eligible for
                  a pro-rated refund within 30 days of purchase. After 30 days, annual subscriptions
                  are non-refundable. We may make exceptions at our sole discretion for extraordinary circumstances.
                </p>

                <h3>4.6 Price Changes</h3>
                <p>
                  We will provide at least 30 days&apos; notice before changing subscription prices.
                  Price changes take effect at the next renewal date.
                </p>
              </div>

              <div id="t-section-5">
                <h2>5. Acceptable Use</h2>
                <p>You agree not to use the Services to:</p>
                <ul>
                  <li>Violate any applicable laws, regulations, or third-party rights</li>
                  <li>Upload, transmit, or store unlawful, harmful, or offensive content</li>
                  <li>Attempt to gain unauthorized access to our systems or other accounts</li>
                  <li>Conduct security testing without prior written authorization</li>
                  <li>Engage in data scraping, crawling, or harvesting without permission</li>
                  <li>Use the Services to send unsolicited communications (spam)</li>
                  <li>Reverse engineer, decompile, or attempt to extract source code</li>
                  <li>Resell or sublicense the Services without our express written consent</li>
                  <li>Interfere with or disrupt the integrity or performance of the Services</li>
                  <li>Impersonate any person or entity</li>
                </ul>
                <p>
                  Violation of this section may result in immediate termination of your account without
                  refund and may subject you to legal action.
                </p>
              </div>

              <div id="t-section-6">
                <h2>6. Intellectual Property</h2>
                <h3>6.1 Our IP</h3>
                <p>
                  MSMESaaS and its licensors retain all intellectual property rights in the Services,
                  including software, design, trademarks, documentation, and all derivatives thereof.
                  These Terms do not grant you any right, title, or interest in our intellectual property.
                </p>

                <h3>6.2 Your Data</h3>
                <p>
                  You retain all intellectual property rights in the data you upload to the Services
                  (&ldquo;Customer Data&rdquo;). By using the Services, you grant us a limited, non-exclusive license
                  to process, store, and transmit your Customer Data solely to provide the Services.
                </p>

                <h3>6.3 Feedback</h3>
                <p>
                  Any feedback, suggestions, or ideas you provide about the Services may be used by us
                  freely without obligation or compensation to you.
                </p>
              </div>

              <div id="t-section-7">
                <h2>7. Data & Privacy</h2>
                <p>
                  Our collection and use of personal data is governed by our{" "}
                  <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>,
                  which is incorporated into these Terms by reference.
                </p>
                <p>
                  For business customers who process personal data of their own customers through our
                  Services, we act as a Data Processor. You remain the Data Controller and are responsible
                  for ensuring appropriate legal bases for processing that data.
                </p>
                <p>
                  We implement industry-standard security measures to protect your data, as detailed in our
                  Privacy Policy and Security documentation.
                </p>
              </div>

              <div id="t-section-8">
                <h2>8. Confidentiality</h2>
                <p>
                  Each party agrees to keep confidential any proprietary or non-public information
                  disclosed by the other party in connection with the Services (&ldquo;Confidential Information&rdquo;).
                </p>
                <p>
                  Confidential Information does not include information that: (a) is or becomes publicly
                  known through no fault of the receiving party; (b) was independently developed without
                  use of confidential information; or (c) must be disclosed by law or court order.
                </p>
                <p>
                  Confidentiality obligations survive termination of these Terms for a period of 3 years.
                </p>
              </div>

              <div id="t-section-9">
                <h2>9. Warranties & Disclaimers</h2>
                <p>
                  MSMESaaS warrants that the Services will perform materially in accordance with our
                  documentation and that we will implement reasonable security measures.
                </p>
                <p>
                  EXCEPT AS EXPRESSLY STATED, THE SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; WITHOUT WARRANTIES
                  OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS
                  FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SERVICES
                  WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF HARMFUL COMPONENTS.
                </p>
              </div>

              <div id="t-section-10">
                <h2>10. Limitation of Liability</h2>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, MSMESAAS SHALL NOT BE LIABLE FOR ANY INDIRECT,
                  INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS,
                  DATA, BUSINESS, OR GOODWILL.
                </p>
                <p>
                  OUR TOTAL LIABILITY TO YOU FOR ANY CLAIM ARISING FROM OR RELATED TO THESE TERMS
                  OR THE SERVICES SHALL NOT EXCEED THE FEES PAID BY YOU IN THE 12 MONTHS PRECEDING
                  THE EVENT GIVING RISE TO THE CLAIM.
                </p>
                <p>
                  These limitations apply regardless of the legal theory (contract, tort, strict liability,
                  etc.) and even if we have been advised of the possibility of such damages.
                </p>
              </div>

              <div id="t-section-11">
                <h2>11. Indemnification</h2>
                <p>
                  You agree to indemnify, defend, and hold harmless MSMESaaS and its officers, directors,
                  employees, and agents from any claims, liabilities, damages, costs, and expenses
                  (including reasonable attorneys&apos; fees) arising from: (a) your use of the Services;
                  (b) your violation of these Terms; (c) your violation of any applicable law or
                  third-party right; or (d) content or data you upload to the Services.
                </p>
              </div>

              <div id="t-section-12">
                <h2>12. Term & Termination</h2>
                <p>
                  These Terms remain in effect until terminated. Your subscription continues until
                  cancelled by you or terminated by us.
                </p>
                <p>
                  You may cancel your subscription at any time through your account settings.
                  Cancellation takes effect at the end of the current billing period.
                </p>
                <p>
                  We may suspend or terminate your account immediately if you: (a) materially breach
                  these Terms; (b) fail to pay fees when due; (c) engage in fraudulent or illegal
                  activities; or (d) insolvent proceedings are commenced.
                </p>
                <p>
                  Upon termination, you will have 30 days to export your Customer Data. After this
                  period, we may delete your data in accordance with our Privacy Policy.
                </p>
              </div>

              <div id="t-section-13">
                <h2>13. Governing Law & Dispute Resolution</h2>
                <p>
                  These Terms are governed by the laws of India, without regard to conflict of law
                  principles. The courts of Chennai, Tamil Nadu shall have exclusive jurisdiction over
                  any disputes arising from these Terms.
                </p>
                <p>
                  We encourage resolving disputes through direct negotiation. If negotiation fails,
                  disputes shall be referred to binding arbitration under the Arbitration and
                  Conciliation Act, 1996 of India, with proceedings in Chennai in the English language.
                </p>
              </div>

              <div id="t-section-14">
                <h2>14. Changes to Terms</h2>
                <p>
                  We may update these Terms from time to time. We will notify you of material changes
                  via email and/or a prominent notice in the platform at least 30 days before the
                  changes take effect.
                </p>
                <p>
                  Your continued use of the Services after the effective date of revised Terms
                  constitutes your acceptance of the changes. If you disagree, you must stop using
                  the Services and cancel your subscription before the changes take effect.
                </p>
              </div>

              <div id="t-section-15">
                <h2>15. Contact Information</h2>
                <p>For questions about these Terms, please contact us:</p>
                <ul>
                  <li>Email: <a href="mailto:legal@msmesaas.com" className="text-primary hover:underline">legal@msmesaas.com</a></li>
                  <li>Support: <a href="mailto:support@msmesaas.com" className="text-primary hover:underline">support@msmesaas.com</a></li>
                  <li>Phone: <a href="tel:+919790052444" className="text-primary hover:underline">+91 97900 52444</a></li>
                  <li>Address: MSMESaaS Private Limited, Chennai, Tamil Nadu, India</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              These Terms were last updated on {lastUpdated}.
            </p>
            <div className="flex gap-4">
              <Link href="/privacy" className="text-sm text-primary hover:underline">Privacy Policy</Link>
              <Link href="/contact" className="text-sm text-primary hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
