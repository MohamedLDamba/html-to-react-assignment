import CharacterCard from "./CharacterCard.jsx";

import "./character-cards.css";

function CharacterCards({ characters }) {
  return (
    <section id="character-cards">
      {characters.map((char) => (
        <CharacterCard key={char.name} character={char} />
      ))}
    </section>
  );
}

export default CharacterCards;
