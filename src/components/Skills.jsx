function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>Skills</h2>

      <div className="skills-grid">

        <div className="skill-card languages">
          <h3>Languages</h3>

          <div className="tags">
            <span>Java</span>
            <span>Python</span>
            <span>C</span>
          </div>
        </div>

        <div className="skill-card frontend">
          <h3>Frontend</h3>

          <div className="tags">
            <span>HTML</span>
            <span>CSS</span>
            <span>React</span>
            <span>JavaScript</span>
          </div>
        </div>

        <div className="skill-card backend">
          <h3>Backend</h3>

          <div className="tags">
            <span>Springboot</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>Django</span>
          </div>
        </div>

        <div className="skill-card database">
          <h3>Database</h3>

          <div className="tags">
            <span>MongoDB</span>
            <span>MySQL</span>
          </div>
        </div>

        <div className="skill-card tools">
          <h3>Tools</h3>

          <div className="tags">
            <span>Git</span>
            <span>GitHub</span>
            <span>VS Code</span>
          </div>
        </div>

        <div className="skill-card core">
          <h3>Core CS</h3>

          <div className="tags">
            <span>DSA</span>
            <span>OOPS</span>
            <span>DBMS</span>
            <span>Operating Systems</span>
            <span>Computer Networks</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;