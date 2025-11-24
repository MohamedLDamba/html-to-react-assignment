import CharacterRow from "./CharacterRow.jsx";
import "./character-ratings.css";

function CharacterTable({ characters }) {
  const topFive = [...characters].sort((a, b) => b.votes - a.votes).slice(0, 5);

  return (
    <section id="character-ratings">
      <h4>Top Characters</h4>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Skillset</th>
            <th>Votes</th>
          </tr>
        </thead>

        <tbody>
          {topFive.map((char, i) => (
            <CharacterRow
              key={char.name}
              character={char}
              rowType={i % 2 === 0 ? "dark" : "light"}
            />
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default CharacterTable;
