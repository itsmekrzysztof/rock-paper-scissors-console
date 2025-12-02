let humanScore = 0;
let computerScore = 0;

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

function playRound(computer, human) {
    human = human.toLowerCase();

    if (human === "rock" && computer === "scissors") {
        return "You win! Rock beats scissors";
    }
    else if (human === "paper" && computer === "rock") {
        return "You win! Paper beats rock";
    }
    else if (human === "scissors" && computer === "paper") {
        return "You win! Scissors beats paper";
    }
    else if (computer === "rock" && human === "scissors")
    {
        return "You lose! Rock beats scissors";
    }
    else if (computer === "paper" && human === "rock") {
        return "You lose! Paper beats rock";
    }
    else if (computer === "scissors" && human === "paper") {
        return "You lose! Scissors beats paper";
    }
    else {
        return "It's a tie!";
    }
}

let computer = getComputerChoice();
let human = getHumanChoice();

console.log(playRound(computer, human));