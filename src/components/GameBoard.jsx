export default function GameBoard({ onSelectSquare, gameBoardData }) {
  //   const [gameBoard, setGameBoard] = useState(initialGameBoard);
  //   const handleGameBoardClick = (rowIndex, colIndex) => {
  //     setGameBoard((prevGameBoard) => {
  //       const updatedGameBoard = [...prevGameBoard.map((el) => [...el])];

  //       updatedGameBoard[rowIndex][colIndex] = activePlayer;

  //       return updatedGameBoard;
  //     });
  //     onSelectSquare();
  //   };
  return (
    <ol id='game-board'>
      {gameBoardData.map((row, rowIndex) => (
        <li key={rowIndex}>
          <ol>
            {row.map((playerSymbol, playerSymbolIndex) => (
              <li key={playerSymbolIndex}>
                <button
                  onClick={() => onSelectSquare(rowIndex, playerSymbolIndex)}
                  disabled={playerSymbol != null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
