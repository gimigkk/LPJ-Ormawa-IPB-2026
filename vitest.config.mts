import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  oxc: { jsx: { runtime: "automatic" } },
  // SVG diimpor sebagai objek { src }, sama seperti di Next
  plugins: [{ name: "svg", enforce: "pre", load: (id) => (id.endsWith(".svg") ? `export default ${JSON.stringify({ src: `/${basename(id)}`, width: 1, height: 1 })}` : null) }],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { include: ["tests/**/*.test.{ts,tsx}"] },
});
