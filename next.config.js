/** @type {import("next").NextConfig} */
const nextConfig = {
  async redirects() {
    // The site is a single page; old links to /about and /contact land on
    // the matching section of it.
    return [
      { source: "/blog", destination: "/", permanent: false },
      { source: "/about", destination: "/#about", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
};

module.exports = nextConfig;
