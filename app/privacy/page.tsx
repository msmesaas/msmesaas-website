import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — MSMESaaS",
  description:
    "MSMESaaS Privacy Policy: How we collect, use, and protect your personal data. Compliant with the Indian Digital Personal Data Protection Act (DPDP Act) 2023.",
  alternates: { canonical: "https://msmesaas.com/privacy" },
};

export default function PrivacyPage() {
  const lastUpdated = "January 1, 2026";

  return (
    <>
      {/* Header */}
      <section className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Privacy Policy</h1>
          <p className="text-gray-400">Last updated: {lastUpdated}</p>
          <p className="text-gray-400 mt-2 text-sm">
            This policy applies to MSMESaaS and all its products: Momantza, Latrexa, Appointza, Dailroam, and EazySaaS.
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
                    "1. Introduction",
                    "2. Information We Collect",
                    "3. How We Use Information",
                    "4. Information Sharing",
                    "5. Data Security",
                    "6. Data Retention",
                    "7. Your Rights",
                    "8. Cookies",
                    "9. Children's Privacy",
                    "10. Contact Us",
                  ].map((item) => (
                    <a
                      key={item}
                      href={`#section-${item.split(".")[0]}`}
                      className="block text-sm text-gray-500 hover:text-primary transition-colors py-0.5"
                    >
                      {item}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Policy content */}
            <div className="flex-1 prose-content">
              <div id="section-1">
                <h2>1. Introduction</h2>
                <p>
                  MSMESaaS (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy and handling your personal
                  data with care and transparency. This Privacy Policy explains how we collect, use,
                  disclose, and safeguard your information when you use our platform and products.
                </p>
                <p>
                  We comply with the Digital Personal Data Protection Act (DPDP Act) 2023 of India,
                  and where applicable, the General Data Protection Regulation (GDPR) for customers
                  in the European Economic Area.
                </p>
                <p>
                  By using MSMESaaS, you consent to the data practices described in this policy.
                  If you do not agree, please discontinue use of our services.
                </p>
              </div>

              <div id="section-2">
                <h2>2. Information We Collect</h2>
                <h3>2.1 Information You Provide</h3>
                <p>We collect information you directly provide to us when you:</p>
                <ul>
                  <li>Create an account or sign up for our services</li>
                  <li>Fill out forms, surveys, or contact us</li>
                  <li>Subscribe to our newsletters or marketing communications</li>
                  <li>Engage with our customer support team</li>
                </ul>
                <p>This information may include: name, email address, phone number, company name, billing information, and any other information you choose to provide.</p>

                <h3>2.2 Information Collected Automatically</h3>
                <p>When you use our platform, we automatically collect:</p>
                <ul>
                  <li><strong>Usage Data:</strong> Pages visited, features used, time spent, clicks, and interactions</li>
                  <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                  <li><strong>Log Data:</strong> Server logs, error reports, and performance data</li>
                  <li><strong>Location Data:</strong> General location derived from IP address (city/country level)</li>
                </ul>

                <h3>2.3 Customer Data</h3>
                <p>
                  When you use our products (e.g., Latrexa for patient records), you may input data
                  about your own customers, patients, or employees. We process this data solely on
                  your behalf as a data processor, and you remain the data controller responsible for
                  ensuring appropriate consent from your end users.
                </p>
              </div>

              <div id="section-3">
                <h2>3. How We Use Information</h2>
                <p>We use collected information to:</p>
                <ul>
                  <li>Provide, operate, and improve our products and services</li>
                  <li>Process transactions and send transaction notifications</li>
                  <li>Send administrative communications (product updates, security alerts)</li>
                  <li>Send marketing communications (you can opt out at any time)</li>
                  <li>Analyze usage patterns to improve product performance and user experience</li>
                  <li>Detect, prevent, and respond to fraud, abuse, and security incidents</li>
                  <li>Comply with legal obligations and enforce our terms</li>
                  <li>Provide customer support and respond to inquiries</li>
                </ul>

                <h3>Legal Bases for Processing</h3>
                <p>We process your personal data under the following legal bases:</p>
                <ul>
                  <li><strong>Contract:</strong> Processing necessary to provide services you&apos;ve requested</li>
                  <li><strong>Consent:</strong> Where you&apos;ve explicitly agreed to specific processing</li>
                  <li><strong>Legitimate Interests:</strong> For security, fraud prevention, and service improvement</li>
                  <li><strong>Legal Obligation:</strong> Compliance with applicable laws and regulations</li>
                </ul>
              </div>

              <div id="section-4">
                <h2>4. Information Sharing</h2>
                <p>
                  We do not sell, rent, or trade your personal information to third parties.
                  We may share information with:
                </p>
                <ul>
                  <li><strong>Service Providers:</strong> Trusted vendors who assist in operating our platform (cloud hosting, payment processing, email delivery) under strict data processing agreements</li>
                  <li><strong>Business Partners:</strong> With your consent, for features that require integration with partner services</li>
                  <li><strong>Legal Authorities:</strong> When required by law, court order, or to protect rights and safety</li>
                  <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets, with continued privacy protections</li>
                </ul>

                <p>All third-party service providers are contractually bound to handle your data securely and only for the specified purpose.</p>
              </div>

              <div id="section-5">
                <h2>5. Data Security</h2>
                <p>We implement comprehensive security measures including:</p>
                <ul>
                  <li>AES-256 encryption for data at rest</li>
                  <li>TLS 1.3 encryption for all data in transit</li>
                  <li>Multi-factor authentication for all internal access</li>
                  <li>Regular penetration testing by independent security firms</li>
                  <li>SOC 2 Type II certification (in progress)</li>
                  <li>ISO 27001 compliant security management</li>
                  <li>Automated threat detection and incident response</li>
                  <li>Employee security training and background verification</li>
                </ul>
                <p>
                  In the event of a data breach affecting your personal data, we will notify you
                  within 72 hours of becoming aware, as required by applicable regulations.
                </p>
              </div>

              <div id="section-6">
                <h2>6. Data Retention</h2>
                <p>We retain your data for as long as necessary to:</p>
                <ul>
                  <li>Provide our services to you (account data retained while account is active)</li>
                  <li>Comply with legal obligations (typically 7 years for financial records)</li>
                  <li>Resolve disputes and enforce agreements</li>
                </ul>
                <p>
                  After account termination, we delete or anonymize personal data within 90 days,
                  except where longer retention is required by law. You may request earlier deletion
                  (see Your Rights section).
                </p>
              </div>

              <div id="section-7">
                <h2>7. Your Rights</h2>
                <p>Under the DPDP Act 2023 and applicable privacy laws, you have the right to:</p>
                <ul>
                  <li><strong>Access:</strong> Request a copy of all personal data we hold about you</li>
                  <li><strong>Correction:</strong> Request correction of inaccurate or incomplete data</li>
                  <li><strong>Deletion:</strong> Request deletion of your personal data (right to erasure)</li>
                  <li><strong>Portability:</strong> Receive your data in a structured, machine-readable format</li>
                  <li><strong>Objection:</strong> Object to processing for marketing or legitimate interests</li>
                  <li><strong>Restriction:</strong> Request limited processing in certain circumstances</li>
                  <li><strong>Withdraw Consent:</strong> Withdraw consent at any time where processing is consent-based</li>
                </ul>
                <p>
                  To exercise your rights, contact our Data Protection Officer at{" "}
                  <a href="mailto:privacy@msmesaas.com" className="text-primary hover:underline">
                    privacy@msmesaas.com
                  </a>{" "}
                  or through your account settings. We respond to all requests within 30 days.
                </p>
              </div>

              <div id="section-8">
                <h2>8. Cookies & Tracking</h2>
                <p>We use cookies and similar technologies to:</p>
                <ul>
                  <li><strong>Essential Cookies:</strong> Required for the platform to function (session management, security)</li>
                  <li><strong>Analytics Cookies:</strong> Understand how users interact with our platform (can be disabled)</li>
                  <li><strong>Marketing Cookies:</strong> Deliver relevant advertisements (requires your consent)</li>
                </ul>
                <p>
                  You can manage cookie preferences through our Cookie Consent banner or your browser settings.
                  Note that disabling essential cookies may impair platform functionality.
                </p>
              </div>

              <div id="section-9">
                <h2>9. Children&apos;s Privacy</h2>
                <p>
                  MSMESaaS is a B2B platform intended for business use by adults (18+). We do not
                  knowingly collect personal data from children under 18. If we discover we have
                  inadvertently collected such data, we will delete it immediately. If you believe
                  we have collected data from a minor, please contact us immediately.
                </p>
              </div>

              <div id="section-10">
                <h2>10. Contact Us</h2>
                <p>For privacy-related questions, data requests, or to reach our Data Protection Officer:</p>
                <ul>
                  <li>Email: <a href="mailto:privacy@msmesaas.com" className="text-primary hover:underline">privacy@msmesaas.com</a></li>
                  <li>General: <a href="mailto:support@msmesaas.com" className="text-primary hover:underline">support@msmesaas.com</a></li>
                  <li>Phone: <a href="tel:+919790052444" className="text-primary hover:underline">+91 97900 52444</a></li>
                </ul>
                <p>
                  If you are unsatisfied with our response, you may lodge a complaint with the
                  Data Protection Board of India or your local data protection authority.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              This policy was last updated on {lastUpdated}. We may update it periodically and will notify you of material changes.
            </p>
            <div className="flex gap-4">
              <Link href="/terms" className="text-sm text-primary hover:underline">Terms of Service</Link>
              <Link href="/contact" className="text-sm text-primary hover:underline">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
