import React, { useState, useEffect } from "react";
import "./PokemonList.css";

function PokemonList() {
  const [pokemonList, setPokemonList] = useState([]);
  const [search, setSearch] = useState("");
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);

  const limit = 30;

  useEffect(() => {
    async function fetchPokemon() {
      try {
        setLoading(true);
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        const data = await res.json();

        const detailedData = await Promise.all(
          data.results.map(async (pokemon) => {
            const res = await fetch(pokemon.url);
            return await res.json();
          })
        );

        setPokemonList(detailedData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching Pokemon:", error);
        setLoading(false);
      }
    }

    fetchPokemon();
  }, [offset]);

  const filteredPokemon = pokemonList.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pokemon-list-container">
      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search Pokemon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="pagination-buttons">
        <button onClick={() => setOffset(Math.max(offset - limit, 0))} disabled={offset === 0}>
          ⬅ Previous
        </button>
        <button onClick={() => setOffset(offset + limit)}>Next ➡</button>
      </div>

      {loading ? (
        <div className="loader">Loading...</div>
      ) : (
        <div className="pokemon-grid">
          {filteredPokemon.map((pokemon) => {
            const mainType = pokemon.types[0].type.name;
            return (
              <div key={pokemon.id} className={`pokemon-card ${mainType}`}>
                <img
                  src={pokemon.sprites.front_default}
                  alt={pokemon.name}
                  className="pokemon-image"
                />
                <h3 className="pokemon-name">{pokemon.name}</h3>
                <p className="pokemon-type">
                  Type: {pokemon.types.map((t) => t.type.name).join(", ")}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default PokemonList;
