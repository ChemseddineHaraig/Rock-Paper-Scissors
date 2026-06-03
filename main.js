function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let round = 1;
  function getComputerChoice() {
    let n = Math.ceil(Math.random() * 3);
    switch (n) {
      case 1:
        return "rock";
        break;
      case 2:
        return "paper";
        break;
      case 3:
        return "scissors";
        break;
    }
  }

  function getHumanChoice() {
    let yourChoise = prompt(
      ` Round number ${round++} 
  Give me Your Choise Pls! your score
  Your Score:${humanScore} -Computer Score:${computerScore}`,
    );
    return yourChoise.toLowerCase();
  }

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      return "it's tie";
    }
    const humanWin =
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "scissors" && computerChoice === "paper");
    if (humanWin) {
      humanScore += 1;
      return `you win! ${humanChoice} beats ${computerChoice}`;
    } else {
      computerScore += 1;
      return `you lose! ${computerChoice} beats ${humanChoice}`;
    }
  }
  for (let i = 0; i++; i < 5) {
    console.log(playRound(getHumanChoice(), getComputerChoice()));
  }

  if (humanScore === computerScore) {
    console.log("it's tie");
  } else if (humanScore > computerScore) {
    console.log(`Congratulation You win!`);
  } else {
    console.log(`Hard Luck you lose!`);
  }
}
playGame();
