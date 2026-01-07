import { useEffect, useState } from "react";
import { fetchAbout, fetchProjects, fetchSkills, fetchResume, fetchContact } from "./api/portfolio";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Resume from "./components/Resume";
import Footer from "./components/Footer";
import "./styles.css";

function App() {
  const [about, setAbout] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState(null);
  const [resume, setResume] = useState(null);
  const [contact, setContact] = useState(null);

  useEffect(() => {
    fetchAbout().then(setAbout);
    fetchProjects().then(setProjects);
    fetchSkills().then(setSkills);
    fetchResume().then(setResume);
    fetchContact().then(setContact);
  }, []);
  if (!about || !skills || !resume || !contact) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <Header contact={contact} />
      <main>
        <Hero about={about} contact={contact} />
        <About about={about} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <Resume resume={resume} />
      </main>
      <Footer />
    </div>
  );
}

export default App;
