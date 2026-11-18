import Link from "next/link";

export default function NotFound() {
  return (
    <section className="frame section" style={{ minHeight: "50vh" }}>
      <h1 className="title-lg">This page doesn&apos;t exist.</h1>
      <Link href="/" style={{ textDecoration: "underline", textUnderlineOffset: 4 }}>Go home</Link>
    </section>
  );
}
