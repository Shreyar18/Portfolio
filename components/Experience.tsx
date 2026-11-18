import { experience } from "@/content/site";
import s from "./Experience.module.css";

// Grouped by company: the company on the left, every role held there on the right.
export default function Experience() {
  return (
    <section id="experience" className="frame section" aria-labelledby="xp-title">
      <h2 id="xp-title" className="title-lg">Experience</h2>
      <ol className={s.list}>
        {experience.map((job) => (
          <li key={job.company} className={s.job}>
            <h3 className={s.company}>{job.company}</h3>
            <ul className={s.roles}>
              {job.roles.map((r) => (
                <li key={r.title} className={s.role}>
                  <span className={s.roleTitle}>{r.title}</span>
                  <span className={s.when}>{r.from} – {r.to}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
