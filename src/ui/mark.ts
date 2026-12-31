/**
 * Atribut untuk satu data di chart: dibaca <Tooltip /> dan pembaca layar.
 * Bungkus semua mark satu chart dengan elemen ber-atribut `data-marks`. Yang pertama jadi tab stop, sisanya lewat panah.
 */
export const mark = (title: string, lines: string[], first: boolean) => ({
  "data-mark": title,
  "data-tip": lines.join("\n"),
  role: "img",
  "aria-label": [title, ...lines].join(", "),
  tabIndex: first ? 0 : -1,
});
