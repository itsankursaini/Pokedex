import React from "react";
import PokemonList from "./components/PokemonList/PokemonList";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", margin: "20px 0" }}>Pokemon Explorer</h1>
      <PokemonList />
    </div>
  );
}

export default App;
