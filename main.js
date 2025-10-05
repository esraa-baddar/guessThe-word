// Setting Game Name
let gameName = "Guess The Word";
document.title = gameName
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = ` ${gameName} Game Created By Elzero Web School`
//setting game options
let numbersOfTries = 6;
let numbersOfLetters = 6;
let currentTry = 1;
let numbersOfHints = 2;
//manage words
let wordToGuess = "";
const words = ["Create", "update", "Delete", "Master", "Branch", "mainly", "Elzero", "School"];
wordToGuess = words[Math.floor(Math.random() * words.length)].toLocaleLowerCase();
let messageArea = document.querySelector(".message");
// manage hints
document.querySelector(".hint span").innerHTML = numbersOfHints;
const getHintButton = document.querySelector(".hint");
getHintButton.addEventListener("click", getHint);

function generateInput() {
    const inputsContainer = document.querySelector(".inputs");
    //create many try
    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<spn>try${i}</spn>`;
        if (i !== 1) tryDiv.classList.add("disabled-inputs");
        //create input
        for (let j = 1; j <= numbersOfLetters; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess${i}-letter-${j}`;
            input.setAttribute("maxLength", "1");
            tryDiv.appendChild(input)
        }
        inputsContainer.appendChild(tryDiv)


    }
    inputsContainer.children[0].children[1].focus();
    //disable all inputs except first one
    const inputsInDisabledDiv = document.querySelectorAll(".disabled-inputs input");
    inputsInDisabledDiv.forEach((input) => (input.disabled = true));

    const inputs = document.querySelectorAll("input");
    inputs.forEach((input, index) => {
        input.addEventListener("input", function () {
            // convert input touppercase

            this.value = this.value.toUpperCase();

            const nextInput = inputs[index + 1];
            if (nextInput) nextInput.focus();
        });
        input.addEventListener("keydown", function (Event) {
            const currentIndex = Array.from(inputs).indexOf(Event.target);
            if (Event.key === "ArrowRight") {
                const nextInput = currentIndex + 1;
                if (nextInput < input.length) inputs[nextInput].focus();
            }
            if (Event.key === "ArrowLeft") {
                const prevInput = currentIndex - 1;
                if (prevInput >= 0) inputs[prevInput].focus();
            }
        }
        )
    });



}
const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses);
console.log(wordToGuess);

function handleGuesses() {
    let successGuesses = true;
    console.log(wordToGuess);
    for (let i = 1; i <= numbersOfLetters; i++) {
        const inputField = document.querySelector(`#guess${currentTry}-letter-${i}`);
        const letter = inputField.value.toLocaleLowerCase();
        const actualLetter = wordToGuess[i - 1];

        //Game logic
        if (letter === actualLetter) {
            inputField.classList.add("yes-in-place");

        } else if (wordToGuess.includes(letter) && letter !== "") {
            inputField.classList.add("not-in-place");
            successGuesses = false

        } else {
            inputField.classList.add("no");
            successGuesses = false;
        }

    }
    // check if user win or lose
    if (successGuesses) {
        messageArea.innerHTML = `you win The Word Is <span>${wordToGuess}</span>`;
        if (numbersOfHints === 2){
            messageArea.innerHTML= `<p>congratz You Didnt Use Hints</p>`;
        }
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((tryDiv) => tryDiv.classList.add("disabled-inputs"));
        //guessButton.disabled = true;
        guessButton.disabled = true;
getHintButton.disabled = true;
    } else {
document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
const currentTryInputs = document.querySelectorAll(`.try-${currentTry}input`);
currentTryInputs.forEach((input) => (input.disabled = true));
currentTry++;
let el = document.querySelector(`.try-${currentTry}`);

if (el) {
  el.classList.remove("disabled-inputs");
  const nextTryInputs = el.querySelectorAll("input");
  nextTryInputs.forEach((input) => (input.disabled = false));
const firstInput = el.querySelector("input");
  if (firstInput) firstInput.focus();
}
else{
guessButton.disabled = true;
getHintButton.disabled = true;
 messageArea.innerHTML= `you Lose The Word Is <span>${wordToGuess}</span>`;

}

    }
}
function getHint(){if(numbersOfHints > 0){numbersOfHints --;
    document.querySelector(".hint span").innerHTML = numbersOfHints;
}
if(numbersOfHints === 0){getHintButton.disabled = true;

}
const enabledInputs = document.querySelectorAll("input:not([disabled])");
const emptyEnabledInputs = Array.from(enabledInputs).filter((input) => input.value === "");
if(emptyEnabledInputs.length > 0 ){
    const randomIndex = Math.floor(Math.random() * emptyEnabledInputs.length);
        const randomInput = emptyEnabledInputs[randomIndex];
    const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
    if(indexToFill !== -1){
        randomInput.value = wordToGuess[indexToFill].toUpperCase();
    }
}
}
function handleBackspace(Event){
    if (event.key === "Backspace"){
        const inputs =document.querySelectorAll("input:not([disabled])");
    }
}
window.onload = function () {
    generateInput();
};