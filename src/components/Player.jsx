import { useState } from "react";

export default function Player({ name, symbol, isActive, onNameChange }) {
  const [isEditing, setIsEditing] = useState(false);

  const [playerName, setPlayerName] = useState(name);
  const handleChange = (event) => {
    setPlayerName(event.target.value);
  };
  const handleClick = () => {
    setIsEditing((editing) => !editing);
    onNameChange(symbol, playerName);
  };
  let editablePlayerName = <span className='player-name'>{playerName}</span>;
  if (isEditing) {
    editablePlayerName = (
      <input value={playerName} onChange={handleChange} type='text' required />
    );
  }
  return (
    <li className={isActive ? "active" : undefined}>
      <span className='player'>
        {editablePlayerName}
        <span className='player-symbol'>{symbol}</span>
      </span>
      <button onClick={handleClick}>{isEditing ? "Save" : "Edit"}</button>
    </li>
  );
}
