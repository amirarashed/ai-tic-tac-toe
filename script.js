// Game state
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

// Elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

// Click events
cells.forEach(cell => {
  cell.addEventListener("click", playerMove);
});

function playerMove(e) {
  const index = e.target.dataset.index;

  if (board[index] !== "" || !gameActive) return;

  // Player move
  board[index] = "X";
  e.target.textContent = "X";

  if (checkWinner("X")) {
    statusText.textContent = "You win!";
    gameActive = false;
    return;
  }

  // AI move
  aiMove();

  // Draw check
  if (!board.includes("") && gameActive) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
  }
}

function aiMove() {
  let empty = board
    .map((val, i) => (val === "" ? i : null))
    .filter(v => v !== null);

  if (empty.length === 0) return;

  let randomIndex = empty[Math.floor(Math.random() * empty.length)];

  board[randomIndex] = "O";
  cells[randomIndex].textContent = "O";

  if (checkWinner("O")) {
    statusText.textContent = "AI wins!";
    gameActive = false;
  }
}

function checkWinner(player) {
  const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return wins.some(combo => {
    return combo.every(i => board[i] === player);
  });
}

// 🔁 Restart (KEEP THIS AT THE BOTTOM)
function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  statusText.textContent = "";

  cells.forEach(cell => {
    cell.textContent = "";
  });
}