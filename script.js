function getComputerChoice() {
    randomNumber = Math.round(Math.random() * 2);
    switch(randomNumber) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }
}

function getHumanChoice() {
    let humanChoice = prompt("What is your choice: rock, paper or scissors?");
    return humanChoice;
}

function playRound(computer, human, computerScore, humanScore) {
    human = human.toLowerCase();

    if (human === "rock" && computer === "scissors") {
        humanScore += 1;
        alert( "You win! Rock beats scissors");
    }
    else if (human === "paper" && computer === "rock") {
        humanScore += 1;
        alert( "You win! Paper beats rock");
    }
    else if (human === "scissors" && computer === "paper") {
        humanScore += 1;
        alert( "You win! Scissors beats paper");
    }
    else if (computer === "rock" && human === "scissors")
    {
        computerScore += 1;
        alert( "You lose! Rock beats scissors");
    }
    else if (computer === "paper" && human === "rock") {
        computerScore += 1;
        alert("You lose! Paper beats rock");
    }
    else if (computer === "scissors" && human === "paper") {
        computerScore += 1;
        alert("You lose! Scissors beats paper");
    }
    else {
        alert( "It's a tie!");
    }
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let i = 0;
    
    while (i < 5)
    {
    let computer = getComputerChoice();
    let human = getHumanChoice();
    playRound(computer, human, humanScore, computerScore);
    i++;
    }
    if (humanScore > computerScore) {
        alert("Game ended, human wins.");
    }
    else if (computerScore > humanScore) {
        alert("Game ended, computer wins.");
    }
    else {
        alert("Game ended, It's a tie.");
    }
}

playGame();

