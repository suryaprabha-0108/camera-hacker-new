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
const trainingScreen = document.querySelector("#training-screen");
const backMenuButton = document.querySelector("#back-menu-button");
const trainingRoom = document.querySelector(".training-room");
const player = document.querySelector(".player");
const detectionStatus = document.querySelector("#detection-status");
const detectionText = document.querySelector("#detection-text");
const visionCones = Array.from(document.querySelectorAll(".vision-cone"));
const cameras = Array.from(document.querySelectorAll(".camera"));
const hackInterface = document.querySelector("#hack-interface");
const hackText = document.querySelector("#hack-text");
const hackProgressFill = document.querySelector("#hack-progress-fill");

const movementKeys = new Set();
const movementKeyCodes = new Set([
  "KeyW", "KeyA", "KeyS", "KeyD",
  "ArrowUp", "ArrowLeft", "ArrowDown", "ArrowRight"
]);
let playerX = 0;
let playerY = 0;
let movementFrame = null;
let previousFrameTime = null;
let nearbyCamera = null;
let hackingCamera = null;
let hackProgress = 0;
let hackFrame = null;

function getNearestCamera() {
  if (!player) return null;

  const playerRect = player.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;
  let nearest = null;
  let nearestDistance = 190;

  cameras.forEach((camera) => {
    if (camera.classList.contains("hacked")) return;

    const cameraRect = camera.getBoundingClientRect();
    const cameraCenterX = cameraRect.left + cameraRect.width / 2;
    const cameraCenterY = cameraRect.top + cameraRect.height;
    const distance = Math.hypot(
      playerCenterX - cameraCenterX,
      playerCenterY - cameraCenterY
    );

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = camera;
    }
  });

  return nearest;
}

function updateHackInterface() {
  if (!hackInterface || trainingScreen.hidden) return;

  if (hackingCamera) {
    nearbyCamera = hackingCamera;
  } else {
    nearbyCamera = getNearestCamera();
  }

  if (nearbyCamera) {
    hackInterface.hidden = false;
    if (!hackingCamera) {
      hackInterface.classList.remove("hacking", "hacked");
      hackText.textContent = "PRESS E TO HACK";
      hackProgressFill.style.width = "0%";
    }
  } else if (!hackingCamera) {
    hackInterface.hidden = true;
  }

  if (hackInterface.hidden === false) {
    const playerRect = player.getBoundingClientRect();
    hackInterface.style.left = `${playerRect.left - trainingRoom.getBoundingClientRect().left + playerRect.width / 2}px`;
    hackInterface.style.top = `${playerRect.top - trainingRoom.getBoundingClientRect().top - 50}px`;
  }
}

function startCameraHack() {
  if (hackingCamera || !nearbyCamera) return;

  hackingCamera = nearbyCamera;
  hackProgress = 0;
  hackInterface.hidden = false;
  hackInterface.classList.remove("hacked");
  hackInterface.classList.add("hacking");
  hackText.textContent = "HACKING 0%";
  hackProgressFill.style.width = "0%";
  hackFrame = window.requestAnimationFrame(updateCameraHack);
}

function updateCameraHack(timestamp) {
  if (!hackingCamera || trainingScreen.hidden) {
    cancelCameraHack();
    return;
  }

  const stillNearby = getNearestCamera() === hackingCamera;
  if (!stillNearby) {
    cancelCameraHack();
    return;
  }

  const startTime = updateCameraHack.startTime;
  if (startTime === undefined) {
    updateCameraHack.startTime = timestamp;
  }

  hackProgress = Math.min(
    100,
    ((timestamp - updateCameraHack.startTime) / 2200) * 100
  );
  hackProgressFill.style.width = `${hackProgress}%`;
  hackText.textContent = `HACKING ${Math.round(hackProgress)}%`;

  if (hackProgress >= 100) {
    completeCameraHack();
  } else {
    hackFrame = window.requestAnimationFrame(updateCameraHack);
  }
}

function cancelCameraHack() {
  if (hackFrame !== null) {
    window.cancelAnimationFrame(hackFrame);
  }
  hackingCamera = null;
  hackProgress = 0;
  updateCameraHack.startTime = undefined;
  hackFrame = null;
  updateHackInterface();
}

function completeCameraHack() {
  if (!hackingCamera) return;

  hackingCamera.classList.add("hacked");
  const hackedCamera = hackingCamera;
  hackingCamera = null;
  hackProgress = 100;
  updateCameraHack.startTime = undefined;
  hackFrame = null;

  hackInterface.hidden = false;
  hackInterface.classList.remove("hacking");
  hackInterface.classList.add("hacked");
  hackText.textContent = "CAMERA HACKED";
  hackProgressFill.style.width = "100%";
  nearbyCamera = null;
  hackedCamera.querySelector(".camera-lens").setAttribute("aria-label", "Camera hacked");

  updateCameraDetection();
  window.setTimeout(() => {
    if (hackedCamera && hackInterface.classList.contains("hacked")) {
      updateHackInterface();
      if (!nearbyCamera) hackInterface.hidden = true;
    }
  }, 1800);
}

function clampPlayerPosition() {
  if (!trainingRoom || !player) return;

  const margin = 8;
  const maxX = Math.max(margin, trainingRoom.clientWidth - player.offsetWidth - margin);
  const maxY = Math.max(margin, trainingRoom.clientHeight - player.offsetHeight - margin);
  playerX = Math.min(Math.max(playerX, margin), maxX);
  playerY = Math.min(Math.max(playerY, margin), maxY);
  player.style.left = `${playerX}px`;
  player.style.top = `${playerY}px`;
  updateCameraDetection();
}

function updateCameraDetection() {
  if (!player || !detectionStatus || !detectionText || trainingScreen.hidden) return;

  const playerRect = player.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;

  const detected = visionCones.some((cone) => {
    if (cone.parentElement.classList.contains("hacked")) return false;
    const coneRect = cone.getBoundingClientRect();
    return playerCenterX >= coneRect.left
      && playerCenterX <= coneRect.right
      && playerCenterY >= coneRect.top
      && playerCenterY <= coneRect.bottom;
  });

  detectionStatus.classList.toggle("detected", detected);
  detectionStatus.classList.toggle("safe", !detected);
  detectionText.textContent = detected ? "DETECTED!" : "SAFE";
}

function resetPlayerAtEntrance() {
  if (!trainingRoom || !player) return;

  playerX = (trainingRoom.clientWidth - player.offsetWidth) / 2;
  playerY = trainingRoom.clientHeight - player.offsetHeight - Math.max(24, trainingRoom.clientHeight * 0.09);
  clampPlayerPosition();
  updateHackInterface();
}

function enterTrainingRoom() {
  levelScreen.hidden = true;
  trainingScreen.hidden = false;
  movementKeys.clear();
  resetPlayerAtEntrance();
  window.requestAnimationFrame(updateCameraDetection);
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function updatePlayerMovement(timestamp) {
  if (trainingScreen.hidden) {
    movementFrame = null;
    previousFrameTime = null;
    return;
  }

  const elapsed = previousFrameTime === null
    ? 0
    : Math.min((timestamp - previousFrameTime) / 1000, 0.032);
  previousFrameTime = timestamp;

  let horizontal = 0;
  let vertical = 0;

  if (movementKeys.has("ArrowLeft") || movementKeys.has("KeyA")) horizontal -= 1;
  if (movementKeys.has("ArrowRight") || movementKeys.has("KeyD")) horizontal += 1;
  if (movementKeys.has("ArrowUp") || movementKeys.has("KeyW")) vertical -= 1;
  if (movementKeys.has("ArrowDown") || movementKeys.has("KeyS")) vertical += 1;

  if (horizontal !== 0 || vertical !== 0) {
    const diagonalLength = Math.hypot(horizontal, vertical);
    const speed = 180;
    playerX += (horizontal / diagonalLength) * speed * elapsed;
    playerY += (vertical / diagonalLength) * speed * elapsed;
    player.classList.add("is-moving");
    clampPlayerPosition();
  } else {
    player.classList.remove("is-moving");
  }

  updateCameraDetection();
  updateHackInterface();
  movementFrame = window.requestAnimationFrame(updatePlayerMovement);
}

startButton.addEventListener("click", () => {
  homeScreen.hidden = true;
  levelScreen.hidden = false;
  levelMessage.textContent = "";
});

function showHome() {
  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  movementKeys.clear();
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
  enterTrainingRoom();
});

backMenuButton.addEventListener("click", () => {
  trainingScreen.hidden = true;
  movementKeys.clear();
  levelScreen.hidden = false;
});

window.addEventListener("keydown", (event) => {
  if (!trainingScreen.hidden && movementKeyCodes.has(event.code)) {
    event.preventDefault();
    movementKeys.add(event.code);
  }

  if (!trainingScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startCameraHack();
  }
});

window.addEventListener("keyup", (event) => {
  movementKeys.delete(event.code);
});

window.addEventListener("blur", () => {
  movementKeys.clear();
  if (player) player.classList.remove("is-moving");
});

window.addEventListener("resize", clampPlayerPosition);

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
