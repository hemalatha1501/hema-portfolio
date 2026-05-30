function Projects() {
  const projects = [
    {
      title: "Factory Machine Event System",
      description:
        "Developed a Java based backend system to ingest, validate, deduplicate, and update high-volume factory machine events.",
      tech:"Java 17, Springboot, JPA, JWT Authentication",
        github: "https://github.com/hemalatha1501/factory-machine-event-backend",
    },
    {
      title: "DL-Driven Water Quality Prediction",
      description:
        "Deep learning-based water quality prediction system using hyperspectral signatures for estuarine environments.",
      tech: "Python, TensorFlow, Machine Learning",
      github: "https://github.com/hemalatha1501/WaterQualityPredictionUsingHSI",
    },
    {
      title: "Finance Backend System",
      description:
        "Role-based backend system for managing financial transactions, analytics, and secure API operations.",
      tech: "Node.js, Express.js, MongoDB",
      github: "https://github.com/hemalatha1501/Finance-Dashboard-Backend",
    },
  ];

  return (
    <section id="projects" className="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="tech-stack">
              {project.tech}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;