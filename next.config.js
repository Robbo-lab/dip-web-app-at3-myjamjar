/**
 * Deployed to Vercel as a server-rendered app (no static export), so
 * dynamic routes such as /projects/[id] render on demand.
 *
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  trailingSlash: true,
};

module.exports = nextConfig;
