import { FeaturedProjects } from "@/components/home/featured-projects";
import { TechnicalSkills } from "@/components/home/technical-skills";
import { AboutMe } from "@/components/home/about-me";
import { Hero } from "@/components/home/hero";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutMe />
      <TechnicalSkills />
      <FeaturedProjects />
    </main>
  );
}
