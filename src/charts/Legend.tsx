import css from "./chart.module.css";

/** Dua tone dipisah spasi = titik dua warna. */
export type LegendItem = { name: string; tone: string };

const swatch = (tone: string) => {
  const [a, b = a] = tone.split(" ").map((t) => `var(--${t}-solid)`);
  return `linear-gradient(135deg, ${a} 50%, ${b} 50%)`;
};

export const Legend = ({ items }: { items: LegendItem[] }) => (
  <ul className={css.legend}>
    {items.map((it) => (
      <li key={it.name}>
        <i style={{ background: swatch(it.tone) }} />
        {it.name}
      </li>
    ))}
  </ul>
);
