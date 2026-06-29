function getComputerChoice(cChoice){
    if (cChoice === 0) return "rock";
    else if (cChoice === 1) return "paper";
    else return "scissors";

}

// console.log(getComputerChoice(Math.floor(Math.random() * 3)))

function getPlayerChoice(pChoice){
    return pChoice;    
}



// console.log(getPlayerChoice(prompt(`Choose "rock", "paper" or "scissors"`)))

let playerScore = 0;
let computerScore = 0

function playRound(playerChoice, computerChoice){
    if (playerChoice.toLowerCase() === "rock" && computerChoice === "scissors" ||
    playerChoice.toLowerCase() === "paper" && computerChoice  === "rock" ||
    playerChoice.toLowerCase() === "scissors" && computerChoice === "paper")
        console.log(`Computer picked ${computerChoice}!`), 
        console.log(`You win, ${playerChoice} beats ${computerChoice}!`), 
        playerScore++ ;
    else if (playerChoice.toLowerCase() === computerChoice)
        console.log(`Computer picked ${computerChoice}!`), 
        console.log('Draw!');
    else
        console.log(`Computer picked ${computerChoice}!`), 
        console.log(`You lose, ${computerChoice} beats ${playerChoice}!`), 
        computerScore++;
}

// playRound(getPlayerChoice(prompt(`Choose "rock", "paper" or "scissors"`)),
//     getComputerChoice(Math.floor(Math.random() * 3)))