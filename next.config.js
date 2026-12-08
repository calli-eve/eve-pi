/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.evetech.net",
        port: "",
        pathname: "/**",
      },
    ],
  },
  output: "standalone",
  // Allow loading the dev server from other machines on the LAN (dev only)
  allowedDevOrigins: ["10.0.0.56"],
};

const { withSentryConfig } = require("@sentry/nextjs/config");

module.exports = withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/build/

  org: "avanto-fz",
  project: "eve-pi",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Client source maps are uploaded to Sentry and then removed from the build output
  // (this is the default; it replaces the old `hideSourceMaps` option)
  sourcemaps: {
    delete: true,
  },

  // Tree-shake Sentry SDK debug logger statements to reduce bundle size
  bundleSizeOptimizations: {
    excludeDebugStatements: true,
  },

  // Enables automatic instrumentation of Vercel Cron Monitors.
  automaticVercelMonitors: true,
});
