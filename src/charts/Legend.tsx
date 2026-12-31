import css from "./chart.module.css";

export type LegendItem = { name: string; tone: string };

export const Legend = ({ items }: { items: LegendItem[] }) => (
  <ul className={css.legend}>
    {items.map((it) => (
      <li key={it.name}>
        <i style={{ background: `var(--${it.tone}-solid)` }} />
        {it.name}
      </li>
    ))}
  </ul>
);
