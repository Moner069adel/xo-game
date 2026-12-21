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

const WINNING_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function findWinner(state) {
    for (const [a, b, c] of WINNING_LINES) {
        if (state[a] && state[a] === state[b] && state[a] === state[c]) {
            return { winner: state[a], line: [a, b, c] };
        }
    }
    return null;
}

function isDraw(state) {
    return state.every((cell) => cell !== null);
}

function highlightWinningLine(line) {
    line.forEach((index) => {
        cells[index].classList.add("win");
    });
}

function handleCellClick(event) {
    const cell = event.target.closest(".cell");
    if (!cell || isGameOver) return;

    const index = Number(cell.dataset.index);
    if (Number.isNaN(index) || boardState[index] !== null) return;

    boardState[index] = currentPlayer;
    renderBoard();

    const winResult = findWinner(boardState);
    if (winResult) {
        isGameOver = true;
        highlightWinningLine(winResult.line);
        updateStatus(`الفائز هو اللاعب: ${winResult.winner}`);
        return;
    }

    if (isDraw(boardState)) {
        isGameOver = true;
        updateStatus("تعادل! لا يوجد فائز");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`دور اللاعب: ${currentPlayer}`);
}
function restartGame() {
    boardState = Array(9).fill(null);
    currentPlayer = "X";
    isGameOver = false;

    cells.forEach((cell) => cell.classList.remove("win"));
    renderBoard();
    updateStatus(`دور اللاعب: ${currentPlayer}`);
}

restartBtn.addEventListener("click", restartGame);