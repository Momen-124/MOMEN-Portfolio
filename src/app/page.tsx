import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col selection:bg-primary-500/30 selection:text-primary-50">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      
      <footer className="py-8 text-center text-zinc-500 text-sm border-t border-zinc-800/50">
        <p>© {new Date().getFullYear()} Abdlmumen Mohamed. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </main>
  );
}
