import React from "react";

function PlanetMedia({ planet }) {
  if (!planet) return null;

  return (
    <div className="planet-media">
      {planet.type === "video" ? (
        <video
          src={planet.media}
          autoPlay
          muted
          loop
          playsInline
          className="planet-video"
        />
      ) : (
        <img src={planet.media} alt={planet.name} className="planet-image" />
      )}

      <div className="planet-media-overlay">
        <h3>{planet.name}</h3>
      </div>
    </div>
  );
}

export default PlanetMedia;
