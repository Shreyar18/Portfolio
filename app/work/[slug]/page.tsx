import type { Metadata } from "next";
import type { Block, Section } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import Blocks from "@/components/Blocks";
import Toc from "@/components/Toc";
import Lightbox from "@/components/Lightbox";
import { ArrowUpRight } from "@/components/Icons";
import s from "@/components/CaseStudy.module.css";

type Props = { params: Promise<{ slug: string }> };

// Sub-items for the section menu: sub-headings and steps that have an id.
function children(blocks: Block[]): { id: string; title: string }[] {
  return blocks.flatMap((b) => {
    if (b.type === "h3" && b.id) return [{ id: b.id, title: b.menu ?? b.text }];
    if (b.type === "steps") return b.items.filter((st) => st.id).map((st) => ({ id: st.id!, title: st.menu ?? st.title }));
    return [];
  });
}
const menuItem = (sec: Section) => ({ id: sec.id, title: sec.menu ?? sec.title, children: children(sec.blocks) });

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return { title: cs.title, description: cs.description, openGraph: { images: [cs.cover.src] } };
}

// End of a case study: the next project, as one large link (or "Coming soon" if it has no page yet).
function NextProject({ next }: { next: { slug: string; title: string } }) {
  const live = Boolean(getCaseStudy(next.slug));
  const inner = (
    <>
      <span className={s.nextLabel}>Next project</span>
      <span className={s.nextTitle}>
        {next.title}
        {live ? <ArrowUpRight size={28} /> : <span className={s.nextSoon}>Coming soon</span>}
      </span>
    </>
  );
  return live
    ? <Link href={`/work/${next.slug}/`} className={s.next}>{inner}</Link>
    : <div className={`${s.next} ${s.nextOff}`}>{inner}</div>;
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
        <Toc items={sections.map(menuItem)} />
        <div className={s.body}>
          {sections.map((sec) => (
            <section key={sec.id} id={sec.id} className={s.sec} aria-labelledby={`${sec.id}-title`}>
              <h2 id={`${sec.id}-title`} className={s.secTitle}>{sec.title}</h2>
              <Blocks blocks={sec.blocks} />
            </section>
          ))}
          {cs.next && <NextProject next={cs.next} />}
        </div>
      </div>
      <Lightbox />
    </article>
  );
}
