import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, test, vi } from "vitest";
import { Closer } from "@/blocks/Closer";
import { chapters, published, type Chapter } from "@/chapters";
import { languages, path } from "@/lib/i18n";
import { SiteFooter } from "@/site/SiteFooter";
import { SiteHeader } from "@/site/SiteHeader";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span data-img={alt} /> }));

describe.each(languages)("situs berbahasa $code", ({ code: lang }) => {
  const header = renderToStaticMarkup(<SiteHeader lang={lang} chapter={chapters[0]} />);
  const footer = renderToStaticMarkup(<SiteFooter lang={lang} />);

  test("navigasi memuat kelima bab, dan hanya yang sudah terbit yang jadi tautan", () => {
    for (const c of chapters) {
      expect(header).toContain(`<span>${c.short[lang]}</span>`);
      expect(header.includes(`href="${path(lang, c.slug[lang])}"`), c.slug[lang]).toBe(published(c, lang));
    }
    expect(header.match(/aria-current="page"/g)).toHaveLength(1);
  });

  test("footer memuat judul kelima bab, dan hanya yang sudah terbit yang jadi tautan", () => {
    for (const c of chapters) {
      expect(footer).toContain(`>${c.title[lang].replace("&", "&amp;")}<`);
      expect(footer.includes(`href="${path(lang, c.slug[lang])}"`), c.slug[lang]).toBe(published(c, lang));
    }
    for (const [, href] of footer.matchAll(/href="([^"]+)"/g)) expect(href).toMatch(/^(\/|#$|https:|mailto:)/);
  });
});

test("tombol bahasa menuju bab yang sama, dan redup kalau babnya belum diterjemahkan", () => {
  const html = (chapter: Chapter) => renderToStaticMarkup(<SiteHeader lang="id" chapter={chapter} />);
  const [bab1] = chapters;
  expect(html(bab1)).toContain('href="/en/landscape"');
  expect(html({ ...bab1, module: { ...bab1.module!, langs: ["id"] } })).not.toContain('href="/en');
});

test("kartu penutup: tombolnya baru ada kalau bab berikutnya sudah terbit", () => {
  const html = (href?: string) => renderToStaticMarkup(<Closer lang="id" title="" text="" next="Bab II" href={href} />);
  expect(html("/capaian")).toMatch(/<a [^>]*href="\/capaian"[^>]*>Lanjut ke Bab II<\/a>/);
  expect(html()).toContain("Bab II segera hadir");
  expect(html()).not.toContain("<a ");
});

test("gulir halus cuma menyala selama lompatan di dalam halaman", () => {
  // kalau menyala terus, pindah bab meluncur dari bawah ke atas dan semua gerak masuk sudah terputar duluan
  const rules = readFileSync("src/app/globals.css", "utf8").match(/[^{}]*\{[^{}]*scroll-behavior:\s*smooth/g) ?? [];
  expect(rules).toHaveLength(1);
  expect(rules[0]).toContain("[data-jump]");
});
