const winningCombination = (gameBoard) => {
  //Check Rows

  for (let row of gameBoard) {
    if (row[0] !== null && row[0] === row[1] && row[0] === row[2]) {
      return row[0];
    }
  }
  //Check Columns
  for (let i = 0; i < gameBoard.length; i++) {
    if (
      gameBoard[0][i] !== null &&
      gameBoard[0][i] === gameBoard[1][i] &&
      gameBoard[0][i] === gameBoard[2][i]
    ) {
      return gameBoard[0][i];
    }
  }

  //Check left top to right bottom

  if (
    gameBoard[0][0] !== null &&
    gameBoard[0][0] === gameBoard[1][1] &&
    gameBoard[0][0] === gameBoard[2][2]
  ) {
    return gameBoard[0][0];
  }
  //Check right top to left bottom
  if (
    gameBoard[0][2] !== null &&
    gameBoard[0][2] === gameBoard[1][1] &&
    gameBoard[0][2] === gameBoard[2][0]
  ) {
    return gameBoard[0][2];
  }
  return null;
};
export default winningCombination;
