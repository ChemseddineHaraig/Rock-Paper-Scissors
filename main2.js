function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

const playerDisplay = document.getElementById("player-display");
const opponentDisplay = document.getElementById("opponent-display");
const statusText = document.getElementById("status-text");
const playerScore = document.getElementById("player-score");
const opponentScore = document.getElementById("opponent-score");
const gameResult = document.createElement("p");
const choiceBtn = document.querySelectorAll(".choice-btn");
gameResult.className = "status-message";
let humanScore = 0;
let computerScore = 0;
let round = 1;
function playRound(humanChoice) {
  const computerChoice = getComputerChoice();
  if (humanChoice === "rock") {
    playerDisplay.textContent = "✊";
    playerDisplay.style.backgroundColor = "#ff9f43";
  }
  if (humanChoice === "paper") {
    playerDisplay.textContent = "✋";
    playerDisplay.style.backgroundColor = "#1dd1a1";
  }
  if (humanChoice === "scissors") {
    playerDisplay.textContent = "✌️";
    playerDisplay.style.backgroundColor = "#54a0ff";
  }
  if (computerChoice === "scissors") {
    opponentDisplay.textContent = "✌️";
    opponentDisplay.style.backgroundColor = "#54a0ff";
  }
  if (computerChoice === "paper") {
    opponentDisplay.textContent = "✋";
    opponentDisplay.style.backgroundColor = "#1dd1a1";
  }
  if (computerChoice === "rock") {
    opponentDisplay.textContent = "✊";
    opponentDisplay.style.backgroundColor = "#ff9f43";
  }

  if (humanChoice === computerChoice) {
    statusText.textContent = `Round ${round}: it's tie you both chose ${humanChoice}`;
  }
  const humanWin =
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "scissors" && computerChoice === "paper");
  const computerWin =
    (computerChoice === "paper" && humanChoice === "rock") ||
    (computerChoice === "rock" && humanChoice === "scissors") ||
    (computerChoice === "scissors" && humanChoice === "paper");
  if (humanWin) {
    humanScore += 1;
    statusText.textContent = `Round ${round}: you win! ${humanChoice} beats ${computerChoice}`;
    playerScore.textContent = humanScore;
  }
  if (computerWin) {
    computerScore += 1;
    statusText.textContent = `Round ${round}: you lose! ${computerChoice} beats ${humanChoice}`;
    opponentScore.textContent = computerScore;
  }
  if (round === 5) {
    if (computerScore === humanScore) {
      gameResult.textContent = `The Game Ended in a Tie, click the reset button below if you want to play another game`;
    }
    if (computerScore > humanScore) {
      gameResult.textContent = `The Game Ended , hard luck the computer win, click the reset button below if you want to play another game`;
    }
    if (humanScore > computerScore) {
      gameResult.textContent = `The Game Ended , Congratulation the you win, click the reset button below if you want to play another game`;
    }
    statusText.after(gameResult);
    choiceBtn.forEach((btn) => (btn.disabled = true));
  } else {
    round++;
  }
}
function resetGame() {
  humanScore = 0;
  computerScore = 0;
  round = 1;
  opponentDisplay.textContent = "❔";
  playerDisplay.textContent = "❔";
  playerDisplay.style.backgroundColor = " rgba(255, 255, 255, 0.6)";
  opponentDisplay.style.backgroundColor = " rgba(255, 255, 255, 0.6)";
  document.getElementById("player-score").textContent = 0;
  document.getElementById("opponent-score").textContent = 0;
  document.getElementById("status-text").textContent =
    "Click a button below to play!";
  gameResult.remove();
  choiceBtn.forEach((btn) => (btn.disabled = false));
  // also remove any leftover "game ended" message
}
