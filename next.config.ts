import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // NOTE: this is no longer a static export. The RSVP form sends real
  // email via an API route (src/app/api/rsvp/route.ts), which needs a
  // running Node.js server — API routes cannot work with `output: "export"`.
  // Run with `npm run build && npm start`, or deploy to any Node-capable
  // host (Vercel, Render, a VPS, etc).
};

export default nextConfig;
