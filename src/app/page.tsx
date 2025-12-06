import { Navigation } from "@/components";
import { Hero } from "@/components";
import { About } from "@/components";
import { Skills } from "@/components";
import { Projects } from "@/components";
import { Experience } from "@/components";
import { Contact } from "@/components";
import { Footer } from "@/components";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0f0f0f]">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
