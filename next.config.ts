import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Links to the old .html pages keep working. An old article link
  // (post.html#slug) lands on /blog, which forwards it to the article.
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/post.html", destination: "/blog", permanent: true },
      { source: "/:page(about|course|placements|services|blog|contact).html", destination: "/:page", permanent: true },
    ];
  },
};

export default nextConfig;
