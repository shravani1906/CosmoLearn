function SolarSystem() {
  return (
    <section className="solar">
      <h1>The Solar System</h1>

      <div className="solar-grid">
        <video src="/earth.mp4" autoPlay loop muted />

        <video src="/mars.mp4" autoPlay loop muted />

        <video src="/jupiter.mp4" autoPlay loop muted />

        <img src="/saturn.gif" />

        <img src="/neptune.gif" />

        <img src="/venus.gif" />
      </div>
    </section>
  );
}

export default SolarSystem;
