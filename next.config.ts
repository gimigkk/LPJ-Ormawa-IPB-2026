import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // hasil build = berkas statis di out/
  images: { unoptimized: true }, // gambarnya sudah dikecilkan di src/assets
  experimental: { globalNotFound: true }, // tiap bahasa punya layout akar sendiri, jadi 404-nya satu untuk semua
};

export default nextConfig;
