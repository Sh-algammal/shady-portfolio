import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Work } from "@/components/portfolio/Work";
import { Experience } from "@/components/portfolio/Experience";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { GlitchIntro } from "@/components/portfolio/GlitchIntro";
import { MatrixRain } from "@/components/portfolio/MatrixRain";
import { OperationsBar } from "@/components/portfolio/OperationsBar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Backend, Network & Cybersecurity | CS Student" },
      {
        name: "description",
        content:
          "Shady Algammal is a Computer Science student at Tanta University focused on networking, cybersecurity, and secure backend systems with Laravel, PHP, and MySQL.",
      },
      { property: "og:title", content: "Backend, Network & Cybersecurity | Shady Algammal" },
      {
        property: "og:description",
        content:
          "Networking and cybersecurity first, backed by real Laravel APIs, MySQL projects, certifications, and a focus on secure systems.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://shady-algammal.tech/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Backend, Network & Cybersecurity | Shady Algammal" },
      {
        name: "twitter:description",
        content:
          "Networking and cybersecurity first, backed by real Laravel APIs, MySQL projects, and verified certifications.",
      },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9942be35-ad5b-4402-8b5b-658483d35641" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/9942be35-ad5b-4402-8b5b-658483d35641" },
    ],
    links: [{ rel: "canonical", href: "https://shady-algammal.tech/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="portfolio-shell relative isolate min-h-screen overflow-x-clip">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <MatrixRain />
        <div className="scanline-overlay" />
      </div>
      <div className="relative z-10">
        <OperationsBar />
        <Nav />
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Work />
        <Experience />
        <Contact />
      </div>
      <GlitchIntro />
    </main>
  );
}
