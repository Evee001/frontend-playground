// Sound map
const sounds = {
  w: "./sounds/tom-1.mp3",
  a: "./sounds/tom-2.mp3",
  s: "./sounds/tom-3.mp3",
  d: "./sounds/tom-4.mp3",
  j: "./sounds/snare.mp3",
  k: "./sounds/crash.mp3",
  l: "./sounds/kick-bass.mp3",
};

// Play sound
function makeSound(key) {
  if (sounds[key]) {
    const audio = new Audio(sounds[key]);
    audio.play();
  } else {
    console.log(`Unknown key: ${key}`);
  }
}

// Button click listeners
document.querySelectorAll(".drum").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.innerHTML;

    makeSound(key);
    buttonAnimation(key);
  });
});

// Keyboard listener
document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  makeSound(key);
  buttonAnimation(key);
});

// Button animation
function buttonAnimation(currentKey) {
  const activeButton = document.querySelector(`.${currentKey}`);

  if (!activeButton) return;

  activeButton.classList.add("pressed");

  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}
