function FeaturedProject() {
  return (
    <section className="featured">

      <div className="featured-card">

        <span className="featured-tag">
          Featured Project
        </span>

        <h2>
          Factory Machine Event System
        </h2>

        <p>
          Designed and developed a scalable backend system to ingest,
          validate, deduplicate, and process high-volume factory machine
          events. Built secure REST APIs with authentication and optimized
          data handling for reliable event management.
        </p>
        <div className="highlights">
  <span>✓ Secure Authentication</span>
  <span>✓ Event Processing Pipeline</span>
  <span>✓ RESTful APIs</span>
  <span>✓ Database Optimization</span>
</div>
        <div className="featured-tech">
          <span>Java</span>
          <span>Spring Boot</span>
          <span>JPA</span>
          <span>JWT</span>
          <span>REST APIs</span>
          <span>MySQL</span>
        </div>

        <div className="featured-links">
          <a
            href="https://github.com/hemalatha1501/factory-machine-event-backend"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            View on GitHub
          </a>
        </div>

      </div>

    </section>
  );
}

export default FeaturedProject;