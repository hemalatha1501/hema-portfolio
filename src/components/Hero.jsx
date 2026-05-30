import profilePic from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <div className="hero-text">



          <h1>I'm Hema Latha</h1>

          <h2>
            Aspiring Software Developer | AI Enthusiast
          </h2>

          <p className="location">
            Haryana, India | Open to Software Engineering Opportunities
          </p>

          <p>
            Turning ideas into applications through code, curiosity, and
            continuous learning. Passionate about Software Development,
            Artificial Intelligence, and building technology that creates
            real-world impact. Skilled in Java, Python, React, and Node.js,
            with experience in research, full-stack project development,
            and designing practical solutions to real-world challenges.
          </p>

          <div className="hero-buttons">
            <a
              href="/Alapati Hema Latha CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              Resume
            </a>

            <a
              href="https://www.linkedin.com/in/alapati-hema-latha/"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/hemalatha1501"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              GitHub
            </a>
          </div>

        </div>

        <div className="hero-image">
          <img src={profilePic} alt="Hema Latha" />
        </div>

      </div>
    </section>
  );
}

export default Hero;