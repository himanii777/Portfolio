// src/App.jsx
import { useMatch } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

function App() {
  const current = useMatch("/projects/:projectId");
  const legacy = useMatch("/ml/:projectId"); // links from the old site
  const projectId = (current || legacy)?.params.projectId;

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      {projectId && <ProjectModal projectId={projectId} />}
    </div>
  );
}

export default App;
