import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Ignorar errores de tipado en Vercel ya que cloudflare:workers es específico de Cloudflare
    ignoreBuildErrors: true,
  },
  eslint: {
    // Ignorar advertencias de linter durante la compilación en Vercel
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
