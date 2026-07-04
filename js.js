
function getComputerChoice(cChoice){ 
    if (cChoice === 0) return "rock";
    else if (cChoice === 1) return "paper";
    else return "scissors";

}

function playGame(){ 
    function playRound(playerChoice, computerChoice){ 
        if (playerChoice.toLowerCase() === "rock" && computerChoice === "scissors" ||
        playerChoice.toLowerCase() === "paper" && computerChoice  === "rock" ||
        playerChoice.toLowerCase() === "scissors" && computerChoice === "paper"){
            gameState.textContent = `Computer picked ${computerChoice}! You win the round, ${playerChoice} beats ${computerChoice}!`;
            console.log(`Computer picked ${computerChoice}!`);
            console.log(`You win, ${playerChoice} beats ${computerChoice}!`);
            playerScore++ ;
            endRound();
        }
        else if (playerChoice.toLowerCase() === computerChoice){
            gameState.textContent = `Computer picked ${computerChoice}! The round is a draw!`;
            console.log(`Computer picked ${computerChoice}!`);
            console.log('Draw!');
            endRound();
        }
        else {
            gameState.textContent = `Computer picked ${computerChoice}! You lose the round, ${playerChoice} beats ${computerChoice}!`;
            console.log(`Computer picked ${computerChoice}!`); 
            console.log(`You lose, ${computerChoice} beats ${playerChoice}!`); 
            computerScore++;
            endRound();
        }
       
    }
    
    function endRound() {
        currentScore.textContent = `Player: ${playerScore} Computer:${computerScore}`;
        if (playerScore == 5) { 
            console.log(`You win ${playerScore} to ${computerScore}!`);
            gameState.textContent = `You win ${playerScore} to ${computerScore}!`;
            currentScore.textContent = `Player: 0 Computer:0`;
            playerScore = 0;
            computerScore = 0;

        }
        else if (computerScore == 5) {
            console.log(`You lose ${playerScore} to ${computerScore}!`);
            gameState.textContent = `You lose ${playerScore} to ${computerScore}!`;
            playerScore = 0;
            computerScore = 0;
        };

    }

    gameState.textContent = `Select a move to start playing.`

    let playerScore = 0;
    let computerScore = 0;

    rock.addEventListener("click", () => {
      playRound("rock", getComputerChoice(Math.floor(Math.random() * 3)))
    });
    paper.addEventListener("click", () => {
      playRound("paper", getComputerChoice(Math.floor(Math.random() * 3)))
    });
    scissors.addEventListener("click", () => {
      playRound("scissors", getComputerChoice(Math.floor(Math.random() * 3)))
    });



};



const buttonContainer = document.createElement("div");
const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");
const stateContainer = document.createElement("div")
const gameState = document.createElement("div");
const currentScore = document.createElement("div");


document.body.appendChild(stateContainer);
stateContainer.appendChild(gameState);
stateContainer.appendChild(currentScore);
document.body.appendChild(buttonContainer);
buttonContainer.appendChild(rock);
buttonContainer.appendChild(paper);
buttonContainer.appendChild(scissors);

const buttons =document.querySelectorAll("button");


buttons.forEach(item => {
    item.classList.add("button");
})


buttonContainer.setAttribute("id", "buttonContainer");
stateContainer.setAttribute("id", "stateContainer");
gameState.setAttribute("id", "gameState");
currentScore.setAttribute("id", "currentScore")
rock.setAttribute("id", "rock");
paper.setAttribute("id", "paper");
scissors.setAttribute("id", "scissors");


rock.textContent = "Rock"
paper.textContent = "Paper"
scissors.textContent = "Scissors"


playGame()