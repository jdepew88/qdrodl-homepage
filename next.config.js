/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // static export — deployable to Cloudflare Pages (or any static host)
  output: "export",
};

module.exports = nextConfig;
