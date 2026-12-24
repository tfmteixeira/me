/** @type {import('next').NextConfig} */
const nextConfig = {
  // Reachable by link, but kept out of search results.
  headers: async () =>
    ["/cassandra", "/cassandra-privacy"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    })),
};

export default nextConfig;
