const buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;

// soundMap
const soundMap = {
  red: new Audio("sounds/red.mp3"),
  blue: new Audio("sounds/blue.mp3"),
  green: new Audio("sounds/green.mp3"),
  yellow: new Audio("sounds/yellow.mp3"),
  wrong: new Audio("sounds/wrong.mp3"),
};

// Start on the first keypress instead of on page load
$(document).keydown(function () {
  if (!started) {
    started = true;
    nextSequence();
  }
});

function nextSequence() {
  userClickedPattern = []; // player starts again from the first colour each level
  level++;
  $("#level-title").text("Level " + level);

  const randomNumber = Math.floor(Math.random() * 4);
  const randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  // A visible flash plus sound, so the player notices the new colour
  $("#" + randomChosenColor)
    .fadeIn(100)
    .fadeOut(100)
    .fadeIn(100);
  soundMap[randomChosenColor].play();
}

$(".btn").click(function () {
  if (!started) return; // ignore clicks until a key starts the game

  const userChosenColor = $(this).attr("id");
  userClickedPattern.push(userChosenColor);

  soundMap[userChosenColor].play();
  buttonAnimation(userChosenColor);

  checkAnswer(userClickedPattern.length - 1);
});

function checkAnswer(currentIndex) {
  if (userClickedPattern[currentIndex] !== gamePattern[currentIndex]) {
    soundMap["wrong"].play();
    $("#level-title").text("Game Over, Press Any Key to Restart");

    $("body").css("background-color", "red");
    setTimeout(() => {
      $("body").css("background-color", "");
    }, 100);

    level = 0;
    gamePattern = [];
    started = false;
    return;
  }
  // Finished the whole pattern? Lock clicks, then add the next colour
  if (userClickedPattern.length === gamePattern.length) {
    acceptingInput = false;
    setTimeout(nextSequence, 500);
  }
}

// Button animation
function buttonAnimation(color) {
  const activeButton = document.querySelector(`.${color}`);

  if (!activeButton) return;

  activeButton.classList.add("pressed");

  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}
