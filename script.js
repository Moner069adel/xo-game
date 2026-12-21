const boardEl = document.getElementById("board");
const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const newRoundBtn = document.getElementById("new-round-btn");
const resetScoreBtn = document.getElementById("reset-score-btn");

const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawsEl = document.getElementById("score-draws");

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

let boardState = Array(9).fill(null);
let currentPlayer = "X";
let isGameOver = false;

let scores = {
    X: 0,
    O: 0,
    draws: 0,
};

function updateStatus(message) {
    statusEl.textContent = message;
}

function renderScoreboard() {
    scoreXEl.textContent = scores.X;
    scoreOEl.textContent = scores.O;
    scoreDrawsEl.textContent = scores.draws;
}

function renderBoard() {
    cells.forEach((cell, index) => {
        const value = boardState[index];
        cell.textContent = value ?? "";
        cell.classList.remove("x", "o", "taken", "win");

        if (value) {
            cell.classList.add(value.toLowerCase(), "taken");
        }
    });
}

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
        scores[winResult.winner] += 1;
        renderScoreboard();
        highlightWinningLine(winResult.line);
        updateStatus(`الفائز هو اللاعب: ${winResult.winner}`);
        return;
    }

    if (isDraw(boardState)) {
        isGameOver = true;
        scores.draws += 1;
        renderScoreboard();
        updateStatus("تعادل! لا يوجد فائز");
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`دور اللاعب: ${currentPlayer}`);
}

function startNewRound() {
    boardState = Array(9).fill(null);
    currentPlayer = "X";
    isGameOver = false;

    renderBoard();
    updateStatus(`دور اللاعب: ${currentPlayer}`);
}

function resetScoreboard() {
    scores = { X: 0, O: 0, draws: 0 };
    renderScoreboard();
    startNewRound();
}

boardEl.addEventListener("click", handleCellClick);
newRoundBtn.addEventListener("click", startNewRound);
resetScoreBtn.addEventListener("click", resetScoreboard);

renderScoreboard();
renderBoard();
updateStatus(`دور اللاعب: ${currentPlayer}`);