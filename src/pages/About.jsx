import AboutSection from "../components/AboutSection";
import Skills from "../components/Skills";
import Experience from "../components/Experience";

const About = () => {
  return (
    <main className="min-h-screen pt-8 md:pt-16 overflow-hidden">
      
      <AboutSection />

      <Skills />

      <Experience />

    </main>
  );
};

export default About;