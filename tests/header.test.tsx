import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { chapters } from "@/chapters";
import { languages } from "@/lib/i18n";
import { SiteHeader } from "@/site/SiteHeader";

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
