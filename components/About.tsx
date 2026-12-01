import Image from "next/image";
import { about } from "@/content/site";
import s from "./About.module.css";

export default function About() {
  return (
    <section id="about" className={`frame section ${s.about}`} aria-labelledby="about-title">
      <figure className={s.photo}>
        <Image src={about.photo.src} alt={about.photo.alt} width={about.photo.width} height={about.photo.height} sizes="(max-width: 760px) 60vw, 280px" />
      </figure>
      <div>
        <h2 id="about-title" className="title-lg">{about.title}</h2>
        {about.paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? s.lead : s.p}>{p}</p>
        ))}
        <dl className={s.facts}>
          {about.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
