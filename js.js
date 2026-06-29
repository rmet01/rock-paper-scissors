function getComputerChoice(cChoice){
    if (cChoice === 0) return "rock";
    else if (cChoice === 1) return "paper";
    else return "scissors";

}

console.log(getComputerChoice(Math.floor(Math.random() * 3)))