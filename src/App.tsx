import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Metrics from "./components/Metrics/Metrics";
import Timeline from "./components/Timeline/Timeline";
import SkillsGalaxy from "./components/SkillsGalaxy/SkillsGalaxy";
import Projects from "./components/Projects/Projects";
import Education from "./components/Education/Education";
import Certifications from "./components/Certifications/Certifications";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <main className="site-shell">
      <Navbar />
      <Hero />
      <Metrics />
      <Timeline />
      <SkillsGalaxy />
      <Projects />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
