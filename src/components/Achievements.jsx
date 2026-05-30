function Achievements() {
  const achievements = [
    {
      title: "Top 10",
      subtitle: "University Rank",
      desc: "Ranked among the top-performing students in the university based on academic excellence."
    },
    {
      title: "2+",
      subtitle: "National Hackathons",
      desc: "Participated in Google Girl Hackathon 2025 and Smart India Hackathon."
    },
    {
      title: "Leadership",
      subtitle: "Experience",
      desc: "Led multiple academic and technical project teams."
    },
    {
      title: "Placement",
      subtitle: "Volunteer",
      desc: "Supported recruitment activities and student coordination."
    }
  ];

  return (
    <section id="achievements" className="achievements">
      <h2>Achievements</h2>

      <div className="achievement-grid">
        {achievements.map((item, index) => (
          <div className="achievement-card" key={index}>
            <div className="achievement-front">
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </div>

            <div className="achievement-back">
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;