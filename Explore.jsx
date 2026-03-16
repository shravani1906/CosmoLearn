function Explore() {
  const astronomyTopics = [
    {
      title: "The Sun",
      media: "/sun.gif",
      type: "image",
      desc: "Our star — powers the entire solar system. 99.8% of all mass!",
    },
    {
      title: "The Moon",
      media: "/moon.mp4",
      type: "video",
      desc: "Earth's only natural satellite. First humans landed in 1969.",
    },
    {
      title: "Asteroids & Space Debris",
      media: "/asteroid.jpg",
      type: "image",
      desc: "Rocks, old satellites & junk orbiting Earth — collision risk!",
    },
    {
      title: "Rockets",
      media: "/rocket.mp4",
      type: "video",
      desc: "Launch vehicles that take us beyond Earth.",
    },
    {
      title: "Space Shuttles",
      media: "/space-shuttle.mp4",
      type: "video",
      desc: "Reusable spacecraft like Atlantis & Discovery.",
    },
  ];

  return (
    <section className="explore">
      <h1>Space Exploration</h1>

      <div className="explore-grid">
        <div className="explore-text">
          <h2>Humanity Beyond Earth</h2>
          <p>
            From Apollo Moon landings to Mars rovers and James Webb telescope —
            we are pushing the final frontier.
          </p>
          <p>
            Learn about every major concept: planets, stars, debris, missions
            and more.
          </p>
        </div>
        <div className="explore-media">
          <video src="/moon.mp4" autoPlay loop muted />
        </div>
      </div>

      {/* New Learning Cards */}
      <h2 className="concepts-title">Explore Astronomy Concepts</h2>
      <div className="concepts-grid">
        {astronomyTopics.map((item, i) => (
          <div key={i} className="explore-card glass">
            {item.type === "video" ? (
              <video src={item.media} autoPlay loop muted />
            ) : (
              <img src={item.media} alt={item.title} />
            )}
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <a href="/learn" className="learn-more">
              Learn More →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Explore;
