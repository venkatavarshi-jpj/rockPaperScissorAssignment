// Select HTML elements using DOM

const choices = document.querySelectorAll(".choice");

const result = document.getElementById("result");

const playerChoice = document.getElementById("playerChoice");

const computerChoice = document.getElementById("computerChoice");

const playerScore = document.getElementById("playerScore");

const computerScore = document.getElementById("computerScore");

const resetBtn = document.getElementById("resetBtn");


// Create score variables

let userScore = 0;
let compScore = 0;


//  Create computer choice function

function getComputerChoice() {

    const options = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * 3);

    return options[randomIndex];
}


// Play game function

function playGame(userChoice) {

    const compChoice = getComputerChoice();

    // Display choices

    playerChoice.textContent = "Your Choice: " + userChoice;

    computerChoice.textContent = "Computer Choice: " + compChoice;


    // Check game result

    if (userChoice === compChoice) {

        result.textContent = "It's a Draw!";

    }

    else if (
        (userChoice === "rock" && compChoice === "scissors") ||
        (userChoice === "paper" && compChoice === "rock") ||
        (userChoice === "scissors" && compChoice === "paper")
    ) {

        userScore++;

        result.textContent = "You Win!";

    }

    else {

        compScore++;

        result.textContent = "Computer Wins!";

    }


    // Update scores in HTML

    playerScore.textContent = userScore;

    computerScore.textContent = compScore;

}


//Add click events to buttons

choices.forEach(function(button) {

    button.addEventListener("click", function() {

        const userChoice = button.dataset.choice;

        playGame(userChoice);

    });

});


//  Reset game

resetBtn.addEventListener("click", function() {

    userScore = 0;

    compScore = 0;

    playerScore.textContent = 0;

    computerScore.textContent = 0;

    result.textContent = "Let's Play!";

    playerChoice.textContent = "Your Choice: -";

    computerChoice.textContent = "Computer Choice: -";

});