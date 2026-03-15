let sum = 0;
let cards = [];
let isAlive = false;
let hasBlackJack = false;
let message = "";
let sumEl = document.getElementById("sum-el")
let cardEl = document.getElementById("card-el")
let messageEl = document.getElementById("message-el")
let cashEl = document.getElementById("cash")
//let cashEl = document.querySelector("#cash") //more dynamic powerfull

let myCash = {
    name: "Fatima",
    cash: 0
}

function changeCash(){
    myCash.cash = 100
    cashEl.innerHTML = myCash.name + ": $" + myCash.cash
}
changeCash();


function randomNumber(){
    let randomNum = Math.floor(Math.random() * 13) + 1
    if (randomNum === 1){
        return 11
    }else if (randomNum > 10){
        return 10
    }else {
        return randomNum
    }
}

function startGame(){
    isAlive = true; //the player is alive
    let firstCard = randomNumber();
    let secondCard = randomNumber();
    sum = firstCard + secondCard;
    cards = [firstCard, secondCard];

    renderGame();
}

function renderGame(){
   cardEl.innerHTML = "Cards: "
   for (let i = 0; i < cards.length; i++) { //use for loop so the new card wil show on screen
    cardEl.innerHTML += cards[i] + " "
   }
   sumEl.innerHTML = "Sum: " + sum

   if (sum < 21){
    message = "Do you want to draw a new card?";
   }
   else if (sum === 21){
    message = "Whoo you've got a blackjack!";
    hasBlackJack = true;
   }
   else {
    message = "You're out of the game!";
    isAlive = false;
   }

   messageEl.innerHTML = message
}


function newCard(){
    if (isAlive === true && hasBlackJack === false){
        let new_card = randomNumber();
        sum += new_card;
        cards.push(new_card);
    
    renderGame();
    }
}



//let age = window.prompt("enter your age");
let age = 22;
//ternary operator]]

//age < 21 ?  console.log("you can not enter the club") : console.log("you are welcome");
if (age < 21){
    console.log("you can not enter the club");
}else {
    console.log("you are welcome");
}


let fruits = ["apple", "banana", "mango"];
fruits[0] = "orange"
console.log(fruits);
for (let i = 0; i < fruits.length; i++){
    console.log(fruits[i])
}



//Math.random > generates random numbers between 0 and 1 (not including 1>ranges 0.000-0.999)
//Math.floor > removes the decimals, +1 will count from 1
function rollDice(){
    return Math.floor(Math.random() * 6) + 1
}
let dice = rollDice()
console.log(dice)

let hasSolvedChanllenge = false
let hasHintLeft = false

if (hasSolvedChanllenge === false && hasHintLeft === false){
    showSolution()
}

function showSolution(){
    console.log("Showing the solution.....")
}


//object

let mySelf = {
    name: "Fatima",
    age: 25,
    country: "UAE"
}

function logData(){
    console.log(mySelf.name + " is " + mySelf.age + " years old and lives in " + mySelf.country)
}
logData()

let hands = ["rock", "paper", "scissor"]

function randomGame(){
    let randomIndex = Math.floor(Math.random() * 3)
    return hands[randomIndex]
    
}
console.log(randomGame())




















