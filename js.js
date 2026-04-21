let userScore = 0;
let compScore = 0;

function play(userChoice) {
  const choices = ['stone', 'paper', 'scissors'];
  const compChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  document.getElementById("userBox").classList.remove("win", "lose");
  document.getElementById("compBox").classList.remove("win", "lose");

  if (userChoice === compChoice) {
    result = "😐 Draw!";
  } 
  else if (
    (userChoice === 'stone' && compChoice === 'scissors') ||
    (userChoice === 'paper' && compChoice === 'stone') ||
    (userChoice === 'scissors' && compChoice === 'paper')
  ) {
    result = "🎉 You Win!";
    userScore++;
    document.getElementById("userBox").classList.add("win");
    document.getElementById("compBox").classList.add("lose");
  } 
  else {
    result = "💻 Computer Wins!";
    compScore++;
    document.getElementById("compBox").classList.add("win");
    document.getElementById("userBox").classList.add("lose");
  }

  document.getElementById("result").innerText =
    `You: ${userChoice} | Computer: ${compChoice} → ${result}`;

  document.getElementById("userScore").innerText = userScore;
  document.getElementById("compScore").innerText = compScore;
}

function resetGame() {
  userScore = 0;
  compScore = 0;

  document.getElementById("userScore").innerText = 0;
  document.getElementById("compScore").innerText = 0;
  document.getElementById("result").innerText = "Game Reset! Play again 😄";

  document.getElementById("userBox").classList.remove("win", "lose");
  document.getElementById("compBox").classList.remove("win", "lose");
}