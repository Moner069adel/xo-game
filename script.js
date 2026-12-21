const boardEl = document.getElementById("board");
const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const restartBtn = document.getElementById("restart-btn");

let boardState = Array(9).fill(null);
let currentPlayer = "X";
let isGameOver = false;

function updateStatus(message) {
    statusEl.textContent = message;
}

function renderBoard() {
    cells.forEach((cell, index) => {
        const value = boardState[index];
        cell.textContent = value ?? "";
        cell.classList.remove("x", "o", "taken");

        if (value) {
            cell.classList.add(value.toLowerCase(), "taken");
        }
    });
}

function handleCellClick(event) {
    const cell = event.target.closest(".cell");
    if (!cell || isGameOver) return;

    const index = Number(cell.dataset.index);
    if (Number.isNaN(index) || boardState[index] !== null) return;

    boardState[index] = currentPlayer;
    renderBoard();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`دور اللاعب: ${currentPlayer}`);
}

boardEl.addEventListener("click", handleCellClick);
renderBoard();
updateStatus(`دور اللاعب: ${currentPlayer}`);