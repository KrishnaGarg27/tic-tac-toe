function checkWin(cells) {
  const lines = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
    [1, 4, 7],
    [2, 5, 8],
    [3, 6, 9],
    [1, 5, 9],
    [3, 5, 7],
  ];
  for (line of lines) {
    const [i, j, k] = line;
    if (
      cells[i].player &&
      cells[i].player === cells[j].player &&
      cells[j].player === cells[k].player
    )
      return true;
  }
  return false;
}

function playGame() {
  const cells = {};
  let turn = 1;
  let totalTurns = 0;

  for (let i = 1; i <= 9; i++) {
    const cell = document.createElement("button");
    cell.classList.add("cells");
    cells[i] = {
      cell,
      player: null,
    };
    cell.addEventListener("click", () => {
      if (!cells[i].player) {
        cells[i].player = turn;
        cells[i].cell.textContent = turn === 1 ? "X" : "O";
        totalTurns += 1;
        if (checkWin(cells)) {
          overlay.style.display = "flex";
          body.style.position = "fixed";
          resultHead.textContent = "Congratulations!!";
          resultMsg.textContent = `Player ${turn} has won!!`;
        } else if (totalTurns === 9) {
          overlay.style.display = "flex";
          body.style.position = "fixed";
          resultHead.textContent = "Uh..uh..!!";
          resultMsg.textContent = "Its a Draw..";
        } else {
          turn = turn === 1 ? 2 : 1;
          message.textContent = `Player ${turn} plays!!`;
        }
      }
    });
    board.appendChild(cell);
  }
}

const body = document.querySelector("body");
const board = document.querySelector(".board");
const message = document.querySelector(".message");
const overlay = document.querySelector(".overlay");
const resultHead = document.querySelector(".result-head");
const resultMsg = document.querySelector(".result-msg");
const playAgain = document.querySelector(".play-again");

playAgain.addEventListener("click", () => {
  overlay.style.display = "none";
  body.style.position = "relative";
  board.replaceChildren();
  message.textContent = "Player 1 plays!!";
  playGame();
});

playGame();
