import "./character-ratings.css";

function CharacterRow({ character, rowType }) {
  return (
    <tr className={rowType}>
      <td>{character.name}</td>
      <td>{character.skillset.join(", ")}</td>
      <td>{character.votes}</td>
    </tr>
  );
}

export default CharacterRow;
