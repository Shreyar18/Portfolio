import Hero from "@/components/Hero";
import WorkGrid from "@/components/WorkGrid";
import ThemeOnScroll from "@/components/ThemeOnScroll";
import Experience from "@/components/Experience";
import More from "@/components/More";
import About from "@/components/About";
import Artwork from "@/components/Artwork";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkGrid />
      <ThemeOnScroll target="work" />
      <Experience />
      <More />
      <About />
      <Artwork />
    </>
  );
}
