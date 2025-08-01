import { useState } from "react";
import PokemonList from "../PokemonList/PokemonList";
import Search from "../Search/Search";
import "./Pokedex.css";

function Pokedex() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="pokedex-wrapper">
      <h1 id="pokemon-heading">Pokemon</h1>
      <Search onSearchChange={setSearchTerm} />
      <PokemonList searchTerm={searchTerm} />
    </div>
  );
}

export default Pokedex;
