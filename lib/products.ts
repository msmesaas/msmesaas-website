export interface Product {
  id: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  color: string;
  colorLight: string;
  href: string;
  icon: string;
  features: Feature[];
  useCases: string[];
  targetAudience: string;
  pricingTier: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const products: Product[] = [
  {
    id: "momantza",
    name: "Momantza",
    tagline: "Smart Event & Venue Management",
    description:
      "End-to-end event and venue management platform for modern businesses.",
    longDescription:
      "Momantza is a comprehensive event and venue management solution designed for event planners, venue owners, and hospitality businesses. From booking management to guest coordination and post-event analytics, Momantza streamlines every aspect of your event operations.",
    color: "#7c3aed",
    colorLight: "#ede9fe",
    href: "/products/momantza",
    icon: "calendar",
    targetAudience: "Event planners, venue owners, hospitality businesses",
    pricingTier: "Starting at ₹2,999/month",
    features: [
      {
        title: "Venue Booking Management",
        description:
          "Real-time availability calendar, instant booking confirmation, and automated conflict resolution for seamless venue scheduling.",
        icon: "building",
      },
      {
        title: "Guest & RSVP Tracking",
        description:
          "Track guest lists, manage RSVPs, send automated reminders, and generate digital tickets with QR code check-ins.",
        icon: "users",
      },
      {
        title: "Event Budget & Invoicing",
        description:
          "Manage event budgets, track expenses, generate professional invoices, and accept online payments all in one place.",
        icon: "dollar",
      },
      {
        title: "Post-Event Analytics",
        description:
          "Detailed reports on attendance, revenue, feedback scores, and operational metrics to improve future events.",
        icon: "chart",
      },
    ],
    useCases: [
      "Wedding venues and planners",
      "Conference centers",
      "Corporate event management",
      "Sports and entertainment venues",
      "Community halls and clubs",
    ],
  },
  {
    id: "latrexa",
    name: "Latrexa",
    tagline: "Clinic & Medical Practice Management",
    description:
      "Complete healthcare management system for clinics and medical practices.",
    longDescription:
      "Latrexa is a HIPAA-compliant clinic management platform that helps doctors, clinics, and healthcare providers digitize and optimize their practice operations. From patient records to billing and telemedicine, Latrexa covers it all.",
    color: "#dc2626",
    colorLight: "#fee2e2",
    href: "/products/latrexa",
    icon: "medical",
    targetAudience: "Doctors, clinics, diagnostic centers, hospitals",
    pricingTier: "Starting at ₹3,499/month",
    features: [
      {
        title: "Electronic Health Records",
        description:
          "Secure digital patient records with complete medical history, prescriptions, lab reports, and treatment plans accessible anywhere.",
        icon: "file-medical",
      },
      {
        title: "Appointment Scheduling",
        description:
          "Smart scheduling with automated reminders, waitlist management, and multi-doctor calendar coordination.",
        icon: "calendar-check",
      },
      {
        title: "Billing & Insurance",
        description:
          "Automated billing, insurance claim processing, payment tracking, and GST-compliant invoicing for healthcare practices.",
        icon: "receipt",
      },
      {
        title: "Telemedicine Integration",
        description:
          "Built-in video consultation capabilities, e-prescriptions, and remote patient monitoring for hybrid care delivery.",
        icon: "video",
      },
    ],
    useCases: [
      "General practitioner clinics",
      "Specialty hospitals",
      "Dental practices",
      "Diagnostic laboratories",
      "Physiotherapy centers",
    ],
  },
  {
    id: "appointza",
    name: "Appointza",
    tagline: "Smart Appointment Booking Platform",
    description:
      "Effortless online appointment booking for service-based businesses.",
    longDescription:
      "Appointza empowers service-based businesses to offer 24/7 online booking to their customers. With intelligent scheduling, automated notifications, and seamless integrations, Appointza eliminates scheduling chaos and maximizes your booking capacity.",
    color: "#d97706",
    colorLight: "#fef3c7",
    href: "/products/appointza",
    icon: "clock",
    targetAudience: "Salons, consultants, coaches, service businesses",
    pricingTier: "Starting at ₹999/month",
    features: [
      {
        title: "24/7 Online Booking",
        description:
          "Let customers book appointments anytime from your website, social media, or custom booking page — no back-and-forth required.",
        icon: "globe",
      },
      {
        title: "Smart Scheduling Engine",
        description:
          "Intelligent time slot management with buffer times, staff availability, and service duration optimization.",
        icon: "cog",
      },
      {
        title: "Automated Reminders",
        description:
          "Reduce no-shows by 60% with automated SMS, email, and WhatsApp reminders sent at the right time.",
        icon: "bell",
      },
      {
        title: "Staff & Resource Management",
        description:
          "Manage multiple staff members, assign skills, set individual schedules, and track performance metrics.",
        icon: "users",
      },
    ],
    useCases: [
      "Hair and beauty salons",
      "Business consultants",
      "Life coaches and therapists",
      "Auto repair shops",
      "Photography studios",
    ],
  },
  {
    id: "dailroam",
    name: "Dailroam",
    tagline: "Travel & Expense Management",
    description:
      "Streamline business travel bookings and expense reporting for your team.",
    longDescription:
      "Dailroam is a comprehensive travel and expense management platform that helps businesses control travel costs, enforce policies, and eliminate manual expense reporting. With AI-powered expense categorization and real-time dashboards, finance teams love Dailroam.",
    color: "#0284c7",
    colorLight: "#e0f2fe",
    href: "/products/dailroam",
    icon: "travel",
    targetAudience: "Finance teams, sales teams, growing businesses",
    pricingTier: "Starting at ₹1,999/month",
    features: [
      {
        title: "Travel Booking & Policy",
        description:
          "Book flights, hotels, and local transport within company policy guardrails, with instant approval workflows.",
        icon: "plane",
      },
      {
        title: "Expense Capture & OCR",
        description:
          "Snap receipt photos, auto-extract data with OCR, categorize expenses, and submit reports in seconds.",
        icon: "camera",
      },
      {
        title: "Approval Workflows",
        description:
          "Configurable multi-level approval chains, budget controls, and policy compliance checks for every expense.",
        icon: "check-circle",
      },
      {
        title: "Real-time Analytics",
        description:
          "Live dashboards showing travel spend by team, category, and project with forecasting and anomaly detection.",
        icon: "chart-bar",
      },
    ],
    useCases: [
      "Field sales teams",
      "Consulting firms",
      "Manufacturing companies",
      "Media and production houses",
      "NGOs and non-profits",
    ],
  },
  {
    id: "eazysaas",
    name: "EazySaaS",
    tagline: "SaaS Toolkit & Analytics Platform",
    description:
      "Launch and grow your SaaS product with built-in analytics, billing, and growth tools.",
    longDescription:
      "EazySaaS is the platform for builders. Whether you're launching your first SaaS product or scaling an existing one, EazySaaS provides the complete infrastructure toolkit — from subscription billing and user management to growth analytics and churn prevention.",
    color: "#1aa894",
    colorLight: "#e6f7f5",
    href: "/products/eazysaas",
    icon: "rocket",
    targetAudience: "SaaS founders, product teams, indie developers",
    pricingTier: "Starting at ₹4,999/month",
    features: [
      {
        title: "Subscription Billing Engine",
        description:
          "Flexible subscription plans, usage-based billing, dunning management, and Razorpay/Stripe integration out of the box.",
        icon: "credit-card",
      },
      {
        title: "Product Analytics",
        description:
          "Track MRR, churn, LTV, activation rates, and feature adoption with beautiful, actionable dashboards.",
        icon: "trending-up",
      },
      {
        title: "User Management & RBAC",
        description:
          "Complete user lifecycle management with role-based access control, team workspaces, and SSO support.",
        icon: "shield",
      },
      {
        title: "Growth & Retention Tools",
        description:
          "In-app messaging, NPS surveys, churn prediction models, and automated lifecycle emails to grow your business.",
        icon: "growth",
      },
    ],
    useCases: [
      "B2B SaaS startups",
      "Developer tools companies",
      "Marketplace platforms",
      "EdTech and eLearning platforms",
      "HR and workflow tools",
    ],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export const siteConfig = {
  name: "MSMESaaS",
  tagline: "One Platform. Many Business Apps.",
  description:
    "MSMESaaS is a B2B SaaS platform offering a suite of specialized business apps for MSMEs across India. From event management to clinic software, appointment booking to expense tracking.",
  url: "https://msmesaas.com",
  email: "support@msmesaas.com",
  phone: "+91 97900 52444",
  address: "India",
  social: {
    twitter: "https://twitter.com/msmesaas",
    linkedin: "https://linkedin.com/company/msmesaas",
    facebook: "https://facebook.com/msmesaas",
  },
};
