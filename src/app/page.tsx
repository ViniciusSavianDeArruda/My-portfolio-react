import { Hero } from "@/components/home/Hero";
import { BlindsTransition } from "@/components/home/BlindsTransition";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Intro } from "@/components/home/Intro";
import { Projects } from "@/components/home/Projects";
import { EditorialFooter } from "@/components/layout/EditorialFooter";

export default function Home() {
  return (
    <>
      <Hero />

      <BlindsTransition controlsReveal />
      <ScrollReveal />
      <BlindsTransition direction="out" />
      <Projects />
      <Intro />
      <Services />
      <Process />
      <BlindsTransition />
      <EditorialFooter />
    </>
  );
}
