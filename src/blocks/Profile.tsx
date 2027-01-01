import Image, { type StaticImageData } from "next/image";
import { Dune, Mist, Veil } from "@/dither/surfaces";
import { Num } from "@/ui/Num";
import { glue } from "@/ui/rich";
import { Reveal } from "@/ui/Reveal";
import css from "./profile.module.css";

/** Warna resmi tiap tujuan SDG. */
const SDG: Record<number, string> = {
  3: "#4c9f38", 4: "#c5192d", 8: "#a21942", 11: "#fd9d24", 12: "#bf8b2e", 13: "#3f7e44", 14: "#0a97d9", 15: "#56c02b", 16: "#00689d", 17: "#19486a",
};

/** Ikon garis di samping angkanya, digambar di kotak 24 x 24. */
const ICONS = {
  people: "M12 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M19 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4M8.5 19v-2.5a3.5 3.5 0 0 1 7 0V19M2 18v-1.5A2.8 2.8 0 0 1 6 14M22 18v-1.5A2.8 2.8 0 0 0 18 14",
  crew: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1M16 4.5a3.5 3.5 0 0 1 0 6.2M18.5 14.6a5 5 0 0 1 3 4.4v1",
  layers: "m12 3 9 4.5-9 4.5-9-4.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5",
  briefcase: "M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1M8.5 8V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V8M3 13h18M12 12v2.5",
  building: "M4 21V9l7-3v15M11 21V4h8a1 1 0 0 1 1 1v16M2.5 21h19M7 12v.01M7 16v.01M14 8h3M14 12h3M14 16h3",
  calendar: "M4 6h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1M8 3.5V8M16 3.5V8M3 11h18M8 15h3",
  calendarCheck: "M4 6h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1M8 3.5V8M16 3.5V8M3 11h18M9 15.5l2 2 4-4",
  trophy: "M7.5 4h9v6a4.5 4.5 0 0 1-9 0zM7.5 6H4v1.5A3.5 3.5 0 0 0 7.5 11M16.5 6H20v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14.5V18M8.5 20.5h7M9.5 18h5",
  file: "M6 3.5h8l4.5 4.5v12a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5M14 3.5V8h4.5M9 12.5h6M9 16h4",
};
export type IconName = keyof typeof ICONS;

export type ProfileProps = {
  /** Tujuan tautan dari daftarnya. */
  id: string;
  /** Pilar programnya. */
  kind: string;
  /** Ormawa penyelenggaranya. */
  who: string;
  name: string;
  text: string;
  facts: { value: string; text: string; icon: IconName }[];
  sdg: { goals: readonly number[]; title: string; text: string };
  /** Dokumentasinya. Selama belum ada, tempatnya diisi bukit dither. */
  photo?: { src: StaticImageData; alt: string; credit: string; focus?: string };
  seed?: number;
};

/** Profil satu program: foto dan angkanya di kiri, ceritanya di kanan, SDG yang disentuh di kakinya. */
export const Profile = ({ id, kind, who, name, text, facts, sdg, photo, seed }: ProfileProps) => (
  <article id={id} className={css.profile}>
    <Mist className={css.mist} />
    <Reveal className={css.side}>
      <figure>
        <div className={css.frame}>
          {photo ? <><Image src={photo.src} alt={photo.alt} sizes="(max-width: 1079px) 100vw, 480px" style={{ objectPosition: photo.focus }} /><Veil className={css.melt} /></> : <Dune seed={seed} />}
        </div>
        {photo && <figcaption>{photo.credit}</figcaption>}
      </figure>
      <dl>
        {facts.map((d) => (
          <div key={d.text}>
            <dt><svg viewBox="0 0 24 24" aria-hidden><path d={ICONS[d.icon]} /></svg><Num>{d.value}</Num></dt>
            <dd>{d.text}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
    <div className={css.story}>
      <p className={css.who}><b>{kind}</b> {who}</p>
      <h3>{name}</h3>
      <p className={css.text}>{glue(text)}</p>
      <div className={css.sdg}>
        <ul aria-label="SDG">{sdg.goals.map((n) => <li key={n} style={{ "--goal": SDG[n] }}>{n}</li>)}</ul>
        <p><b>{sdg.title}</b>{sdg.text}</p>
      </div>
    </div>
  </article>
);

/** Daftar isi profil di bawahnya: satu baris satu program, dan barisnya menuju profilnya. */
export const ProfileList = ({ items }: { items: { id: string; kind: string; who: string; name: string; value: string; unit: string }[] }) => (
  <ul className={css.list}>
    {items.map((d) => (
      <li key={d.id}>
        <a href={`#${d.id}`}>
          <small><b>{d.kind}</b> {d.who}</small>
          <span>{d.name}</span>
          <span className={css.count}><b><Num>{d.value}</Num></b>{d.unit}</span>
        </a>
      </li>
    ))}
  </ul>
);
