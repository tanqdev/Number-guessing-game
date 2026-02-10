const ans = Math.floor(Math.random() * 10);
const guess = document.querySelector(".Guess");
const res = document.querySelector(".result");

function checkGuess(e) {
  if (e.key == "Enter") {
    const GuessedValue = Number(guess.value);
    if (guess.value === 0) {
      alert("Empty Input");
      return;
    }
    if (GuessedValue === ans) {
      res.innerHTML = "Right";
      restartGame();
    } else {
      res.innerHTML = "Wrong, The anwer is " + ans;
      restartGame();
    }
  }
}

guess.addEventListener("keydown", checkGuess);
