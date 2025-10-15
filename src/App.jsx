import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import { useState } from "react";
import Log from "./components/Log";
import winningCombination from "./utils/winningCombination";
import GameOver from "./components/GameOver";
const randomNum = Math.random() * 100 + 1;

const deriveActivePlayer = (gameTurns) => {
  let currentPlayer = randomNum && randomNum >= 50 ? "O" : "X";

  if (gameTurns.length > 0 && gameTurns[0].player === currentPlayer) {
    currentPlayer = currentPlayer == "X" ? "O" : "X";
  }
  return currentPlayer;
};
const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
let clickCount = 0;
function App() {
  // const [activePlayer, setActivePlayer] = useState("X");
  const [players, setPlayers] = useState({
    X: "player x",
    O: "player Y",
  });
  const [gameTurns, setGameTurns] = useState([]);
  let gameBoard = [...initialGameBoard].map((array) => [...array]);
  for (let turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;
    gameBoard[row][col] = player;
  }
  let winningComb = winningCombination(gameBoard);
  const activePlayer = deriveActivePlayer(gameTurns);

  // if (winningComb !== null) {
  //   console.log("Winner is" + activePlayer);
  // }

  const handlePlayerChange = (rowIndex, colIndex) => {
    clickCount += 1;

    // setActivePlayer((activePlayer) => (activePlayer == "X" ? "O" : "X"));
    setGameTurns((prevTurns) => {
      const updatedTurns = [
        {
          square: { row: rowIndex, col: colIndex },
          player: deriveActivePlayer(prevTurns),
        },
        ...prevTurns,
      ];

      return updatedTurns;
    });
  };

  const restartGame = () => {
    setGameTurns([]);
    gameBoard = initialGameBoard;
  };
  const handlePlayerNameChange = (symbol, newName) => {
    setPlayers((prevPlayers) => {
      return {
        ...prevPlayers,
        [symbol]: newName,
      };
    });
  };
  return (
    <main>
      <div id='game-container'>
        <ol id='players' className='highlight-player'>
          <Player
            name={players.X}
            symbol={"X"}
            isActive={activePlayer == "X"}
            onNameChange={handlePlayerNameChange}
          />
          <Player
            name={players.O}
            symbol={"O"}
            isActive={activePlayer == "O"}
            onNameChange={handlePlayerNameChange}
          />
        </ol>
        <div>
          {((winningComb && winningComb != null) ||
            (winningComb == null && gameTurns.length == 9)) && (
            <GameOver onRestart={restartGame} winner={players[winningComb]} />
          )}

          <GameBoard
            onSelectSquare={handlePlayerChange}
            activePlayer={activePlayer}
            gameBoardData={gameBoard}
          />
        </div>
      </div>
      <Log turns={gameTurns} />
    </main>
  );
}

export default App;
