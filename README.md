# White-Label Real Estate PWA

A lightweight, minimal, 100% Progressive Web App (PWA) real estate website built with **Next.js**, **Tailwind CSS**, and **Supabase** (free tier), ready for **1-click Vercel** deployment.

Designed to be sold and deployed to **multiple property dealers** with minimal changes.

## Features
- **Minimal, Responsive UI**: Works seamlessly on Mobile, Tablet, and Desktop with a native-like bottom app bar on mobile.
- **Inventory Page (`/inventory`)**: Filter by **For Sale / For Rent**, **Area**, **Min/Max Price**, **Keyword Search**, and **Sort**.
- **Projects Page (`/projects`)**: Showcase flagship developments like **Atrium Hill** with status badges, price/area ranges, and highlights.
- **One-Click WhatsApp Share**: Every inventory item and project has a **Share on WhatsApp** button (`wa.me/?text=...`) to forward formatted property details to contacts in one click, plus direct dealer inquiry.
- **Simple Responsive Dashboard (`/admin`)**: Passcode-protected dashboard to add, edit, and delete Inventory (minimal fields: Sale/Rent, Title, Price, Area, Description) and Projects.
- **100% PWA**: Installable on Android, iOS, and Desktop with offline fallback (`/offline`), service worker (`/sw.js`), and dynamic web manifest (`/manifest.webmanifest`).
- **100% Free Stack**: Free hosting on Vercel Hobby + free PostgreSQL database on Supabase (or instant Demo Mode with zero setup).

---

## Selling to Multiple Property Dealers (1-Minute Rebrand)

You can customize the entire site for a new dealer in **two ways**:

### Option A: Zero Code Changes (Vercel Environment Variables)
Deploy the same GitHub repository to a new Vercel project for each dealer and set these Environment Variables in Vercel:
- `NEXT_PUBLIC_DEALER_NAME` (e.g., `"Apex Properties"`)
- `NEXT_PUBLIC_DEALER_SHORT_NAME` (e.g., `"Apex"`)
- `NEXT_PUBLIC_DEALER_TAGLINE`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format without `+`, e.g. `"923001234567"`)
- `NEXT_PUBLIC_DEALER_PHONE`
- `NEXT_PUBLIC_DEALER_EMAIL`
- `NEXT_PUBLIC_DEALER_ADDRESS`
- `NEXT_PUBLIC_CURRENCY` (e.g., `"PKR"`, `"USD"`, `"AED"`)
- `NEXT_PUBLIC_ACCENT_COLOR` (hex color, e.g. `"#0f766e"`)
- `ADMIN_PASSCODE` (dealer's dashboard passcode)

### Option B: Edit 1 File
Edit `src/config/site.ts` directly.

---

## Free Database Setup (Supabase)
1. Create a free account at [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor** in Supabase, paste the contents of `supabase/schema.sql`, and click **Run**.
3. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret, server-only)
4. Add those 3 variables to `.env.local` (for local dev) or Vercel **Environment Variables**.

> **Note:** If Supabase env vars are not set, the app automatically runs in **Demo Mode** with sample data (including Atrium Hill) so you can preview it immediately.

## Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:3000`. Dashboard is at `http://localhost:3000/admin` (default demo passcode: `1234`).
