let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const colorChange = document.querySelector(".full");
const finuserScore = document.querySelector("#user-score");
const fincompScore = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx]; 
    
}
const drawGame = () => {
    console.log("Game was Draw.");
    msg.innerText = "Game was draw .Play again!";
    colorChange.style.backgroundColor = "yellow";
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        console.log("You win! ");
         msg.innerText = "You Win! ";
        colorChange.style.backgroundColor = "green";
        userScore++;
        finuserScore.innerText=userScore;
    } else {
        console.log("You lose");
         msg.innerText = "You lose";
         colorChange.style.backgroundColor = "red";
         compScore++;
         fincompScore.innerText=compScore;

    }
}
const playGame = (userChoice) => {
    console.log("User choice = ",userChoice);
    //generate computer choice
    const compChoice = genCompChoice();
    console.log("comp  choice = ",compChoice);
    if (userChoice === compChoice){
        drawGame();
    } else {
        let userWin = true;
        if(userChoice === "rock") {
            //scissors paper
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice === "paper") {
            //rock,scissors
            userWin = compChoice==="scissors" ? false : true;
        } else {
            //rock ,paper
            userWin = compChoice === "rock" ? false :true;
        }
        showWinner(userWin , userChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});