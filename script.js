let userScore = 0;
let compScore = 0 ;

let userSelection = "" ;
let compSelection = "" ;

let images = document.querySelectorAll(".image-div") ;
images.forEach((element)=>{
    console.log(element) ;
    element.addEventListener("click" , ()=>{
        userSelection = element.innerText ;
        console.log(element.innerText) ;
        playGame() ;
    });
});


let compArray = ["rock", "paper", "scissors"] ;
let youText = document.querySelector("#yourText") ;
let compText = document.querySelector("#compText") ;

let playGame = ()=>{
    compSelection = compArray[Math.floor(Math.random() * 3)] ;
    youText.innerText = (`chose ${userSelection}`) ;
    compText.innerText = (`chose ${compSelection}`) ;
    console.log("Your choice: ", userSelection , " Computer Selection: " , compSelection) ;
    scoreIncrease () ;
}

let message = document.querySelector(".msg");
// let messageContainer = document.querySelector(".msg-container") ;
// console.log(message.innerText) ;

let youScore = document.querySelector("#you-score") ;
let computerScore = document.querySelector("#computer-score") ;

// youScore = userScore ;
// computerScore = compScore ;

let scoreIncrease = ()=>{
    if (userSelection == compSelection) {
        console.log("Math Drawn") ;
        message.innerText = "Draw Occurs";
        // message.style.backgroundColor = "cornflowerblue" ;
        message.style.backgroundColor = "thistle" ;
    } else {
        if(userSelection == 'rock' && compSelection == "paper"){
            console.log("You lose") ;
            message.innerText = "You Lose";
            message.style.backgroundColor = "red" ;
            // compScore++ ;
            compScore = compScore + 1 ;
            computerScore.innerText = compScore ;
        }
        else if(userSelection == 'rock' && compSelection == "scissors"){
            console.log("You win") ;
            message.innerText = "You Win";
            message.style.backgroundColor = "green" ;
            // userScore++ ;
            compScore = compScore + 1 ;
            youScore.innerText = userScore ;
        }
        else if(userSelection == 'paper' && compSelection == "rock"){
            console.log("You win") ;
            message.innerText = "You Win";
            message.style.backgroundColor = "green" ;
            // userScore++ ;
            userScore = userScore + 1 ;
            youScore.innerText = userScore ;
        }
        else if(userSelection == 'paper' && compSelection == "scissors"){
            console.log("You lose") ;
            message.innerText = "You Lose";
            message.style.backgroundColor = "red" ;
            // compScore++ ;
            compScore = compScore + 1 ;
            computerScore.innerText = compScore ;
        }
        else if(userSelection == 'scissors' && compSelection == "paper"){
            console.log("You win") ;
            message.innerText = "You Win";
            message.style.backgroundColor = "green" ;
            userScore++ ;
            userScore = userScore + 1 ;
            youScore.innerText = userScore ;
        }
        else if(userSelection == 'scissors' && compSelection == "rock"){
            console.log("You lose") ;
            message.innerText = "You Lose";
            message.style.backgroundColor = "red" ;
            compScore = compScore + 1 ;
            computerScore.innerText = compScore ;
        }
    }
}

let reset = document.querySelector(".reset") ;
reset.addEventListener("click", ()=>{
    location.reload();
})
