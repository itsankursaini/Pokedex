import { useEffect, useState } from "react";
import axios from 'axios';
import './Pokemonlist.css';
import Pokemon from "../Pokemon/Pokemon";

function PokemonList({ searchTerm }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function fetchPokemonList() {
    const response = await axios.get('https://pokeapi.co/api/v2/pokemon?limit=30');
    const pokemonResult = response.data.results;
    const pokemonData = await axios.all(
      pokemonResult.map((pokemon) => axios.get(pokemon.url))
    );

    const res = pokemonData.map((pokeData) => {
      const pokemon = pokeData.data;
      return {
        id: pokemon.id,
        name: pokemon.name,
        image: pokemon.sprites.other?.dream_world?.front_default || "",
        types: pokemon.types.map((t) => t.type.name),
      };
    });

    setPokemonList(res);
    setIsLoading(false);
  }

  useEffect(() => {
    fetchPokemonList();
  }, []);

  const filteredList = pokemonList.filter((p) =>
    p.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="pokemon-list">
      <div className="list">Pokemon List</div>
      <div className="pokemon-grid">
        {isLoading ? (
          'Loading...'
        ) : (
          filteredList.map((p) => (
            <Pokemon key={p.id} name={p.name} image={p.image} types={p.types} />
          ))
        )}
      </div>
    </div>
  );
}

export default PokemonList;
