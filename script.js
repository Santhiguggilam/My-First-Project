let secretNumber;
let attempts = 0;
let maxNumber = 10;
let gameOver = false;

function startGame() {
    const difficulty = document.getElementById("difficulty").value;

    if (difficulty === "easy") {
        maxNumber = 10;
    } else if (difficulty === "medium") {
        maxNumber = 50;
    } else {
        maxNumber = 100;
    }

    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    attempts = 0;
    gameOver = false;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("score").textContent = 0;
    document.getElementById("guess").value = "";

    document.getElementById("range").textContent =
        "Guess a number between 1 and " + maxNumber;

    document.getElementById("message").textContent =
        "Start guessing!";

    document.getElementById("submitBtn").disabled = false;
}

function checkGuess() {
    if (gameOver) return;

    let guess = Number(document.getElementById("guess").value);

    if (
        document.getElementById("guess").value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > maxNumber
    ) {
        document.getElementById("message").textContent =
            "Enter a valid number between 1 and " + maxNumber;
        return;
    }

    attempts++;

    document.getElementById("attempts").textContent = attempts;

    if (guess === secretNumber) {
        let score = Math.max(0, 100 - (attempts - 1) * 10);

        document.getElementById("message").textContent =
            "Congratulations! You guessed correctly!";

        document.getElementById("score").textContent = score;

        gameOver = true;
        document.getElementById("submitBtn").disabled = true;
    } else if (guess > secretNumber) {
        document.getElementById("message").textContent =
            "Too High! Try a smaller number.";
    } else {
        document.getElementById("message").textContent =
            "Too Low! Try a bigger number.";
    }

    document.getElementById("guess").value = "";
}

function restartGame() {
    startGame();
}

document.getElementById("difficulty").addEventListener(
    "change", startGame
);

startGame();
