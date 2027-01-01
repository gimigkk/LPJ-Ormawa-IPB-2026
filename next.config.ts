import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // hasil build = berkas statis di out/. Di `next dev` tidak dipasang: pemeriksaannya gagal di tiap pindah bab, lalu halamannya menunggu setengah detik lebih
  output: process.env.NODE_ENV === "production" ? "export" : undefined,
  images: { unoptimized: true }, // gambarnya sudah dikecilkan di src/assets
  experimental: { globalNotFound: true }, // tiap bahasa punya layout akar sendiri, jadi 404-nya satu untuk semua
};

export default nextConfig;
