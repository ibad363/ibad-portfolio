import Hero from "@/components/Hero";
import HowICanHelp from "@/components/HowICanHelp";
import Projects from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <HowICanHelp />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <About />
      <Contact />
    </>
  );
}
