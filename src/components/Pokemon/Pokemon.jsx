import React from "react";
import "./Pokemon.css";

// Type to background color mapping
const typeColors = {
  fire: "#FDDFDF",
  water: "#DEF3FD",
  grass: "#DEFDE0",
  electric: "#FCF7DE",
  psychic: "#EAEDA1",
  ice: "#e0f5ff",
  dragon: "#97b3e6",
  dark: "#707070",
  fairy: "#fceaff",
  bug: "#f8d5a3",
  normal: "#F5F5F5",
  fighting: "#E6E0D4",
  flying: "#F5F5F5",
  poison: "#98d7a5",
  ground: "#f4e7da",
  rock: "#d5d5d4",
  ghost: "#e8eaf6",
  steel: "#f4f4f4",
};

function Pokemon({ name, image, types }) {
  const mainType = types[0]?.toLowerCase();
  const bgColor = typeColors[mainType] || "#fff";

  return (
    <div className="pokemon-card" style={{ backgroundColor: bgColor }}>
      <img src={image} alt={name} className="pokemon-image" />
      <h3 className="pokemon-name">{name.charAt(0).toUpperCase() + name.slice(1)}</h3>
      <div className="pokemon-types">
        {types.map((type) => (
          <span key={type} className="pokemon-type">
            {type}
          </span>
        ))}
      </div>
    </div>
  );
}

export default Pokemon;
