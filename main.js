let yourChoise = prompt("Give me Your Choise Pls!");
function getHumanChoice() {
  return yourChoise;
}
console.log(`Your Choise is ${getHumanChoice()}`);
function getComputerChoice() {
  n = Math.ceil(Math.random() * 3);
  switch (n) {
    case 1:
      return "rock";
      break;
    case 2:
      return "paper";
      break;
    case 3:
      return "sissors";
      break;
  }
}
console.log(getComputerChoice());
