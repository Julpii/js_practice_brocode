

//let randomNum = Math.random(); // generates a random number between 0 (inclusive) and 1 (exclusive)
//let = randomNum = Math.random() * 6;// generates a random number between 0 (inclusive) and 6 (exclusive)

//now to select the number between 1 and 6 we can use Math.floor() 
// to round down the number and add 1 to it

//let = randomNum = Math.floor(Math.random() * 6); 
// generates a random number between 0 (inclusive) and 6 (inclusive)

//if we want to generate a random number between 1 and 6 we can use 
//Math.floor() to round down the number and add 1 to it

//let randomNum = Math.floor(Math.random() * 6) + 1; 
// this generates a random number between 1 (inclusive) and 6 (inclusive)

//console.log(randomNum);


//Random Number Generator

const rngButton = document.getElementById("rngButton");
const rngLabel = document.getElementById("rngLabel");
const min = 1;
const max = 6;

let randomNum;

rngButton.onclick = function() {
    randomNum = Math.floor(Math.random() * max) + min;
    rngLabel.textContent = randomNum;
}

