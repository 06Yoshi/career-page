import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Career } from "@/components/Career";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Improvements } from "@/components/Improvements";
import { Numbers } from "@/components/Numbers";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Career />
        <Numbers />
        <Skills />
        <Projects />
        <Improvements />
      </main>
      <Footer />
    </>
  );
}
