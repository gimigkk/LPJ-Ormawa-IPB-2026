import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import { chapters } from "@/chapters";
import { languages } from "@/lib/i18n";
import { SiteFooter } from "@/site/SiteFooter";
import { SiteHeader } from "@/site/SiteHeader";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

const html = renderToStaticMarkup(<SiteHeader lang="id" chapter={chapters[0]} />);

test("navigasi memuat kelima bab, dan hanya yang sudah terbit yang jadi tautan", () => {
  for (const c of chapters) {
    expect(html).toContain(`<span>${c.short.id}</span>`);
    expect(html.includes(`href="/${c.slug.id}`)).toBe(!!c.module);
  }
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
});

test("bahasa yang kamusnya belum diisi tidak jadi tautan", () => {
  for (const { code, ready } of languages) expect(html.includes(`hrefLang="${code}"`)).toBe(ready);
});

test("footer memuat judul kelima bab, dan hanya yang sudah terbit yang jadi tautan", () => {
  const footer = renderToStaticMarkup(<SiteFooter lang="id" />);
  for (const c of chapters) {
    expect(footer).toContain(`>${c.title.id}<`);
    expect(footer.includes(`href="/${c.slug.id}`)).toBe(!!c.module);
  }
  for (const [, href] of footer.matchAll(/href="([^"]+)"/g)) expect(href).toMatch(/^(\/|#$|https:|mailto:)/);
});
