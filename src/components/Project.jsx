import "../Styles/Project.css"; // optional, if you want custom styling
import project from "../assets/project.png";

const projects = [
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS.",
    tech: "React, CSS, JavaScript",
    link: "#",
    image: project
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS.",
    tech: "React, CSS, JavaScript",
    link: "#",
    image: project
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS.",
    tech: "React, CSS, JavaScript",
    link: "#",
    image: project
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website built with React and CSS.",
    tech: "React, CSS, JavaScript",
    link: "#",
    image: project
  },
  {
    title: "E-commerce App",
    description: "An online store with shopping cart and checkout functionality.",
    tech: "React, Node.js, MongoDB, Firebase, TypeScript, Next.Js, Go lang",
    link: "#",
    image: project
  }
];

function Project() {
  return (
    <div className="app">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <img 
              src={project.image} 
              alt={project.title} 
              className="project-image" 
            />
            <div className="project-card-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <span className="tech">{project.tech}</span>
              <a href={project.link} className="project-link">
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
