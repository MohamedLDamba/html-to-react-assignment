import React from "react";
import fmaCharacters from "./data/fma-data.ts";

import Header from "./Components/header.jsx";
import CharacterTable from "./Components/CharacterTable.jsx";
import CharacterCards from "./Components/CharacterCards.jsx";

import "./style.css";
import "./reset.css";

function App() {
  return (
    <div>
      <Header />
      <CharacterTable characters={fmaCharacters} />
      <CharacterCards characters={fmaCharacters} />
    </div>
  );
}

export default App;
