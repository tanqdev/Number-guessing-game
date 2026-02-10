var ans = Math.floor(Math.random() * 10);
const guess = document.querySelector(".Guess");
const res = document.querySelector(".result");
const restart = document.querySelector(".restart");
console.log(ans);
function checkGuess(e) {
  if (e.key == "Enter") {
    if (guess.value === "") {
      res.style.color = "yellow";
      res.innerHTML = "You're supposed a input a number y'now!?";

      return;
    }
    const GuessedValue = Number(guess.value);
    if (GuessedValue === ans) {
      res.style.color = "green";
      res.innerHTML = "Right!";
    } else {
      res.style.color = "red";
      res.innerHTML = "Wrong";
    }
  }
}
function restrictExtras() {
  if (guess.value.length > 1) {
    guess.value = guess.value.slice(0, 1);
    res.style.color = "blue";
    res.innerHTML = "Only Single digit numbers allowed";
  }
}
function restartGame() {
  ans = Math.floor(Math.random() * 10);
  guess.value = "";
  res.innerHTML = "";
  guess.focus();
}
guess.addEventListener("keydown", checkGuess);
guess.addEventListener("input", restrictExtras);
restart.addEventListener("click", restartGame);
