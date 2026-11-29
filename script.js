let number = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;
const displayMessage = function (message) {
  document.querySelector(".message").textContent = message;
};

//check btn
document.querySelector(".check").addEventListener("click", function () {
  const guess = Number(document.querySelector(".guess").value);
  //when there is no input
  if (!guess) {
    displayMessage("no number!");
  }
  //when guess is correct
  else if (guess === number) {
    displayMessage("yayyy!");
    document.querySelector(".number").style.width = "10rem";
    document.querySelector(".number").textContent = number;
    document.querySelector("body").style.backgroundColor = "#60b347";
    if (score > highscore) {
      highscore = score;
      document.querySelector(".highscore").textContent = highscore;
    }
    //when guess is higher or lower
  } else if (guess !== number) {
    if (score > 1) {
      displayMessage(guess > number ? "too high..." : "too low...");
      score--;
      document.querySelector(".score-num").textContent = score;
    } else {
      displayMessage("You lost!");
      document.querySelector(".score-num").textContent = 0;
      document.querySelector("body").style.backgroundColor = "#af3c3c";
    }
  }
});

//again btn
document.querySelector(".again").addEventListener("click", function () {
  document.querySelector(".message").textContent = "Start to guess...";
  score = 20;
  document.querySelector(".score-num").textContent = score;
  number = Math.trunc(Math.random() * 20) + 1;
  document.querySelector(".number").textContent = "?";
  document.querySelector("body").style.backgroundColor = "#222";
  document.querySelector(".guess").value = "";
  document.querySelector(".number").style.width = "6rem";
});
