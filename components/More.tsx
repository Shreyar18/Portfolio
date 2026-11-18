import { sideProjects, writing } from "@/content/site";
import RichText from "./RichText";
import { ArrowUpRight } from "./Icons";
import s from "./More.module.css";

// Side projects and writing: small, link-out work that sits after the case studies.
export default function More() {
  return (
    <section id="more" className={`frame section ${s.wrap}`}>
      <div>
        <h2 className="title-lg">Side projects</h2>
        <ul className={s.list}>
          {sideProjects.map((p) => (
            <li key={p.href}>
              <a className={s.project} href={p.href} target="_blank" rel="noopener">
                <span className={s.name}>{p.title} <ArrowUpRight /></span>
                <span className={s.desc}><RichText text={p.body} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="title-lg">Writing</h2>
        <ul className={s.list}>
          {writing.map((w) => (
            <li key={w.href}>
              <a className={s.row} href={w.href} target="_blank" rel="noopener">
                <span>{w.label}</span>
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
