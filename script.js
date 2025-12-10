let score = JSON.parse(localStorage.getItem('score')) || {
    wins :0,
    losses : 0,
    ties :0
};
/*
if (!score){
    score = {
        wins :0,
        losses : 0,
        ties :0
    };
}
*/

scoreCard();

// Score Reset Function Start.
function scoreReset(){
    score.wins = 0;
    score.losses =0;
    score.ties = 0;
    localStorage.removeItem('score');
    scoreCard();
    document.querySelector('.js-playerPick').innerHTML =`Your Pick &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: NONE`;
    document.querySelector('.js-computerPick').innerHTML =`Computer Pick : NONE`;
    document.querySelector('.js-result').innerHTML = 'NONE'
    


}   
// Score Reset Function End.

// Score card Function Start.
function scoreCard() {
    document.querySelector('.js-scoreCard').innerHTML = `Wins:${score.wins}&nbsp;&nbsp;&nbsp;
 losses:${score.losses}&nbsp;&nbsp;&nbsp;
 ties:${score.ties}`;
}
// Score card Function End.



// Rock Paper Scissor Game function Start.
function playGame(playerPick){
    
// code for computer pick : 
let computerPick = '';
const randomNumber = Math.random();
if (randomNumber>=0 && randomNumber<1/3)
    computerPick = 'rock';
else if (randomNumber>=1/3 && randomNumber<2/3)
    computerPick = 'paper';
else 
    computerPick = 'scissor';

document.querySelector('.js-playerPick').innerHTML =`Your Pick &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: ${playerPick.toUpperCase()}`
document.querySelector('.js-computerPick').innerHTML =`Computer Pick : ${computerPick.toUpperCase()}`

// code for result : 
if (playerPick===computerPick){
    score.ties++;
    document.querySelector('.js-result').innerText = 'Tie'
    

}
else if (playerPick==='rock' && computerPick === 'scissor' ||playerPick==='paper' && computerPick === 'rock' ||playerPick==='scissor' && computerPick === 'paper'){
    score.wins++;
    document.querySelector('.js-result').innerText = 'You Win!'
    
}
else{
    score.losses++;
    document.querySelector('.js-result').innerText = 'You Lose!'

    
}
scoreCard();
localStorage.setItem('score',JSON.stringify(score));



}
// Rock Paper Scissor Game function End.

