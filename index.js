let maxNum = 5;
let minNum = 1;
let guess = document.getElementById("guess");
let noOfAttempt = document.getElementById("noOfAttempt");
let attempt = 5;
let secretNum = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
let submit = document.getElementById("submit");
let result = document.getElementById("result");
let myLabel = document.getElementById("label");
myLabel.textContent = `Guess a number between ${minNum} and ${maxNum}: `

submit.onclick = function(){
    attempt--;
    if(guess.value != secretNum && attempt >=0){
        result.textContent = `Wrong attempt! You have left ${attempt} attempts`
    }
    else if(guess.value == secretNum && attempt >=0){
        result.textContent = `🎉 You won!`
    }
    else{
        result.textContent = `You lost this round, please try again`
    }
}
