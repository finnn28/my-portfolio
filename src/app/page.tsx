
import HeroSection from "@/components/sections/HeroSection/HeroSection";
import ProjectsSection from "@/components/sections/ProjectsSection/ProjectsSection";
import AboutSection from "@/components/sections/AboutSection/AboutSection";
import ContactSection from "@/components/sections/ContactSection/ContactSection";
import FloatingHeader from "@/components/layout/FloatingHeader";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ContactSection />
      <FloatingHeader />
    </main>
  );
}
