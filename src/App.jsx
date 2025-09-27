import React, { useState, useEffect } from "react";
import "./App.css";
import "./components/Hero"
import Hero from "./components/Hero";
import Education from "./components/Education";
import Project from "./components/Project";
import Skill from "./components/Skill";
import Contact from "./components/Contact";


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("");

  // Update active link on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["about", "education", "projects", "skills", "contact"];
      const scrollPos = window.scrollY + 100; // offset for navbar height

      sections.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          if (scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
            setActiveLink(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="navbar">
        {/* Logo / Title */}
        <div className="navbar-logo">Portfolio</div>

        {/* Hamburger Menu */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Links */}
        <ul className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <li>
            <a
              href="#about"
              className={activeLink === "about" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#education"
              className={activeLink === "education" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Education
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={activeLink === "projects" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className={activeLink === "skills" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeLink === "contact" ? "active" : ""}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="about">
        <Hero />
      </section>

      {/* Education Section */}
      <section id="education">
        <Education />
      </section>

      {/* Projects Section */}
      <section id="projects">
        <Project />
      </section>

      {/* Skills Section */}
      <section id="skills">
        <Skill />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <Contact />
      </section>
      
    </>
  );
}

export default App;
