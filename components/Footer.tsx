import { profile } from "@/content/site";
import Breeze from "./Breeze";
import s from "./Footer.module.css";

export default function Footer() {
  const { email, links } = profile;
  const items = [
    { label: "Email", href: `mailto:${email}` },
    { label: "LinkedIn", href: links.linkedin },
    { label: "Medium", href: links.medium },
    { label: "Twitter", href: links.twitter },
    { label: "Instagram", href: links.instagram },
  ];
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <Breeze />
        <div className={s.contact}>
          <ul className={s.links}>
            {items.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                  {l.label} <span aria-hidden="true">↗</span>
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
