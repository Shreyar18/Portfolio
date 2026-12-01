import { profile } from "@/content/site";
import { ArrowUpRight } from "./Icons";
import s from "./Footer.module.css";

// Footer: the email address is the one big action; the other profiles sit in a quiet row.
export default function Footer() {
  const { email, links } = profile;
  const elsewhere = [
    { label: "LinkedIn", href: links.linkedin },
    { label: "Medium", href: links.medium },
    { label: "Twitter", href: links.twitter },
    { label: "Instagram", href: links.instagram },
  ];
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <a className={s.email} href={`mailto:${email}`}>
          <span className={s.emailText}>{email}</span>
          <span className={s.emailArrow} aria-hidden="true"><ArrowUpRight size={28} /></span>
        </a>
        <div className={s.bottom}>
          <ul className={s.links}>
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener">
                  {l.label}
                  <ArrowUpRight size={12} />
                </a>
              </li>
            ))}
          </ul>
          <p className={s.copy}>© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </div>
    </footer>
  );
}
