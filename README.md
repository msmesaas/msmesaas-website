# MSMESaaS Website

Official marketing website for [msmesaas.com](https://msmesaas.com) — One Platform. Many Business Apps.

Built with **Next.js 14** (App Router), **TypeScript**, and **Tailwind CSS**.

---

## Getting Started

### Prerequisites

- Node.js 18.17+ ([download](https://nodejs.org))
- npm 9+ (included with Node.js)

### Install dependencies

```bash
npm install
```

---

## Development

Run the local dev server with hot-reload:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Production

### Build

Compile and optimise for production:

```bash
npm run build
```

### Start production server

```bash
npm start
```

The server starts on port 3000 by default. Use a reverse proxy (Nginx / Caddy) or deploy to Vercel for public serving.

### Check for type errors

```bash
npm run type-check
```

### Lint

```bash
npm run lint
```

---

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

### Self-hosted (Docker / VPS)

```bash
npm run build
npm start
```

Or use `next export` for a fully static site (remove dynamic routes first).

---

## Project Structure

```
msme-website/
├── app/                  # Next.js App Router pages
│   ├── layout.tsx        # Root layout (Navbar + Footer + metadata)
│   ├── page.tsx          # Homepage
│   ├── about/            # About page
│   ├── contact/          # Contact page
│   ├── products/         # Products overview + individual product pages
│   │   ├── momantza/
│   │   ├── latrexa/
│   │   ├── appointza/
│   │   ├── dailroam/
│   │   └── eazysaas/
│   ├── privacy/          # Privacy policy
│   ├── terms/            # Terms of service
│   ├── sitemap.ts        # Auto-generated sitemap.xml
│   └── robots.ts         # robots.txt
├── components/
│   ├── Navbar.tsx        # Sticky navigation with product dropdown
│   ├── Footer.tsx        # Site footer
│   └── Logo.tsx          # SVG logo component
├── lib/
│   └── products.ts       # Product data (single source of truth)
├── public/               # Static assets (favicon, images)
└── tailwind.config.ts    # Tailwind + custom design tokens
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 | Framework (App Router, SSG, metadata API) |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Inter (Google Fonts) | Typography |

---

## Environment Variables

No environment variables are required for the basic website. If you add integrations (contact form backend, analytics), create a `.env.local` file:

```env
# Example — not required by default
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
RESEND_API_KEY=re_xxxxxxxxxxxx
```
