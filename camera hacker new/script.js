const startButton = document.querySelector("#start-button");
const howToPlayButton = document.querySelector("#how-to-play-button");
const closeDialogButton = document.querySelector("#close-dialog-button");
const howToPlayDialog = document.querySelector("#how-to-play-dialog");
const gameMessage = document.querySelector("#game-message");
const homeScreen = document.querySelector("#home-screen");
const levelScreen = document.querySelector("#level-screen");
const backHomeButton = document.querySelector("#back-home-button");
const levelHomeWordmark = document.querySelector("#level-home-wordmark");
const levelMessage = document.querySelector("#level-message");
const levelOneButton = document.querySelector('[data-level="1"]');

startButton.addEventListener("click", () => {
  homeScreen.hidden = true;
  levelScreen.hidden = false;
  levelMessage.textContent = "";
});

function showHome() {
  levelScreen.hidden = true;
  homeScreen.hidden = false;
  levelOneButton.classList.remove("level-selected");
  levelMessage.textContent = "";
  gameMessage.textContent = "";
}

backHomeButton.addEventListener("click", showHome);
levelHomeWordmark.addEventListener("click", showHome);

levelOneButton.addEventListener("click", () => {
  levelOneButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 1 — TRAINING ROOM SELECTED";
});

howToPlayButton.addEventListener("click", () => {
  howToPlayDialog.showModal();
});

closeDialogButton.addEventListener("click", () => {
  howToPlayDialog.close();
});

howToPlayDialog.addEventListener("click", (event) => {
  if (event.target === howToPlayDialog) {
    howToPlayDialog.close();
  }
});
