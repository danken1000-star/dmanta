import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Statischer Export für Cloudflare (reine HTML/CSS/JS-Dateien in ./out)
  output: "export",
};

export default nextConfig;
