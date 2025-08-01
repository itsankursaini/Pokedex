import './Pokemon.css';

function Pokemon({ name, image, types }) {
  return (
    <div className="pokemon-card">
      <img src={image} alt={name} />
      <h3>{name.charAt(0).toUpperCase() + name.slice(1)}</h3>
      <div className="pokemon-types">
        {types.map(type => (
          <span key={type} className="pokemon-type">{type}</span>
        ))}
      </div>
    </div>
  );
}

export default Pokemon;
