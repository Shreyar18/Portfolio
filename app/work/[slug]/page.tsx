import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import Blocks from "@/components/Blocks";
import Toc from "@/components/Toc";
import Lightbox from "@/components/Lightbox";
import s from "@/components/CaseStudy.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return { title: cs.title, description: cs.description, openGraph: { images: [cs.cover.src] } };
}

export default async function CaseStudyPage({ params }: Props) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();
  const sections = cs.sections.filter((sec) => !sec.hidden);
  const [left, right] = cs.cover.background ?? [];

  return (
    <article>
      <header className={`frame ${s.header}`}>
        <Link href="/#work" className={s.back}>← Work</Link>
        <h1 className={`${s.title} rise`}>{cs.title}</h1>
      </header>
      <figure
        className={s.cover}
        style={left ? { background: `linear-gradient(90deg, ${left} 50%, ${right} 50%)` } : undefined}
      >
        <Image src={cs.cover.src} alt={cs.cover.alt} width={cs.cover.width} height={cs.cover.height} priority sizes="100vw" />
      </figure>

      <div className={`frame ${s.layout}`}>
        <Toc items={sections.map(({ id, title }) => ({ id, title }))} />
        <div className={s.body}>
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className={s.sec} aria-labelledby={`${sec.id}-title`}>
              <h2 id={`${sec.id}-title`} className={s.secTitle}>{sec.title}</h2>
              <Blocks blocks={sec.blocks} />
            </section>
          ))}
          <div className={s.end}>
            <Link href="/#work" className={s.endLink}>All work</Link>
          </div>
        </div>
      </div>
      <Lightbox />
    </article>
  );
}
