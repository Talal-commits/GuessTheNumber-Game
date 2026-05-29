const form = document.querySelector('form');
let totalguesses = 10;
const actualNumber = Math.floor(Math.random() * 100) + 1;
const guessCount = document.getElementById('guess-count');
const prevguess = document.getElementById('previous-guesses');
let previousGuesses = [];

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const guess = parseInt(document.getElementById('input-field').value);
    const result = document.getElementById('result');

    if (guess < 0 || guess > 100 || isNaN(guess)) {
        result.innerHTML = "Please enter a valid number between 1 - 100";
        return;
    }

    if (totalguesses <= 0) {
        result.innerHTML = `GameOver! The actual number was: ${actualNumber}`;
        result.style.color = "red";
        return;
    }

    if (guess >= 0 && guess <= 100) {

        if (guess < actualNumber) {
            result.innerHTML = "Higher";
            result.style.color = "blue";
        } else if (guess > actualNumber) {
            result.innerHTML = "Lower";
            result.style.color = "blue";
        } else if (guess === actualNumber) {
            result.innerHTML = "Congratulations! You guesses it right."
            result.style.color = "green";
            return;
        }
        previousGuesses[previousGuesses.length] = guess;
        let string = previousGuesses.join(" | ");
        prevguess.innerHTML = string;

        totalguesses--;
    }

    guessCount.innerHTML = `Guesses Remaining: ${totalguesses}`;

    if (totalguesses === 0) {
        result.innerHTML = `GameOver! The actual number was: ${actualNumber}`;
        result.style.color = "red";
        return;
    }

})