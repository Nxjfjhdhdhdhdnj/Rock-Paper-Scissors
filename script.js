const ROUNDLIMIT = 5;
let ROUNDNUMBER = 0; //DO NOT CHANGE

//dynamic elements
const startGame = document.getElementById("startGame");
const scores = document.getElementsByClassName("scores");
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");
const playerPickImg = document.getElementById("playerPick");
const opponentPickImg = document.getElementById("opponentPick");
const displayItems = document.getElementsByClassName("selectionItems");

//sound
const insertCoin = new Audio('sounds/insertCoin.mp3');
const mouseClick = new Audio('sounds/mouseClick.mp3');

let user;
let opponent;
let playChoice = true;
let playerSelection;
let roundWinner;

//Responsible for the storing and managing of player and opponent data
class character {
    constructor(name, selection='rock', score=0) {
        this.name = name;
        this.selection = selection;
        this.score = score;
    }
}

//Responsible for randomly picking an option out of 3 items (Rock, Paper or Scissors)
function opponentPick(){
    let pick = Math.floor(Math.random() * 3);
    if(pick == 0) {
        opponent.selection = 'rock';
    }
    else if (pick == 1) {
        opponent.selection = 'paper';
    }
    else if (pick == 2) {
        opponent.selection = 'scissors';
    }
    else{
        console.log('OPPONENT PICK LOGIC IS BROKEN. PLEASE CORRECT');
    }
    opponentPickImg.src = `images/${opponent.selection}.png`;
}

//Adds score to whoever won that round
function gameRoundChecker(){
    if(user.selection == 'rock' && opponent.selection == 'scissors'){
        user.score++;
        return user.name;
    }
    else if(user.selection == 'paper' && opponent.selection == 'rock'){
        user.score++;
        return user.name;
    }
    else if(user.selection == 'scissors' && opponent.selection == 'paper'){
        user.score++;
        return user.name;
    }
    else if(user.selection === opponent.selection){
        return 'Tie';
    }
    else{
        opponent.score++;
        return opponent.name;
    }
}

//Checks if anybody won the game
function gameWinChecker(){
    if(ROUNDNUMBER>=ROUNDLIMIT){
        if(user.score>opponent.score){
            console.log(user.name);
            return user.name;
        }
        else if(opponent.score>user.score){
            console.log(opponent.name);
            return opponent.name;
        }
        else if(opponent.score==user.score){
            console.log('tie');
            return 'tie';
        }
    }
    else if(ROUNDNUMBER<ROUNDLIMIT){
        console.log(`The number of rounds so far is less then ${ROUNDLIMIT}, currently on round ${ROUNDNUMBER}`);
        return;
    }
}

function updateScores(roundWinner = ''){
    scores[0].innerHTML =`${user.name} Score: ${user.score}`;
    scores[1].innerHTML = `${opponent.name} Score: ${opponent.score}`;
    displayItems[3].innerHTML = `Round: ${ROUNDNUMBER} Round Winner: ${roundWinner}`;
    displayItems[4].innerHTML =`Total Ties: ${ROUNDNUMBER-(opponent.score+user.score)}`;
}
//Visibility controller responsible for hiding game assets
function visibilityController(){
    startGame.style.display = 'none';
    for(var i = 0; i < scores.length; i++){
        scores[i].style.display = "block";
    }
    for(var o = 0; o < displayItems.length; o++){
        displayItems[o].style.display = "block";
    }
    rock.style.display = "inline-block";
    paper.style.display = "inline-block";
    scissors.style.display = "inline-block";
}

//Main game loop
function playRound(playerSelection=0){

    if(!user){
        let userName = prompt('Please enter your name', 'Guest');
        user = new character();
        user.name = userName;
        console.log(user.name);

        opponent = new character();
        opponent.name = 'Mr. Robot';
        updateScores();
        return;
    }
    if(ROUNDNUMBER < ROUNDLIMIT){
        ROUNDNUMBER++;

        user.selection = playerSelection;
        playerPickImg.src = `images/${playerSelection}.png`;
        opponentPick();
        roundWinner = gameRoundChecker();
        updateScores(roundWinner);

        console.log(`Round ${ROUNDNUMBER}: ${user.selection} vs ${opponent.selection}`);
    }
    if (ROUNDNUMBER === ROUNDLIMIT){
        updateScores(roundWinner);
        let winner = gameWinChecker();        
        setTimeout(() => {
            alert(`Game Over! Winner: ${winner} (Reload Website To Restart)`);
        }, 2000);
    }
}

//Events
startGame.addEventListener('click', function(){
    insertCoin.play();
    visibilityController();
    playRound();
})
rock.addEventListener('click', function(){
    mouseClick.play();
    playRound('rock');
});
paper.addEventListener('click', function(){
    mouseClick.play();
    playRound('paper');
});
scissors.addEventListener('click', function(){
    mouseClick.play();
    playRound('scissors');
});