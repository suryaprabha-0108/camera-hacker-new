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
const sequencePanel = document.querySelector("#sequence-panel");
const sequenceProgressText = document.querySelector("#sequence-progress-text");
const sequenceMessage = document.querySelector("#sequence-message");
const sequenceSteps = Array.from(document.querySelectorAll(".sequence-steps span"));
const levelTwoButton = document.querySelector('[data-level="2"]');
const levelTwoScreen = document.querySelector("#level-two-screen");
const levelTwoBackButton = document.querySelector("#level-two-back-button");
const blockerRoom = document.querySelector(".blocker-room");
const levelTwoPlayer = document.querySelector("#level-two-player");
const levelTwoStatus = document.querySelector(".level-two-status");
const levelTwoStatusText = document.querySelector("#level-two-status-text");
const movingBlockers = Array.from(document.querySelectorAll(".blocker-obstacle"));
const levelTwoCameras = Array.from(document.querySelectorAll(".level-camera"));
const levelTwoCameraCones = Array.from(document.querySelectorAll(".level-camera-cone"));
const levelTwoHackInterface = document.querySelector("#level-two-hack-interface");
const levelTwoHackText = document.querySelector("#level-two-hack-text");
const levelTwoHackProgressFill = document.querySelector("#level-two-hack-progress-fill");
const levelTwoCameraCount = document.querySelector("#level-two-camera-count");
const levelTwoCameraStatuses = Array.from(document.querySelectorAll("[data-camera-status]"));
const levelThreeButton = document.querySelector('[data-level="3"]');
const levelThreeScreen = document.querySelector("#level-three-screen");
const levelThreeBackButton = document.querySelector("#level-three-back-button");
const levelThreeRoom = document.querySelector(".multiple-camera-room");
const levelThreePlayer = document.querySelector("#level-three-player");
const levelThreeWalls = Array.from(document.querySelectorAll(".level-three-wall"));
const levelThreeCrates = Array.from(document.querySelectorAll(".level-three-crate"));
const levelThreeCameras = Array.from(document.querySelectorAll(".multi-camera"));
const levelThreeCameraCones = Array.from(document.querySelectorAll(".multi-camera-cone"));
const levelThreeHackInterface = document.querySelector("#level-three-hack-interface");
const levelThreeHackText = document.querySelector("#level-three-hack-text");
const levelThreeHackProgressFill = document.querySelector("#level-three-hack-progress-fill");
const levelThreeCameraCount = document.querySelector("#level-three-camera-count");
const levelThreeStatus = document.querySelector(".level-three-status");
const levelFourButton = document.querySelector('[data-level="4"]');
const levelFiveButton = document.querySelector('[data-level="5"]');
const levelFourScreen = document.querySelector("#level-four-screen");
const levelFourBackButton = document.querySelector("#level-four-back-button");
const levelFourRoom = document.querySelector(".laser-security-room");
const levelFourPlayer = document.querySelector("#level-four-player");
const levelFourWalls = Array.from(document.querySelectorAll(".level-four-wall"));
const levelFourCrates = Array.from(document.querySelectorAll(".level-four-crate"));
const levelFourEmitters = Array.from(document.querySelectorAll(".laser-emitter"));
const levelFourLasers = Array.from(document.querySelectorAll(".laser-beam"));
const levelFourStatus = document.querySelector("#level-four-status");
const levelFourStatusText = document.querySelector("#level-four-status-text");
const levelFourCameras = Array.from(document.querySelectorAll(".level-four-camera"));
const levelFourCameraCones = Array.from(document.querySelectorAll(".level-four-camera-cone"));
const levelFourHackInterface = document.querySelector("#level-four-hack-interface");
const levelFourHackText = document.querySelector("#level-four-hack-text");
const levelFourHackProgressFill = document.querySelector("#level-four-hack-progress-fill");
const levelFourCameraCount = document.querySelector("#level-four-camera-count");
const levelFourCameraStatuses = Array.from(document.querySelectorAll("[data-level-four-camera-status]"));
const levelFiveScreen = document.querySelector("#level-five-screen");
const levelFiveBackButton = document.querySelector("#level-five-back-button");
const levelFiveRoom = document.querySelector(".final-mission-room");
const levelFivePlayer = document.querySelector("#level-five-player");
const levelFiveWalls = Array.from(document.querySelectorAll(".level-five-wall"));
const levelFiveObstacles = Array.from(document.querySelectorAll(".level-five-obstacle"));
const levelFiveStatusText = document.querySelector("#level-five-status-text");
const levelFiveCameras = Array.from(document.querySelectorAll(".level-five-camera"));
const levelFiveCameraCones = Array.from(document.querySelectorAll(".level-five-camera-cone"));
const levelFiveHackInterface = document.querySelector("#level-five-hack-interface");
const levelFiveHackText = document.querySelector("#level-five-hack-text");
const levelFiveHackProgressFill = document.querySelector("#level-five-hack-progress-fill");
const levelFiveCameraLeds = Array.from(document.querySelectorAll(".final-camera-leds i"));
const levelFiveEmitters = Array.from(document.querySelectorAll(".level-five-laser-emitter"));
const levelFiveLasers = Array.from(document.querySelectorAll(".level-five-laser-beam"));
const levelFiveLaserWarning = document.querySelector("#level-five-laser-warning");
const levelCompleteDialog = document.querySelector("#level-complete-dialog");
const replayLevelButton = document.querySelector("#replay-level-button");
const nextLevelButton = document.querySelector("#next-level-button");
const completionTime = document.querySelector("#completion-time");
const completionScore = document.querySelector("#completion-score");
const victoryTitle = document.querySelector("#victory-title");
const victoryMessage = document.querySelector(".victory-message");
const gameOverDialog = document.querySelector("#game-over-dialog");
const retryLevelButton = document.querySelector("#retry-level-button");
const gameOverMessage = document.querySelector("#game-over-message");
const gameOverReason = document.querySelector("#game-over-reason");
const gameOverScore = document.querySelector("#game-over-score");
const gameOverMainMenuButton = document.querySelector("#game-over-main-menu-button");
const finalVictoryDialog = document.querySelector("#final-victory-dialog");
const finalTotalScore = document.querySelector("#final-total-score");
const finalTotalTime = document.querySelector("#final-total-time");
const replayAllButton = document.querySelector("#replay-all-button");
const finalMainMenuButton = document.querySelector("#final-main-menu-button");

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
let wrongCameraAttempt = false;
const cameraSequence = [2, 1, 3];
let sequenceIndex = 0;
let levelStartTime = 0;
let wrongAttempts = 0;
let levelCompleted = false;
let levelTwoPlayerX = 0;
let levelTwoPlayerY = 0;
let levelTwoCollisionLocked = false;
let levelTwoCollisionTimer = null;
let levelTwoNearbyCamera = null;
let levelTwoHackingCamera = null;
let levelTwoHackProgress = 0;
let levelTwoHackFrame = null;
let levelTwoHackStartTime = undefined;
let levelTwoStartTime = 0;
let levelTwoCompleted = false;
let levelTwoCollisionAttempts = 0;
let activeCompletedLevel = 1;
let levelThreePlayerX = 0;
let levelThreePlayerY = 0;
let levelThreeNearbyCamera = null;
let levelThreeHackingCamera = null;
let levelThreeHackProgress = 0;
let levelThreeHackFrame = null;
let levelThreeHackStartTime = undefined;
let levelThreeStartTime = 0;
let levelThreeCompleted = false;
let levelFourPlayerX = 0;
let levelFourPlayerY = 0;
let levelFourCollisionLocked = false;
let levelFourWarningTimer = null;
const levelFourWarning = document.querySelector("#laser-warning");
let levelFourNearbyCamera = null;
let levelFourHackingCamera = null;
let levelFourHackProgress = 0;
let levelFourHackFrame = null;
let levelFourHackStartTime = undefined;
let levelFourStartTime = 0;
let levelFourCompleted = false;
let levelFourLaserHits = 0;
let levelFivePlayerX = 0;
let levelFivePlayerY = 0;
let levelFiveNearbyCamera = null;
let levelFiveHackingCamera = null;
let levelFiveHackProgress = 0;
let levelFiveHackFrame = null;
let levelFiveHackStartTime = undefined;
let levelFiveStartTime = 0;
let levelFiveCompleted = false;
let levelFiveSequenceIndex = 0;
let levelFiveWrongAttempts = 0;
let levelFiveLaserHits = 0;
let levelFiveCollisionLocked = false;
let levelFiveLaserTimer = null;
let cameraEscapeLevel = null;
let cameraEscapeDeadline = 0;
let cameraEscapeInterval = null;
const cameraEscapeSuppressUntil = {};
let playerLives = 3;
let activeLifeLevel = 1;
let gamePaused = false;
let pauseStartedAt = 0;
let pausedCameraEscapeRemaining = 0;
const levelFiveCameraSequence = [4, 1, 6, 2, 5, 3];
const levelTimeLimits = {
  1: 120,
  2: 150,
  3: 180,
  4: 210,
  5: 240
};
let activeTimerLevel = null;
let timerRemainingSeconds = 0;
let timerDeadline = 0;
let timerInterval = null;
let timerWarning30Shown = false;
let timerWarning10Shown = false;
let currentLevelScore = 0;
const levelMovementSpeeds = {
  1: 170,
  2: 172,
  3: 168,
  4: 162,
  5: 156
};
const levelCameraEscapeTimes = {
  level1: 5000,
  level2: 4200,
  level3: 3600,
  level4: 3000,
  level5: 2200
};

let audioContext = null;
let musicGain = null;
let sfxGain = null;
let ambientNodes = [];
let musicSequenceTimer = null;
let musicEnabled = true;
let soundEnabled = true;
let musicVolume = 70;
let soundVolume = 70;
const detectedSoundLevels = new Set();

try {
  musicEnabled = localStorage.getItem("cameraHackerMusicEnabled") !== "false";
  soundEnabled = localStorage.getItem("cameraHackerSoundEnabled") !== "false";
  musicVolume = Math.min(100, Math.max(0, Number(localStorage.getItem("cameraHackerMusicVolume")) || 70));
  soundVolume = Math.min(100, Math.max(0, Number(localStorage.getItem("cameraHackerSoundVolume")) || 70));
} catch (error) {
  // Audio preferences remain valid for the current session.
}

function setAudioVolumes() {
  if (musicGain) musicGain.gain.setValueAtTime(musicEnabled ? musicVolume / 100 * 0.22 : 0, audioContext.currentTime);
  if (sfxGain) sfxGain.gain.setValueAtTime(soundEnabled ? soundVolume / 100 * 0.5 : 0, audioContext.currentTime);
}

function getAudioContext() {
  if (!audioContext) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioContext = new AudioContextClass();
    musicGain = audioContext.createGain();
    sfxGain = audioContext.createGain();
    musicGain.gain.value = 0.22;
    sfxGain.gain.value = 0.5;
    musicGain.connect(audioContext.destination);
    sfxGain.connect(audioContext.destination);
    setAudioVolumes();
  }
  if (audioContext.state === "suspended") audioContext.resume().catch(() => {});
  return audioContext;
}

function playTone(frequency, duration, options = {}) {
  const context = getAudioContext();
  if (!context || !soundEnabled) return;
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = options.type || "square";
  oscillator.frequency.setValueAtTime(frequency, now);
  if (options.endFrequency) {
    oscillator.frequency.exponentialRampToValueAtTime(options.endFrequency, now + duration);
  }
  gain.gain.setValueAtTime(options.volume || 0.08, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  oscillator.connect(gain);
  gain.connect(sfxGain);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function playNoise(duration = 0.18, volume = 0.08) {
  const context = getAudioContext();
  if (!context || !soundEnabled) return;
  const buffer = context.createBuffer(1, context.sampleRate * duration, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = (Math.random() * 2 - 1) * (1 - index / data.length);
  }
  const source = context.createBufferSource();
  const gain = context.createGain();
  gain.gain.setValueAtTime(volume, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
  source.buffer = buffer;
  source.connect(gain);
  gain.connect(sfxGain);
  source.start();
}

function playButtonClick() {
  playTone(880, 0.055, { type: "triangle", volume: 0.035, endFrequency: 660 });
}

function playCameraDetection() {
  playTone(420, 0.12, { type: "sawtooth", volume: 0.07, endFrequency: 240 });
  window.setTimeout(() => playTone(520, 0.12, { type: "square", volume: 0.055, endFrequency: 300 }), 130);
}

function playSuccessfulHack() {
  [660, 880, 1320].forEach((frequency, index) => {
    window.setTimeout(() => playTone(frequency, 0.22, { type: "triangle", volume: 0.08 }), index * 90);
  });
}

function playFailedHack() {
  playTone(180, 0.24, { type: "sawtooth", volume: 0.09, endFrequency: 90 });
}

function playLaserCollision() {
  playNoise(0.28, 0.12);
  playTone(260, 0.28, { type: "sawtooth", volume: 0.11, endFrequency: 55 });
}

function playLifeLost() {
  playTone(220, 0.32, { type: "triangle", volume: 0.09, endFrequency: 110 });
  window.setTimeout(() => playTone(165, 0.28, { type: "triangle", volume: 0.07, endFrequency: 82 }), 180);
}

function playLevelComplete() {
  [392, 523.25, 659.25, 783.99].forEach((frequency, index) => {
    window.setTimeout(() => playTone(frequency, 0.38, { type: "triangle", volume: 0.09 }), index * 110);
  });
}

function playGameOver() {
  [180, 135, 90].forEach((frequency, index) => {
    window.setTimeout(() => playTone(frequency, 0.45, { type: "sawtooth", volume: 0.08, endFrequency: frequency * 0.55 }), index * 180);
  });
}

function startAmbientMusic() {
  const context = getAudioContext();
  if (!context || !musicEnabled || musicSequenceTimer) return;
  const drone = context.createOscillator();
  const droneGain = context.createGain();
  const filter = context.createBiquadFilter();
  const lfo = context.createOscillator();
  const lfoGain = context.createGain();
  drone.type = "sawtooth";
  drone.frequency.value = 55;
  droneGain.gain.value = 0.018;
  filter.type = "lowpass";
  filter.frequency.value = 360;
  lfo.type = "sine";
  lfo.frequency.value = 0.12;
  lfoGain.gain.value = 170;
  lfo.connect(lfoGain);
  lfoGain.connect(filter.frequency);
  drone.connect(filter);
  filter.connect(droneGain);
  droneGain.connect(musicGain);
  drone.start();
  lfo.start();
  ambientNodes = [drone, lfo];

  const notes = [110, 130.81, 146.83, 164.81, 130.81, 196, 164.81, 146.83];
  let noteIndex = 0;
  musicSequenceTimer = window.setInterval(() => {
    if (!musicEnabled || !audioContext) return;
    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "triangle";
    oscillator.frequency.value = notes[noteIndex % notes.length];
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    oscillator.connect(gain);
    gain.connect(musicGain);
    oscillator.start(now);
    oscillator.stop(now + 0.44);
    noteIndex += 1;
  }, 520);
}

function stopAmbientMusic() {
  if (musicSequenceTimer !== null) {
    window.clearInterval(musicSequenceTimer);
    musicSequenceTimer = null;
  }
  ambientNodes.forEach((node) => {
    try { node.stop(); } catch (error) { /* Node may already be stopped. */ }
  });
  ambientNodes = [];
}

function updateAudioControls() {
  const musicToggle = document.querySelector("#music-toggle");
  const soundToggle = document.querySelector("#sound-toggle");
  const musicText = document.querySelector("#music-toggle-text");
  const soundText = document.querySelector("#sound-toggle-text");
  const settingsMusicToggle = document.querySelector("#settings-music-toggle");
  const settingsSoundToggle = document.querySelector("#settings-sound-toggle");
  const settingsMusicState = document.querySelector("#settings-music-state");
  const settingsSoundState = document.querySelector("#settings-sound-state");
  if (musicToggle) {
    musicToggle.setAttribute("aria-pressed", String(musicEnabled));
    if (musicText) musicText.textContent = musicEnabled ? "ON" : "OFF";
  }
  if (soundToggle) {
    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    if (soundText) soundText.textContent = soundEnabled ? "ON" : "OFF";
  }
  if (settingsMusicToggle) {
    settingsMusicToggle.setAttribute("aria-pressed", String(musicEnabled));
    if (settingsMusicState) settingsMusicState.textContent = musicEnabled ? "ON" : "OFF";
  }
  if (settingsSoundToggle) {
    settingsSoundToggle.setAttribute("aria-pressed", String(soundEnabled));
    if (settingsSoundState) settingsSoundState.textContent = soundEnabled ? "ON" : "OFF";
  }
  setAudioVolumes();
}

function getSavedUnlockedLevel() {
  try {
    return Math.max(1, Number(localStorage.getItem("cameraHackerUnlockedLevel")) || 1);
  } catch (error) {
    return 1;
  }
}

function unlockLevelTwo() {
  try {
    localStorage.setItem("cameraHackerUnlockedLevel", "2");
  } catch (error) {
    // Progress unlock still applies for the current session.
  }

  if (!levelTwoButton) return;
  levelTwoButton.disabled = false;
  levelTwoButton.className = "level-card level-unlocked";
  levelTwoButton.setAttribute("aria-label", "Select level 2, Moving Blockers");
  levelTwoButton.querySelector(".level-status").innerHTML = '<span class="status-dot"></span> UNLOCKED';
  levelTwoButton.querySelector(".level-action").innerHTML = 'SELECT LEVEL <span aria-hidden="true">→</span>';
}

function unlockLevelThree() {
  try {
    localStorage.setItem("cameraHackerUnlockedLevel", "3");
  } catch (error) {
    // Progress unlock still applies for the current session.
  }

  if (!levelThreeButton) return;
  levelThreeButton.disabled = false;
  levelThreeButton.className = "level-card level-unlocked";
  levelThreeButton.setAttribute("aria-label", "Select level 3, Multiple Cameras");
  levelThreeButton.querySelector(".level-status").innerHTML = '<span class="status-dot"></span> UNLOCKED';
  levelThreeButton.querySelector(".level-action").innerHTML = 'SELECT LEVEL <span aria-hidden="true">→</span>';
}

function unlockLevelFour() {
  try {
    localStorage.setItem("cameraHackerUnlockedLevel", "4");
  } catch (error) {
    // Progress unlock still applies for the current session.
  }

  if (!levelFourButton) return;
  levelFourButton.disabled = false;
  levelFourButton.className = "level-card level-unlocked";
  levelFourButton.setAttribute("aria-label", "Select level 4, Laser Security");
  levelFourButton.querySelector(".level-status").innerHTML = '<span class="status-dot"></span> UNLOCKED';
  levelFourButton.querySelector(".level-action").innerHTML = 'SELECT LEVEL <span aria-hidden="true">→</span>';
}

function unlockLevelFive() {
  try {
    localStorage.setItem("cameraHackerUnlockedLevel", "5");
  } catch (error) {
    // Progress unlock still applies for the current session.
  }

  if (!levelFiveButton) return;
  levelFiveButton.disabled = false;
  levelFiveButton.className = "level-card level-unlocked";
  levelFiveButton.setAttribute("aria-label", "Select level 5, Final Mission");
  levelFiveButton.querySelector(".level-status").innerHTML = '<span class="status-dot"></span> UNLOCKED';
  levelFiveButton.querySelector(".level-action").innerHTML = 'SELECT LEVEL <span aria-hidden="true">→</span>';
}

function applySavedProgress() {
  const unlockedLevel = getSavedUnlockedLevel();
  if (unlockedLevel >= 2) {
    unlockLevelTwo();
  }
  if (unlockedLevel >= 3) {
    unlockLevelThree();
  }
  if (unlockedLevel >= 4) {
    unlockLevelFour();
  }
  if (unlockedLevel >= 5) {
    unlockLevelFive();
  }
}

function formatCompletionTime(milliseconds) {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function stopLevelTimer() {
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  activeTimerLevel = null;
}

function restartLevelTimerInterval(levelNumber) {
  if (timerInterval !== null) window.clearInterval(timerInterval);
  timerInterval = window.setInterval(() => {
    if (gamePaused || activeTimerLevel !== levelNumber) return;
    timerRemainingSeconds = Math.max(0, Math.ceil((timerDeadline - Date.now()) / 1000));
    updateLevelTimerHud();

    if (timerRemainingSeconds <= 30 && !timerWarning30Shown) {
      timerWarning30Shown = true;
      if (gameOverMessage) gameOverMessage.textContent = "30 seconds remaining.";
    }
    if (timerRemainingSeconds <= 10 && !timerWarning10Shown) {
      timerWarning10Shown = true;
      if (gameOverMessage) gameOverMessage.textContent = "10 seconds remaining.";
    }
    if (timerRemainingSeconds <= 0) showTimerGameOver();
  }, 250);
}

function pauseGameplay() {
  if (gamePaused) return;
  const gameplayActive = !trainingScreen.hidden
    || !levelTwoScreen.hidden
    || !levelThreeScreen.hidden
    || !levelFourScreen.hidden
    || !levelFiveScreen.hidden;
  if (!gameplayActive) return;

  gamePaused = true;
  pauseStartedAt = Date.now();
  pausedCameraEscapeRemaining = cameraEscapeDeadline > 0
    ? Math.max(0, cameraEscapeDeadline - pauseStartedAt)
    : 0;
  movementKeys.clear();
  document.body.classList.add("game-paused");
  if (timerInterval !== null) {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }
  if (cameraEscapeInterval !== null) {
    window.clearInterval(cameraEscapeInterval);
    cameraEscapeInterval = null;
  }

  const pauseDialog = document.querySelector("#pause-dialog");
  if (pauseDialog && !pauseDialog.open) pauseDialog.showModal();
}

function adjustPausedTimestamp(value, pausedDuration) {
  return typeof value === "number" ? value + pausedDuration : value;
}

function resumeGameplay() {
  if (!gamePaused) return;
  const pausedDuration = Date.now() - pauseStartedAt;
  gamePaused = false;
  document.body.classList.remove("game-paused");
  pauseStartedAt = 0;

  if (activeTimerLevel !== null) {
    timerDeadline += pausedDuration;
    restartLevelTimerInterval(activeTimerLevel);
  }

  levelTwoHackStartTime = adjustPausedTimestamp(levelTwoHackStartTime, pausedDuration);
  levelThreeHackStartTime = adjustPausedTimestamp(levelThreeHackStartTime, pausedDuration);
  levelFourHackStartTime = adjustPausedTimestamp(levelFourHackStartTime, pausedDuration);
  levelFiveHackStartTime = adjustPausedTimestamp(levelFiveHackStartTime, pausedDuration);
  updateCameraHack.startTime = adjustPausedTimestamp(updateCameraHack.startTime, pausedDuration);

  const pauseDialog = document.querySelector("#pause-dialog");
  if (pauseDialog && pauseDialog.open) pauseDialog.close();

  clearCameraEscapeCountdown();
  if (!trainingScreen.hidden) updateCameraDetection();
  else if (!levelTwoScreen.hidden) updateLevelTwoCameraDetection();
  else if (!levelThreeScreen.hidden) updateLevelThreeCameraDetection();
  else if (!levelFourScreen.hidden) updateLevelFourDetection();
  else if (!levelFiveScreen.hidden) updateLevelFiveDetection();

  if (cameraEscapeLevel !== null && pausedCameraEscapeRemaining > 0) {
    cameraEscapeDeadline = Date.now() + pausedCameraEscapeRemaining;
  }
  pausedCameraEscapeRemaining = 0;
}

function formatCountdownTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function formatFinalTime(totalMilliseconds) {
  const safeMilliseconds = Math.max(0, Math.round(totalMilliseconds));
  const totalSeconds = Math.floor(safeMilliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateScoreHud() {
  if (activeLifeLevel < 1) return;
  const hud = document.querySelector(`#level-${activeLifeLevel}-score`);
  if (!hud) return;
  const value = hud.querySelector("strong");
  if (value) value.textContent = String(Math.max(0, currentLevelScore)).padStart(4, "0");
}

function resetLevelScore(levelNumber) {
  activeLifeLevel = levelNumber;
  currentLevelScore = 0;
  updateScoreHud();
}

function addScore(points) {
  currentLevelScore = Math.max(0, currentLevelScore + points);
  updateScoreHud();
}

function finalizeLevelScore(elapsedMilliseconds) {
  const remainingSeconds = activeTimerLevel === null
    ? timerRemainingSeconds
    : timerRemainingSeconds;
  const quickBonus = remainingSeconds * 10;
  const lifeBonus = playerLives * 500;
  const finalScore = Math.max(100, currentLevelScore + quickBonus + lifeBonus);
  currentLevelScore = finalScore;
  updateScoreHud();
  completionScore.textContent = String(finalScore).padStart(4, "0");

  let savedScores = {};
  try {
    savedScores = JSON.parse(localStorage.getItem("cameraHackerLevelScores") || "{}");
  } catch (error) {
    savedScores = {};
  }
  savedScores[String(activeLifeLevel)] = finalScore;
  const totalScore = Object.values(savedScores).reduce((sum, score) =>
    sum + (Number.isFinite(Number(score)) ? Number(score) : 0), 0);
  try {
    localStorage.setItem("cameraHackerLevelScores", JSON.stringify(savedScores));
    localStorage.setItem("cameraHackerTotalScore", String(totalScore));
  } catch (error) {
    // Completion scores remain visible even when storage is unavailable.
  }
  return finalScore;
}

function updateLevelTimerHud() {
  if (activeTimerLevel === null) return;
  const timer = document.querySelector(`#level-${activeTimerLevel}-timer`);
  if (!timer) return;
  const value = timer.querySelector("strong");
  const label = timer.querySelector("span");
  if (value) value.textContent = formatCountdownTime(timerRemainingSeconds);
  timer.classList.toggle("timer-warning", timerRemainingSeconds <= 30 && timerRemainingSeconds > 0);
  timer.classList.toggle("timer-critical", timerRemainingSeconds <= 10 && timerRemainingSeconds > 0);
  if (label) {
    label.textContent = timerRemainingSeconds <= 10
      ? "10 SEC!"
      : timerRemainingSeconds <= 30
        ? "30 SEC"
        : "TIME";
  }
  timer.setAttribute("aria-label", `Time remaining ${formatCountdownTime(timerRemainingSeconds)}`);
  timer.setAttribute("aria-live", timerRemainingSeconds <= 30 ? "assertive" : "off");
}

function showTimerGameOver() {
  stopLevelTimer();
  movementKeys.clear();
  clearCameraEscapeCountdown();
  showGameOver(`Time limit reached on Level ${activeLifeLevel}`, "The mission clock reached 00:00.");
}

function startLevelTimer(levelNumber) {
  stopLevelTimer();
  activeTimerLevel = levelNumber;
  timerRemainingSeconds = levelTimeLimits[levelNumber] || 120;
  timerDeadline = Date.now() + timerRemainingSeconds * 1000;
  timerWarning30Shown = false;
  timerWarning10Shown = false;
  updateLevelTimerHud();
  restartLevelTimerInterval(levelNumber);
}

function resetLevelLives(levelNumber) {
  activeLifeLevel = levelNumber;
  playerLives = 3;
  currentLevelScore = 0;
  updateLifeHud();
  updateScoreHud();
}

function updateLifeHud() {
  const hud = document.querySelector(`#level-${activeLifeLevel}-lives`);
  if (!hud) return;
  const strong = hud.querySelector("strong");
  if (strong) strong.textContent = String(playerLives);
  hud.classList.toggle("life-lost", false);
}

function showGameOver(reason, detail) {
  gamePaused = false;
  document.body.classList.remove("game-paused");
  movementKeys.clear();
  stopLevelTimer();
  clearCameraEscapeCountdown();
  playGameOver();
  if (gameOverReason) gameOverReason.textContent = reason;
  if (gameOverMessage) gameOverMessage.textContent = detail;
  if (gameOverScore) {
    gameOverScore.textContent = String(Math.max(0, currentLevelScore)).padStart(4, "0");
  }
  if (gameOverDialog && !gameOverDialog.open) gameOverDialog.showModal();
  updatePauseButtonVisibility();
}

function getActivePlayerElement() {
  if (!levelFiveScreen.hidden) return levelFivePlayer;
  if (!levelFourScreen.hidden) return levelFourPlayer;
  if (!levelThreeScreen.hidden) return levelThreePlayer;
  if (!levelTwoScreen.hidden) return levelTwoPlayer;
  return player;
}

function loseLife(reason = "Camera detected") {
  if (playerLives <= 0) return;
  playerLives -= 1;
  playLifeLost();
  if (/laser/i.test(reason)) playLaserCollision();
  if (/laser/i.test(reason)) {
    addScore(-500);
  } else if (/camera|caught|detected/i.test(reason)) {
    addScore(-300);
  }

  const hud = document.querySelector(`#level-${activeLifeLevel}-lives`);
  if (hud) {
    const strong = hud.querySelector("strong");
    if (strong) strong.textContent = String(playerLives);
    hud.classList.add("life-lost");
    window.setTimeout(() => hud.classList.remove("life-lost"), 900);
  }

  const activePlayer = getActivePlayerElement();
  if (activePlayer) {
    activePlayer.classList.add("life-lost");
    window.setTimeout(() => activePlayer.classList.remove("life-lost"), 900);
  }

  if (gameOverMessage) {
    gameOverMessage.textContent = `${reason}. ${playerLives} ${playerLives === 1 ? "life" : "lives"} remaining.`;
  }

  if (playerLives <= 0) {
    movementKeys.clear();
    stopLevelTimer();
    clearCameraEscapeCountdown();
    showGameOver(reason, "No lives remaining. Re-enter the mission and try again.");
  }
}

function clearCameraEscapeCountdown() {
  if (cameraEscapeInterval !== null) {
    window.clearInterval(cameraEscapeInterval);
    cameraEscapeInterval = null;
  }
  cameraEscapeLevel = null;
  cameraEscapeDeadline = 0;
}

function processCameraEscape(levelId, detected, statusElement, textElement, safeText, resetPlayer) {
  if (!statusElement || !textElement) return;

  if (cameraEscapeLevel !== null && cameraEscapeLevel !== levelId) {
    clearCameraEscapeCountdown();
  }

  if (!detected) {
    if (cameraEscapeLevel === levelId) clearCameraEscapeCountdown();
    detectedSoundLevels.delete(levelId);
    statusElement.classList.remove("detected");
    statusElement.classList.add("safe");
    textElement.textContent = safeText;
    return;
  }

  if (cameraEscapeSuppressUntil[levelId] && Date.now() < cameraEscapeSuppressUntil[levelId]) {
    detectedSoundLevels.delete(levelId);
    statusElement.classList.remove("detected");
    statusElement.classList.add("safe");
    textElement.textContent = safeText;
    return;
  }

  if (!detectedSoundLevels.has(levelId)) {
    detectedSoundLevels.add(levelId);
    playCameraDetection();
  }

  if (cameraEscapeLevel !== levelId) {
    if (cameraEscapeInterval !== null) {
      window.clearInterval(cameraEscapeInterval);
    }
    cameraEscapeLevel = levelId;
    cameraEscapeDeadline = Date.now() + (levelCameraEscapeTimes[levelId] || 3000);
    cameraEscapeInterval = window.setInterval(() => {
      if (cameraEscapeLevel !== levelId) return;
      const remaining = Math.max(0, (cameraEscapeDeadline - Date.now()) / 1000);
      statusElement.classList.add("detected");
      statusElement.classList.remove("safe");
      textElement.textContent = `DETECTED! ESCAPE ${remaining.toFixed(1)}s`;
      if (remaining <= 0) {
        clearCameraEscapeCountdown();
        cameraEscapeSuppressUntil[levelId] = Date.now() + 900;
        textElement.textContent = "RESETTING — START POSITION";
        statusElement.classList.add("detected");
        loseLife("Caught by a security camera");
        if (typeof resetPlayer === "function") resetPlayer();
        window.setTimeout(() => {
          statusElement.classList.remove("detected");
          statusElement.classList.add("safe");
          textElement.textContent = safeText;
        }, 600);
      }
    }, 100);
  }

  statusElement.classList.add("detected");
  statusElement.classList.remove("safe");
  const remaining = Math.max(0, (cameraEscapeDeadline - Date.now()) / 1000);
  textElement.textContent = `DETECTED! ESCAPE ${remaining.toFixed(1)}s`;
}

function completeLevelOne() {
  if (levelCompleted) return;

  playLevelComplete();
  levelCompleted = true;
  stopLevelTimer();
  activeCompletedLevel = 1;
  movementKeys.clear();
  const elapsedMilliseconds = Date.now() - levelStartTime;
  const score = finalizeLevelScore(elapsedMilliseconds);

  victoryTitle.innerHTML = "LEVEL 1 <span>COMPLETED!</span>";
  victoryMessage.textContent = "All camera signals have been secured in sequence.";
  completionTime.textContent = formatCompletionTime(elapsedMilliseconds);
  unlockLevelTwo();

  try {
    localStorage.setItem("cameraHackerLevel1Completion", JSON.stringify({
      timeMilliseconds: elapsedMilliseconds,
      score
    }));
  } catch (error) {
    // Completion remains valid even when storage is unavailable.
  }

  if (levelCompleteDialog && !levelCompleteDialog.open) {
    levelCompleteDialog.showModal();
  }
}

function updateSequenceDisplay(message) {
  if (!sequencePanel) return;

  const progress = sequenceIndex;
  sequenceProgressText.textContent = `${progress} / 3`;
  sequencePanel.classList.toggle("completed", progress === cameraSequence.length);

  sequenceSteps.forEach((step, index) => {
    step.classList.toggle("completed", index < progress);
    step.classList.toggle("current", index === progress && progress < cameraSequence.length);
  });

  if (message) {
    sequenceMessage.textContent = message;
  } else if (progress < cameraSequence.length) {
    sequenceMessage.textContent = `AWAITING CAMERA ${cameraSequence[progress]}`;
  } else {
    sequenceMessage.textContent = "SEQUENCE COMPLETED";
  }
}

function resetCameraSequence() {
  sequenceIndex = 0;
  wrongAttempts = 0;
  levelCompleted = false;
  cancelCameraHack();
  sequencePanel.classList.remove("error", "completed");
  cameras.forEach((camera) => {
    camera.classList.remove("hacked");
    const lens = camera.querySelector(".camera-lens");
    if (lens) lens.removeAttribute("aria-label");
  });
  updateSequenceDisplay("AWAITING CAMERA 2");
}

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
      if (!wrongCameraAttempt) {
        hackInterface.classList.remove("hacking", "hacked", "error");
        hackText.textContent = "PRESS E TO HACK";
        hackProgressFill.style.width = "0%";
      }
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

  const cameraNumber = Number(nearbyCamera.dataset.camera);
  const expectedCamera = cameraSequence[sequenceIndex];

  if (cameraNumber !== expectedCamera) {
    wrongAttempts += 1;
    wrongCameraAttempt = true;
    playFailedHack();
    hackInterface.hidden = false;
    hackInterface.classList.remove("hacking", "hacked");
    hackInterface.classList.add("error");
    hackText.textContent = "WRONG CAMERA — RETRY";
    hackProgressFill.style.width = "0%";
    sequencePanel.classList.add("error");
    updateSequenceDisplay(`WRONG CAMERA — RETRY CAMERA ${expectedCamera}`);

    window.setTimeout(() => {
      if (hackInterface.classList.contains("error")) {
        wrongCameraAttempt = false;
        updateHackInterface();
        sequencePanel.classList.remove("error");
      }
    }, 1800);
    return;
  }

  wrongCameraAttempt = false;
  hackingCamera = nearbyCamera;
  hackProgress = 0;
  hackInterface.hidden = false;
  hackInterface.classList.remove("hacked", "error");
  hackInterface.classList.add("hacking");
  hackText.textContent = "HACKING 0%";
  hackProgressFill.style.width = "0%";
  sequencePanel.classList.remove("error");
  hackFrame = window.requestAnimationFrame(updateCameraHack);
}

function updateCameraHack(timestamp) {
  if (gamePaused) {
    hackFrame = window.requestAnimationFrame(updateCameraHack);
    return;
  }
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
    ((timestamp - updateCameraHack.startTime) / 1800) * 100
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

  playSuccessfulHack();
  addScore(1000);
  hackingCamera.classList.add("hacked");
  const hackedCamera = hackingCamera;
  const hackedCameraNumber = Number(hackedCamera.dataset.camera);
  hackingCamera = null;
  hackProgress = 100;
  updateCameraHack.startTime = undefined;
  hackFrame = null;

  sequenceIndex += 1;

  hackInterface.hidden = false;
  hackInterface.classList.remove("hacking", "error");
  hackInterface.classList.add("hacked");
  hackText.textContent = "CAMERA HACKED";
  hackProgressFill.style.width = "100%";
  nearbyCamera = null;
  hackedCamera.querySelector(".camera-lens").setAttribute("aria-label", "Camera hacked");

  if (sequenceIndex === cameraSequence.length) {
    hackText.textContent = "SEQUENCE COMPLETED";
    updateSequenceDisplay("SEQUENCE COMPLETED");
    completeLevelOne();
  } else {
    updateSequenceDisplay(`CAMERA ${hackedCameraNumber} HACKED — NEXT: CAMERA ${cameraSequence[sequenceIndex]}`);
  }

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

  processCameraEscape(
    "level1",
    detected,
    detectionStatus,
    detectionText,
    "SAFE",
    () => {
      cancelCameraHack();
      resetPlayerAtEntrance();
    }
  );
}

function resetPlayerAtEntrance() {
  if (!trainingRoom || !player) return;

  playerX = (trainingRoom.clientWidth - player.offsetWidth) / 2;
  playerY = trainingRoom.clientHeight - player.offsetHeight - Math.max(24, trainingRoom.clientHeight * 0.09);
  clampPlayerPosition();
  updateHackInterface();
}

function enterTrainingRoom() {
  resetLevelLives(1);
  startLevelTimer(1);
  levelScreen.hidden = true;
  trainingScreen.hidden = false;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  resetCameraSequence();
  levelStartTime = Date.now();
  resetPlayerAtEntrance();
  window.requestAnimationFrame(updateCameraDetection);
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function resetLevelTwoPlayer() {
  if (!blockerRoom || !levelTwoPlayer) return;

  levelTwoPlayerX = (blockerRoom.clientWidth - levelTwoPlayer.offsetWidth) / 2;
  levelTwoPlayerY = blockerRoom.clientHeight - levelTwoPlayer.offsetHeight - Math.max(28, blockerRoom.clientHeight * 0.08);
  clampLevelTwoPlayer();
}

function clampLevelTwoPlayer() {
  if (!blockerRoom || !levelTwoPlayer) return;

  const margin = 10;
  const maxX = Math.max(margin, blockerRoom.clientWidth - levelTwoPlayer.offsetWidth - margin);
  const maxY = Math.max(margin, blockerRoom.clientHeight - levelTwoPlayer.offsetHeight - margin);
  levelTwoPlayerX = Math.min(Math.max(levelTwoPlayerX, margin), maxX);
  levelTwoPlayerY = Math.min(Math.max(levelTwoPlayerY, margin), maxY);
  levelTwoPlayer.style.left = `${levelTwoPlayerX}px`;
  levelTwoPlayer.style.top = `${levelTwoPlayerY}px`;
}

function setLevelTwoCollisionWarning(active) {
  if (!blockerRoom || !levelTwoStatus || !levelTwoStatusText) return;

  blockerRoom.classList.toggle("collision", active);
  levelTwoStatus.classList.toggle("collision", active);
  levelTwoStatus.classList.remove("detected", "safe");
  if (active) {
    levelTwoStatusText.textContent = "COLLISION!";
  } else {
    updateLevelTwoCameraDetection();
  }
}

function resetLevelTwoAfterCollision() {
  if (!levelTwoPlayer || levelTwoCollisionLocked) return;

  levelTwoCollisionLocked = true;
  levelTwoCollisionAttempts += 1;
  movementKeys.clear();
  levelTwoPlayer.classList.remove("is-moving");
  setLevelTwoCollisionWarning(true);
  resetLevelTwoPlayer();

  if (levelTwoCollisionTimer !== null) {
    window.clearTimeout(levelTwoCollisionTimer);
  }
  levelTwoCollisionTimer = window.setTimeout(() => {
    levelTwoCollisionLocked = false;
    levelTwoCollisionTimer = null;
    setLevelTwoCollisionWarning(false);
  }, 900);
}

function hasLevelTwoBlockerCollision() {
  if (!levelTwoPlayer) return false;

  const playerRect = levelTwoPlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 18,
    right: playerRect.right - 18,
    top: playerRect.top + 18,
    bottom: playerRect.bottom - 10
  };

  return movingBlockers.some((blocker) => {
    const blockerRect = blocker.getBoundingClientRect();
    const padding = 8;
    return hitbox.left < blockerRect.right - padding
      && hitbox.right > blockerRect.left + padding
      && hitbox.top < blockerRect.bottom - padding
      && hitbox.bottom > blockerRect.top + padding;
  });
}

function resetLevelTwoCameras() {
  levelTwoCameras.forEach((camera) => {
    camera.classList.remove("hacked");
  });
  levelTwoCameraStatuses.forEach((status) => {
    status.classList.remove("hacked");
  });
  levelTwoCameraCount.textContent = "0 / 3";
  levelTwoNearbyCamera = null;
  levelTwoHackingCamera = null;
  levelTwoHackProgress = 0;
  levelTwoHackStartTime = undefined;
  if (levelTwoHackFrame !== null) {
    window.cancelAnimationFrame(levelTwoHackFrame);
    levelTwoHackFrame = null;
  }
  if (levelTwoHackInterface) {
    levelTwoHackInterface.hidden = true;
  }
}

function updateLevelTwoCameraDetection() {
  if (!levelTwoPlayer || levelTwoScreen.hidden || !levelTwoStatus || !levelTwoStatusText) return;

  if (levelTwoCollisionLocked) {
    levelTwoStatus.classList.add("collision");
    levelTwoStatus.classList.remove("detected", "safe");
    levelTwoStatusText.textContent = "COLLISION!";
    return;
  }

  const playerRect = levelTwoPlayer.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;
  const detected = levelTwoCameraCones.some((cone) => {
    if (cone.parentElement.classList.contains("hacked")) return false;
    const coneRect = cone.getBoundingClientRect();
    return playerCenterX >= coneRect.left
      && playerCenterX <= coneRect.right
      && playerCenterY >= coneRect.top
      && playerCenterY <= coneRect.bottom;
  });

  processCameraEscape(
    "level2",
    detected,
    levelTwoStatus,
    levelTwoStatusText,
    "SAFE",
    () => {
      cancelLevelTwoCameraHack();
      resetLevelTwoPlayer();
    }
  );
}

function getNearestLevelTwoCamera() {
  if (!levelTwoPlayer) return null;

  const playerRect = levelTwoPlayer.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;
  let nearest = null;
  let nearestDistance = 210;

  levelTwoCameras.forEach((camera) => {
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

function updateLevelTwoHackInterface() {
  if (!levelTwoHackInterface || levelTwoScreen.hidden) return;

  if (levelTwoHackingCamera) {
    levelTwoNearbyCamera = levelTwoHackingCamera;
  } else {
    levelTwoNearbyCamera = getNearestLevelTwoCamera();
  }

  if (levelTwoNearbyCamera) {
    levelTwoHackInterface.hidden = false;
    if (!levelTwoHackingCamera) {
      levelTwoHackInterface.className = "level-two-hack-interface";
      levelTwoHackText.textContent = "PRESS E TO HACK";
      levelTwoHackProgressFill.style.width = "0%";
    }
  } else if (!levelTwoHackingCamera) {
    levelTwoHackInterface.hidden = true;
  }

  if (!levelTwoHackInterface.hidden) {
    const playerRect = levelTwoPlayer.getBoundingClientRect();
    const roomRect = blockerRoom.getBoundingClientRect();
    levelTwoHackInterface.style.left = `${playerRect.left - roomRect.left + playerRect.width / 2}px`;
    levelTwoHackInterface.style.top = `${playerRect.top - roomRect.top - 50}px`;
  }
}

function startLevelTwoCameraHack() {
  if (levelTwoHackingCamera || !levelTwoNearbyCamera) return;

  levelTwoHackingCamera = levelTwoNearbyCamera;
  levelTwoHackProgress = 0;
  levelTwoHackStartTime = undefined;
  levelTwoHackInterface.hidden = false;
  levelTwoHackInterface.className = "level-two-hack-interface hacking";
  levelTwoHackText.textContent = "HACKING 0%";
  levelTwoHackProgressFill.style.width = "0%";
  levelTwoHackFrame = window.requestAnimationFrame(updateLevelTwoCameraHack);
}

function updateLevelTwoCameraHack(timestamp) {
  if (gamePaused) {
    levelTwoHackFrame = window.requestAnimationFrame(updateLevelTwoCameraHack);
    return;
  }
  if (!levelTwoHackingCamera || levelTwoScreen.hidden) {
    cancelLevelTwoCameraHack();
    return;
  }

  if (getNearestLevelTwoCamera() !== levelTwoHackingCamera) {
    cancelLevelTwoCameraHack();
    return;
  }

  if (levelTwoHackStartTime === undefined) {
    levelTwoHackStartTime = timestamp;
  }
  levelTwoHackProgress = Math.min(100, ((timestamp - levelTwoHackStartTime) / 2400) * 100);
  levelTwoHackProgressFill.style.width = `${levelTwoHackProgress}%`;
  levelTwoHackText.textContent = `HACKING ${Math.round(levelTwoHackProgress)}%`;

  if (levelTwoHackProgress >= 100) {
    completeLevelTwoCameraHack();
  } else {
    levelTwoHackFrame = window.requestAnimationFrame(updateLevelTwoCameraHack);
  }
}

function cancelLevelTwoCameraHack() {
  if (levelTwoHackFrame !== null) {
    window.cancelAnimationFrame(levelTwoHackFrame);
  }
  levelTwoHackingCamera = null;
  levelTwoHackProgress = 0;
  levelTwoHackStartTime = undefined;
  levelTwoHackFrame = null;
  updateLevelTwoHackInterface();
}

function completeLevelTwo() {
  if (levelTwoCompleted) return;

  playLevelComplete();
  levelTwoCompleted = true;
  stopLevelTimer();
  activeCompletedLevel = 2;
  movementKeys.clear();
  levelTwoPlayer.classList.remove("is-moving");
  const elapsedMilliseconds = Date.now() - levelTwoStartTime;
  const score = finalizeLevelScore(elapsedMilliseconds);

  victoryTitle.innerHTML = "LEVEL 2 <span>COMPLETED!</span>";
  victoryMessage.textContent = "All three security cameras have been hacked.";
  completionTime.textContent = formatCompletionTime(elapsedMilliseconds);
  unlockLevelThree();

  try {
    localStorage.setItem("cameraHackerLevel2Completion", JSON.stringify({
      timeMilliseconds: elapsedMilliseconds,
      score
    }));
  } catch (error) {
    // Completion remains valid even when storage is unavailable.
  }

  if (levelCompleteDialog && !levelCompleteDialog.open) {
    levelCompleteDialog.showModal();
  }
}

function completeLevelTwoCameraHack() {
  if (!levelTwoHackingCamera) return;

  playSuccessfulHack();
  addScore(1000);
  const hackedCamera = levelTwoHackingCamera;
  const cameraNumber = Number(hackedCamera.dataset.levelCamera);
  hackedCamera.classList.add("hacked");
  levelTwoHackingCamera = null;
  levelTwoHackFrame = null;
  levelTwoHackStartTime = undefined;

  const status = levelTwoCameraStatuses.find((item) => Number(item.dataset.cameraStatus) === cameraNumber);
  if (status) status.classList.add("hacked");
  const hackedCount = levelTwoCameras.filter((camera) => camera.classList.contains("hacked")).length;
  levelTwoCameraCount.textContent = `${hackedCount} / 3`;

  levelTwoHackInterface.className = "level-two-hack-interface hacked";
  levelTwoHackText.textContent = hackedCount === 3 ? "ALL CAMERAS HACKED" : "CAMERA HACKED";
  levelTwoHackProgressFill.style.width = "100%";
  updateLevelTwoCameraDetection();

  if (hackedCount === 3) {
    completeLevelTwo();
  }

  window.setTimeout(() => {
    levelTwoHackInterface.className = "level-two-hack-interface";
    updateLevelTwoHackInterface();
  }, 1200);
}

function resetLevelThreePlayer() {
  if (!levelThreeRoom || !levelThreePlayer) return;

  const candidates = [
    [0.50, 0.82],
    [0.12, 0.82],
    [0.88, 0.82],
    [0.50, 0.58],
    [0.50, 0.38],
  ];

  for (const [horizontalRatio, verticalRatio] of candidates) {
    levelThreePlayerX = Math.round(levelThreeRoom.clientWidth * horizontalRatio - levelThreePlayer.offsetWidth / 2);
    levelThreePlayerY = Math.round(levelThreeRoom.clientHeight * verticalRatio - levelThreePlayer.offsetHeight / 2);
    clampLevelThreePlayer();
    if (!hasLevelThreeObstacleCollision()) return;
  }

  levelThreePlayerX = 10;
  levelThreePlayerY = Math.max(10, levelThreeRoom.clientHeight - levelThreePlayer.offsetHeight - 10);
  clampLevelThreePlayer();
}

function clampLevelThreePlayer() {
  if (!levelThreeRoom || !levelThreePlayer) return;

  const margin = 10;
  const maxX = Math.max(margin, levelThreeRoom.clientWidth - levelThreePlayer.offsetWidth - margin);
  const maxY = Math.max(margin, levelThreeRoom.clientHeight - levelThreePlayer.offsetHeight - margin);
  levelThreePlayerX = Math.min(Math.max(levelThreePlayerX, margin), maxX);
  levelThreePlayerY = Math.min(Math.max(levelThreePlayerY, margin), maxY);
  levelThreePlayer.style.left = `${levelThreePlayerX}px`;
  levelThreePlayer.style.top = `${levelThreePlayerY}px`;
}

function hasLevelThreeObstacleCollision() {
  if (!levelThreePlayer) return false;
  const playerRect = levelThreePlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 16,
    right: playerRect.right - 16,
    top: playerRect.top + 16,
    bottom: playerRect.bottom - 10
  };

  return [...levelThreeWalls, ...levelThreeCrates].some((obstacle) => {
    const rect = obstacle.getBoundingClientRect();
    return hitbox.left < rect.right - 6
      && hitbox.right > rect.left + 6
      && hitbox.top < rect.bottom - 6
      && hitbox.bottom > rect.top + 6;
  });
}

function cancelLevelThreeCameraHack(message = "HACK CANCELLED") {
  if (typeof failLevelThreeCameraHack === "function") {
    failLevelThreeCameraHack(message);
  }
}

function resetLevelThreeCameras() {
  levelThreeCameras.forEach((camera) => camera.classList.remove("hacked"));
  levelThreeNearbyCamera = null;
  levelThreeHackingCamera = null;
  levelThreeHackProgress = 0;
  levelThreeHackStartTime = undefined;
  levelThreeCompleted = false;
  if (levelThreeHackFrame !== null) {
    window.cancelAnimationFrame(levelThreeHackFrame);
    levelThreeHackFrame = null;
  }
  if (levelThreeCameraCount) levelThreeCameraCount.textContent = "0 / 5";
  if (levelThreeHackInterface) levelThreeHackInterface.hidden = true;
  if (levelThreeStatus) {
    levelThreeStatus.classList.remove("detected");
    levelThreeStatus.classList.add("safe");
  }
}

function getNearestLevelThreeCamera() {
  if (!levelThreePlayer || levelThreeScreen.hidden) return null;

  const playerRect = levelThreePlayer.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;
  let nearest = null;
  let nearestDistance = 210;

  levelThreeCameras.forEach((camera) => {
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

function updateLevelThreeCameraDetection() {
  if (!levelThreePlayer || levelThreeScreen.hidden || !levelThreeStatus) return;

  const playerRect = levelThreePlayer.getBoundingClientRect();
  const playerCenterX = playerRect.left + playerRect.width / 2;
  const playerCenterY = playerRect.top + playerRect.height * 0.68;
  const detected = levelThreeCameraCones.some((cone) => {
    if (cone.parentElement.classList.contains("hacked")) return false;
    const coneRect = cone.getBoundingClientRect();
    return playerCenterX >= coneRect.left
      && playerCenterX <= coneRect.right
      && playerCenterY >= coneRect.top
      && playerCenterY <= coneRect.bottom;
  });

  const statusText = levelThreeStatus.querySelector("strong");
  const hackedCount = levelThreeCameras.filter((camera) => camera.classList.contains("hacked")).length;
  processCameraEscape(
    "level3",
    detected,
    levelThreeStatus,
    statusText,
    `SECURITY GRID // ${String(hackedCount).padStart(2, "0")} HACKED`,
    () => {
      cancelLevelThreeCameraHack();
      resetLevelThreePlayer();
    }
  );
}

function updateLevelThreeHackInterface() {
  if (!levelThreeHackInterface || levelThreeScreen.hidden) return;

  if (levelThreeHackingCamera) {
    levelThreeNearbyCamera = levelThreeHackingCamera;
  } else {
    levelThreeNearbyCamera = getNearestLevelThreeCamera();
  }

  if (levelThreeNearbyCamera) {
    levelThreeHackInterface.hidden = false;
    if (!levelThreeHackingCamera) {
      levelThreeHackInterface.className = "level-three-hack-interface";
      levelThreeHackText.textContent = "PRESS E TO HACK";
      levelThreeHackProgressFill.style.width = "0%";
    }
  } else if (!levelThreeHackingCamera) {
    levelThreeHackInterface.hidden = true;
  }

  if (!levelThreeHackInterface.hidden) {
    const playerRect = levelThreePlayer.getBoundingClientRect();
    const roomRect = levelThreeRoom.getBoundingClientRect();
    levelThreeHackInterface.style.left = `${playerRect.left - roomRect.left + playerRect.width / 2}px`;
    levelThreeHackInterface.style.top = `${playerRect.top - roomRect.top - 50}px`;
  }
}

function startLevelThreeCameraHack() {
  if (levelThreeHackingCamera || !levelThreeNearbyCamera) return;

  levelThreeHackingCamera = levelThreeNearbyCamera;
  levelThreeHackProgress = 0;
  levelThreeHackStartTime = undefined;
  levelThreeHackInterface.hidden = false;
  levelThreeHackInterface.className = "level-three-hack-interface hacking";
  levelThreeHackText.textContent = "HACKING 0%";
  levelThreeHackProgressFill.style.width = "0%";
  levelThreeHackFrame = window.requestAnimationFrame(updateLevelThreeCameraHack);
}

function failLevelThreeCameraHack(message = "HACK FAILED - TOO FAR") {
  playFailedHack();
  if (levelThreeHackFrame !== null) {
    window.cancelAnimationFrame(levelThreeHackFrame);
  }
  levelThreeHackingCamera = null;
  levelThreeHackProgress = 0;
  levelThreeHackStartTime = undefined;
  levelThreeHackFrame = null;
  levelThreeHackInterface.className = "level-three-hack-interface error";
  levelThreeHackText.textContent = message;
  levelThreeHackProgressFill.style.width = "0%";
  window.setTimeout(() => updateLevelThreeHackInterface(), 900);
}

function updateLevelThreeCameraHack(timestamp) {
  if (gamePaused) {
    levelThreeHackFrame = window.requestAnimationFrame(updateLevelThreeCameraHack);
    return;
  }
  if (!levelThreeHackingCamera || levelThreeScreen.hidden) {
    failLevelThreeCameraHack("HACK CANCELLED");
    return;
  }

  if (getNearestLevelThreeCamera() !== levelThreeHackingCamera) {
    failLevelThreeCameraHack();
    return;
  }

  if (levelThreeHackStartTime === undefined) levelThreeHackStartTime = timestamp;
  levelThreeHackProgress = Math.min(100, ((timestamp - levelThreeHackStartTime) / 2500) * 100);
  levelThreeHackProgressFill.style.width = `${levelThreeHackProgress}%`;
  levelThreeHackText.textContent = `HACKING ${Math.round(levelThreeHackProgress)}%`;

  if (levelThreeHackProgress >= 100) {
    completeLevelThreeCameraHack();
  } else {
    levelThreeHackFrame = window.requestAnimationFrame(updateLevelThreeCameraHack);
  }
}

function completeLevelThreeCameraHack() {
  if (!levelThreeHackingCamera) return;

  playSuccessfulHack();
  addScore(1000);
  const hackedCamera = levelThreeHackingCamera;
  hackedCamera.classList.add("hacked");
  levelThreeHackingCamera = null;
  levelThreeHackFrame = null;
  levelThreeHackStartTime = undefined;
  const hackedCount = levelThreeCameras.filter((camera) => camera.classList.contains("hacked")).length;
  if (levelThreeCameraCount) levelThreeCameraCount.textContent = `${hackedCount} / 5`;

  levelThreeHackInterface.className = "level-three-hack-interface hacked";
  levelThreeHackText.textContent = hackedCount === 5 ? "ALL CAMERAS HACKED" : "CAMERA HACKED";
  levelThreeHackProgressFill.style.width = "100%";
  updateLevelThreeCameraDetection();

  if (hackedCount === 5) completeLevelThree();

  window.setTimeout(() => {
    levelThreeHackInterface.className = "level-three-hack-interface";
    updateLevelThreeHackInterface();
  }, 1200);
}

function completeLevelThree() {
  if (levelThreeCompleted) return;
  playLevelComplete();
  levelThreeCompleted = true;
  stopLevelTimer();
  activeCompletedLevel = 3;
  movementKeys.clear();
  levelThreePlayer.classList.remove("is-moving");
  const elapsedMilliseconds = Date.now() - levelThreeStartTime;
  const score = finalizeLevelScore(elapsedMilliseconds);
  victoryTitle.innerHTML = "LEVEL 3 <span>COMPLETED!</span>";
  victoryMessage.textContent = "All five security cameras have been hacked.";
  completionTime.textContent = formatCompletionTime(elapsedMilliseconds);
  unlockLevelFour();
  try {
    localStorage.setItem("cameraHackerLevel3Completion", JSON.stringify({
      timeMilliseconds: elapsedMilliseconds,
      score
    }));
  } catch (error) {
    // Completion remains valid even when storage is unavailable.
  }
  if (levelCompleteDialog && !levelCompleteDialog.open) levelCompleteDialog.showModal();
}

function resetLevelFourPlayer() {
  if (!levelFourRoom || !levelFourPlayer) return;
  const candidates = [
    [0.12, 0.82],
    [0.88, 0.82],
    [0.50, 0.82],
    [0.50, 0.58],
    [0.12, 0.58],
    [0.88, 0.58],
  ];

  for (const [horizontalRatio, verticalRatio] of candidates) {
    levelFourPlayerX = Math.round(levelFourRoom.clientWidth * horizontalRatio - levelFourPlayer.offsetWidth / 2);
    levelFourPlayerY = Math.round(levelFourRoom.clientHeight * verticalRatio - levelFourPlayer.offsetHeight / 2);
    clampLevelFourPlayer();
    if (!hasLevelFourObstacleCollision() && !hasLevelFourLaserCollision()) return;
  }

  levelFourPlayerX = 10;
  levelFourPlayerY = Math.max(10, levelFourRoom.clientHeight - levelFourPlayer.offsetHeight - 10);
  clampLevelFourPlayer();
}

function clampLevelFourPlayer() {
  if (!levelFourRoom || !levelFourPlayer) return;
  const margin = 10;
  const maxX = Math.max(margin, levelFourRoom.clientWidth - levelFourPlayer.offsetWidth - margin);
  const maxY = Math.max(margin, levelFourRoom.clientHeight - levelFourPlayer.offsetHeight - margin);
  levelFourPlayerX = Math.min(Math.max(levelFourPlayerX, margin), maxX);
  levelFourPlayerY = Math.min(Math.max(levelFourPlayerY, margin), maxY);
  levelFourPlayer.style.left = `${levelFourPlayerX}px`;
  levelFourPlayer.style.top = `${levelFourPlayerY}px`;
}

function hasLevelFourObstacleCollision() {
  if (!levelFourPlayer) return false;
  const playerRect = levelFourPlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 16,
    right: playerRect.right - 16,
    top: playerRect.top + 16,
    bottom: playerRect.bottom - 10
  };

  return [...levelFourWalls, ...levelFourCrates].some((obstacle) => {
    const rect = obstacle.getBoundingClientRect();
    return hitbox.left < rect.right - 6
      && hitbox.right > rect.left + 6
      && hitbox.top < rect.bottom - 6
      && hitbox.bottom > rect.top + 6;
  });
}

function hasLevelFourLaserCollision() {
  if (!levelFourPlayer) return false;
  const playerRect = levelFourPlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 18,
    right: playerRect.right - 18,
    top: playerRect.top + 18,
    bottom: playerRect.bottom - 12
  };
  const playerCenterX = (hitbox.left + hitbox.right) / 2;
  const playerCenterY = (hitbox.top + hitbox.bottom) / 2;
  const playerRadius = Math.max(12, (hitbox.right - hitbox.left) / 2);
  const beamConfig = [
    { emitterIndex: 0, angle: 28, length: 270 },
    { emitterIndex: 1, angle: 218, length: 300 },
    { emitterIndex: 2, angle: 112, length: 210 },
    { emitterIndex: 3, angle: 70, length: 230 },
  ];

  function distanceToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) return Math.hypot(px - ax, py - ay);
    const projection = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lengthSquared));
    const closestX = ax + projection * dx;
    const closestY = ay + projection * dy;
    return Math.hypot(px - closestX, py - closestY);
  }

  return beamConfig.some(({ emitterIndex, angle, length }) => {
    const emitter = levelFourEmitters[emitterIndex];
    if (!emitter) return false;
    const emitterRect = emitter.getBoundingClientRect();
    const startX = emitterRect.left + emitterRect.width / 2;
    const startY = emitterRect.top + emitterRect.height / 2;
    const radians = angle * Math.PI / 180;
    const endX = startX + Math.cos(radians) * length;
    const endY = startY + Math.sin(radians) * length;
    return distanceToSegment(playerCenterX, playerCenterY, startX, startY, endX, endY) <= playerRadius + 3;
  });
}

function resetLevelFourAfterLaser() {
  if (levelFourCollisionLocked) return;
  levelFourCollisionLocked = true;
  levelFourLaserHits += 1;
  loseLife("Hit by a Level 4 laser");
  cancelLevelFourCameraHack();
  levelFourStatus.classList.add("detected");
  levelFourStatusText.textContent = "LASER DETECTED!";
  levelFourRoom.classList.add("laser-warning-active");
  levelFourPlayer.classList.remove("is-moving");
  levelFourPlayer.classList.add("laser-hit");
  if (levelFourWarning) levelFourWarning.hidden = false;
  resetLevelFourPlayer();
  if (levelFourWarningTimer !== null) window.clearTimeout(levelFourWarningTimer);
  levelFourWarningTimer = window.setTimeout(() => {
    levelFourCollisionLocked = false;
    if (levelFourStatus) levelFourStatus.classList.remove("detected");
    if (levelFourStatusText) levelFourStatusText.textContent = "SECURITY GRID // SAFE";
    if (levelFourRoom) levelFourRoom.classList.remove("laser-warning-active");
    if (levelFourPlayer) levelFourPlayer.classList.remove("laser-hit");
    if (levelFourWarning) levelFourWarning.hidden = true;
    levelFourWarningTimer = null;
  }, 900);
}

function resetLevelFourCameras() {
  levelFourCameras.forEach((camera) => camera.classList.remove("hacked"));
  levelFourCameraStatuses.forEach((status) => status.classList.remove("hacked"));
  levelFourNearbyCamera = null;
  levelFourHackingCamera = null;
  levelFourHackProgress = 0;
  levelFourHackStartTime = undefined;
  levelFourCompleted = false;
  levelFourStartTime = Date.now();
  if (levelFourHackFrame !== null) {
    window.cancelAnimationFrame(levelFourHackFrame);
    levelFourHackFrame = null;
  }
  if (levelFourCameraCount) levelFourCameraCount.textContent = "0 / 3";
  if (levelFourHackInterface) levelFourHackInterface.hidden = true;
}

function getNearestLevelFourCamera() {
  if (!levelFourPlayer || levelFourScreen.hidden) return null;
  const playerRect = levelFourPlayer.getBoundingClientRect();
  const centerX = playerRect.left + playerRect.width / 2;
  const centerY = playerRect.top + playerRect.height * 0.68;
  let nearest = null;
  let nearestDistance = 210;

  levelFourCameras.forEach((camera) => {
    if (camera.classList.contains("hacked")) return;
    const rect = camera.getBoundingClientRect();
    const distance = Math.hypot(centerX - (rect.left + rect.width / 2), centerY - (rect.top + rect.height));
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = camera;
    }
  });
  return nearest;
}

function isLevelFourCameraDetected() {
  if (!levelFourPlayer) return false;
  const playerRect = levelFourPlayer.getBoundingClientRect();
  const centerX = playerRect.left + playerRect.width / 2;
  const centerY = playerRect.top + playerRect.height * 0.68;

  return levelFourCameraCones.some((cone) => {
    if (cone.parentElement.classList.contains("hacked")) return false;
    const rect = cone.getBoundingClientRect();
    return centerX >= rect.left && centerX <= rect.right
      && centerY >= rect.top && centerY <= rect.bottom;
  });
}

function updateLevelFourDetection() {
  if (!levelFourStatus || !levelFourStatusText || levelFourScreen.hidden) return;
  if (levelFourCollisionLocked) return;
  const hackedCount = levelFourCameras.filter((camera) => camera.classList.contains("hacked")).length;
  const detected = isLevelFourCameraDetected();
  processCameraEscape(
    "level4",
    detected,
    levelFourStatus,
    levelFourStatusText,
    "SECURITY GRID // SAFE",
    () => {
      cancelLevelFourCameraHack();
      resetLevelFourPlayer();
    }
  );
}

function updateLevelFourHackInterface() {
  if (!levelFourHackInterface || levelFourScreen.hidden) return;
  levelFourNearbyCamera = levelFourHackingCamera
    ? levelFourHackingCamera
    : getNearestLevelFourCamera();

  if (levelFourNearbyCamera) {
    levelFourHackInterface.hidden = false;
    if (!levelFourHackingCamera) {
      levelFourHackInterface.className = "level-four-hack-interface";
      levelFourHackText.textContent = "PRESS E TO HACK";
      levelFourHackProgressFill.style.width = "0%";
    }
  } else if (!levelFourHackingCamera) {
    levelFourHackInterface.hidden = true;
  }

  if (!levelFourHackInterface.hidden) {
    const playerRect = levelFourPlayer.getBoundingClientRect();
    const roomRect = levelFourRoom.getBoundingClientRect();
    levelFourHackInterface.style.left = `${playerRect.left - roomRect.left + playerRect.width / 2}px`;
    levelFourHackInterface.style.top = `${playerRect.top - roomRect.top - 50}px`;
  }
}

function startLevelFourCameraHack() {
  if (levelFourHackingCamera || !levelFourNearbyCamera) return;
  if (hasLevelFourLaserCollision()) {
    resetLevelFourAfterLaser();
    return;
  }
  levelFourHackingCamera = levelFourNearbyCamera;
  levelFourHackProgress = 0;
  levelFourHackStartTime = undefined;
  levelFourHackInterface.hidden = false;
  levelFourHackInterface.className = "level-four-hack-interface hacking";
  levelFourHackText.textContent = "HACKING 0%";
  levelFourHackProgressFill.style.width = "0%";
  levelFourHackFrame = window.requestAnimationFrame(updateLevelFourCameraHack);
}

function cancelLevelFourCameraHack(message = "") {
  if (levelFourHackFrame !== null) window.cancelAnimationFrame(levelFourHackFrame);
  levelFourHackingCamera = null;
  levelFourHackProgress = 0;
  levelFourHackStartTime = undefined;
  levelFourHackFrame = null;
  if (message && levelFourHackInterface) {
    levelFourHackInterface.hidden = false;
    levelFourHackInterface.className = "level-four-hack-interface error";
    levelFourHackText.textContent = message;
    levelFourHackProgressFill.style.width = "0%";
  }
  updateLevelFourHackInterface();
}

function updateLevelFourCameraHack(timestamp) {
  if (gamePaused) {
    levelFourHackFrame = window.requestAnimationFrame(updateLevelFourCameraHack);
    return;
  }
  if (!levelFourHackingCamera || levelFourScreen.hidden) {
    cancelLevelFourCameraHack();
    return;
  }
  if (hasLevelFourLaserCollision()) {
    resetLevelFourAfterLaser();
    return;
  }
  if (getNearestLevelFourCamera() !== levelFourHackingCamera) {
    cancelLevelFourCameraHack("HACK FAILED - TOO FAR");
    return;
  }
  if (levelFourHackStartTime === undefined) levelFourHackStartTime = timestamp;
  levelFourHackProgress = Math.min(100, ((timestamp - levelFourHackStartTime) / 2600) * 100);
  levelFourHackProgressFill.style.width = `${levelFourHackProgress}%`;
  levelFourHackText.textContent = `HACKING ${Math.round(levelFourHackProgress)}%`;
  if (levelFourHackProgress >= 100) completeLevelFourCameraHack();
  else levelFourHackFrame = window.requestAnimationFrame(updateLevelFourCameraHack);
}

function completeLevelFourCameraHack() {
  if (!levelFourHackingCamera) return;

  playSuccessfulHack();
  addScore(1000);
  const hackedCamera = levelFourHackingCamera;
  const cameraNumber = Number(hackedCamera.dataset.levelFourCamera);
  hackedCamera.classList.add("hacked");
  levelFourHackingCamera = null;
  levelFourHackFrame = null;
  levelFourHackStartTime = undefined;
  const status = levelFourCameraStatuses.find((item) =>
    Number(item.dataset.levelFourCameraStatus) === cameraNumber);
  if (status) status.classList.add("hacked");
  const hackedCount = levelFourCameras.filter((camera) => camera.classList.contains("hacked")).length;
  levelFourCameraCount.textContent = `${hackedCount} / 3`;
  levelFourHackInterface.className = "level-four-hack-interface hacked";
  levelFourHackText.textContent = hackedCount === 3 ? "ALL CAMERAS HACKED" : "CAMERA HACKED";
  levelFourHackProgressFill.style.width = "100%";
  updateLevelFourDetection();
  if (hackedCount === 3) completeLevelFour();
  window.setTimeout(() => {
    levelFourHackInterface.className = "level-four-hack-interface";
    updateLevelFourHackInterface();
  }, 1200);
}

function resetLevelFivePlayer() {
  if (!levelFiveRoom || !levelFivePlayer) return;
  const candidates = [
    [0.12, 0.82],
    [0.88, 0.82],
    [0.50, 0.88],
    [0.50, 0.68],
    [0.50, 0.56]
  ];
  for (const [horizontalRatio, verticalRatio] of candidates) {
    levelFivePlayerX = Math.round(levelFiveRoom.clientWidth * horizontalRatio - levelFivePlayer.offsetWidth / 2);
    levelFivePlayerY = Math.round(levelFiveRoom.clientHeight * verticalRatio - levelFivePlayer.offsetHeight / 2);
    clampLevelFivePlayer();
    if (!hasLevelFiveObstacleCollision() && !hasLevelFiveLaserCollision()) return;
  }
  levelFivePlayerX = 10;
  levelFivePlayerY = Math.max(10, levelFiveRoom.clientHeight - levelFivePlayer.offsetHeight - 10);
  clampLevelFivePlayer();
}

function clampLevelFivePlayer() {
  if (!levelFiveRoom || !levelFivePlayer) return;
  const margin = 10;
  const maxX = Math.max(margin, levelFiveRoom.clientWidth - levelFivePlayer.offsetWidth - margin);
  const maxY = Math.max(margin, levelFiveRoom.clientHeight - levelFivePlayer.offsetHeight - margin);
  levelFivePlayerX = Math.min(Math.max(levelFivePlayerX, margin), maxX);
  levelFivePlayerY = Math.min(Math.max(levelFivePlayerY, margin), maxY);
  levelFivePlayer.style.left = `${levelFivePlayerX}px`;
  levelFivePlayer.style.top = `${levelFivePlayerY}px`;
}

function hasLevelFiveObstacleCollision() {
  if (!levelFivePlayer) return false;
  const playerRect = levelFivePlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 16,
    right: playerRect.right - 16,
    top: playerRect.top + 16,
    bottom: playerRect.bottom - 10
  };
  return [...levelFiveWalls, ...levelFiveObstacles].some((obstacle) => {
    const rect = obstacle.getBoundingClientRect();
    return hitbox.left < rect.right - 6
      && hitbox.right > rect.left + 6
      && hitbox.top < rect.bottom - 6
      && hitbox.bottom > rect.top + 6;
  });
}

function hasLevelFiveLaserCollision() {
  if (!levelFivePlayer) return false;
  const playerRect = levelFivePlayer.getBoundingClientRect();
  const hitbox = {
    left: playerRect.left + 18,
    right: playerRect.right - 18,
    top: playerRect.top + 18,
    bottom: playerRect.bottom - 12
  };
  const centerX = (hitbox.left + hitbox.right) / 2;
  const centerY = (hitbox.top + hitbox.bottom) / 2;
  const radius = Math.max(12, (hitbox.right - hitbox.left) / 2);
  const beamConfig = [
    { emitterIndex: 0, angle: 38, length: 250 },
    { emitterIndex: 1, angle: 142, length: 250, reverse: true },
    { emitterIndex: 2, angle: 68, length: 240 },
    { emitterIndex: 3, angle: 112, length: 220 }
  ];

  function distanceToSegment(px, py, ax, ay, bx, by) {
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy;
    if (lengthSquared === 0) return Math.hypot(px - ax, py - ay);
    const projection = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lengthSquared));
    return Math.hypot(px - (ax + projection * dx), py - (ay + projection * dy));
  }

  return beamConfig.some(({ emitterIndex, angle, length, reverse }) => {
    const emitter = levelFiveEmitters[emitterIndex];
    if (!emitter) return false;
    const rect = emitter.getBoundingClientRect();
    let startX = rect.left + rect.width / 2;
    let startY = rect.top + rect.height / 2;
    let radians = angle * Math.PI / 180;
    if (reverse) {
      startX = rect.left + rect.width - 6;
      startY = rect.top + rect.height / 2;
      radians = (180 + angle) * Math.PI / 180;
    }
    const endX = startX + Math.cos(radians) * length;
    const endY = startY + Math.sin(radians) * length;
    return distanceToSegment(centerX, centerY, startX, startY, endX, endY) <= radius + 4;
  });
}

function resetLevelFiveAfterLaser() {
  if (levelFiveCollisionLocked) return;
  levelFiveCollisionLocked = true;
  levelFiveLaserHits += 1;
  loseLife("Hit by a Level 5 laser");
  cancelLevelFiveCameraHack("LASER DETECTED - RESET");
  movementKeys.clear();
  levelFivePlayer.classList.remove("is-moving");
  levelFivePlayer.classList.add("level-five-laser-hit");
  levelFiveRoom.classList.add("level-five-laser-active");
  if (levelFiveStatusText) levelFiveStatusText.textContent = "LASER DETECTED!";
  if (levelFiveLaserWarning) levelFiveLaserWarning.hidden = false;
  resetLevelFivePlayer();

  if (levelFiveLaserTimer !== null) window.clearTimeout(levelFiveLaserTimer);
  levelFiveLaserTimer = window.setTimeout(() => {
    levelFiveCollisionLocked = false;
    levelFivePlayer.classList.remove("level-five-laser-hit");
    levelFiveRoom.classList.remove("level-five-laser-active");
    if (levelFiveLaserWarning) levelFiveLaserWarning.hidden = true;
    updateLevelFiveDetection();
  }, 900);
}

function resetLevelFiveCameras() {
  levelFiveCameras.forEach((camera) => camera.classList.remove("hacked"));
  levelFiveCameraLeds.forEach((led) => led.classList.remove("hacked"));
  levelFiveNearbyCamera = null;
  levelFiveHackingCamera = null;
  levelFiveHackProgress = 0;
  levelFiveHackStartTime = undefined;
  levelFiveSequenceIndex = 0;
  levelFiveWrongAttempts = 0;
  levelFiveLaserHits = 0;
  levelFiveCollisionLocked = false;
  levelFiveCompleted = false;
  levelFiveStartTime = Date.now();
  if (levelFiveHackFrame !== null) {
    window.cancelAnimationFrame(levelFiveHackFrame);
    levelFiveHackFrame = null;
  }
  if (levelFiveHackInterface) levelFiveHackInterface.hidden = true;
  if (levelFiveStatusText) levelFiveStatusText.textContent = "CONTROL CORE // OFFLINE";
}

function getNearestLevelFiveCamera() {
  if (!levelFivePlayer || levelFiveScreen.hidden) return null;
  const playerRect = levelFivePlayer.getBoundingClientRect();
  const centerX = playerRect.left + playerRect.width / 2;
  const centerY = playerRect.top + playerRect.height * 0.68;
  let nearest = null;
  let nearestDistance = 210;

  levelFiveCameras.forEach((camera) => {
    if (camera.classList.contains("hacked")) return;
    const rect = camera.getBoundingClientRect();
    const distance = Math.hypot(
      centerX - (rect.left + rect.width / 2),
      centerY - (rect.top + rect.height)
    );
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = camera;
    }
  });
  return nearest;
}

function updateLevelFiveDetection() {
  if (!levelFivePlayer || !levelFiveStatusText || levelFiveScreen.hidden) return;
  const playerRect = levelFivePlayer.getBoundingClientRect();
  const centerX = playerRect.left + playerRect.width / 2;
  const centerY = playerRect.top + playerRect.height * 0.68;
  const detected = levelFiveCameraCones.some((cone) => {
    if (cone.parentElement.classList.contains("hacked")) return false;
    const rect = cone.getBoundingClientRect();
    return centerX >= rect.left && centerX <= rect.right
      && centerY >= rect.top && centerY <= rect.bottom;
  });
  processCameraEscape(
    "level5",
    detected,
    document.querySelector("#level-five-status"),
    levelFiveStatusText,
    "CONTROL CORE // OFFLINE",
    () => {
      cancelLevelFiveCameraHack();
      resetLevelFivePlayer();
    }
  );
}

function updateLevelFiveHackInterface() {
  if (!levelFiveHackInterface || levelFiveScreen.hidden) return;
  levelFiveNearbyCamera = levelFiveHackingCamera
    ? levelFiveHackingCamera
    : getNearestLevelFiveCamera();

  if (levelFiveNearbyCamera) {
    levelFiveHackInterface.hidden = false;
    if (!levelFiveHackingCamera) {
      levelFiveHackInterface.className = "level-five-hack-interface";
      levelFiveHackText.textContent = "PRESS E TO HACK";
      levelFiveHackProgressFill.style.width = "0%";
    }
  } else if (!levelFiveHackingCamera) {
    levelFiveHackInterface.hidden = true;
  }

  if (!levelFiveHackInterface.hidden) {
    const playerRect = levelFivePlayer.getBoundingClientRect();
    const roomRect = levelFiveRoom.getBoundingClientRect();
    levelFiveHackInterface.style.left = `${playerRect.left - roomRect.left + playerRect.width / 2}px`;
    levelFiveHackInterface.style.top = `${playerRect.top - roomRect.top - 50}px`;
  }
}

function cancelLevelFiveCameraHack(message = "") {
  if (levelFiveHackFrame !== null) window.cancelAnimationFrame(levelFiveHackFrame);
  levelFiveHackingCamera = null;
  levelFiveHackProgress = 0;
  levelFiveHackStartTime = undefined;
  levelFiveHackFrame = null;
  if (message) {
    levelFiveHackInterface.hidden = false;
    levelFiveHackInterface.className = "level-five-hack-interface error";
    levelFiveHackText.textContent = message;
    levelFiveHackProgressFill.style.width = "0%";
  }
  updateLevelFiveHackInterface();
}

function startLevelFiveCameraHack() {
  if (levelFiveCompleted || levelFiveHackingCamera || !levelFiveNearbyCamera) return;
  if (hasLevelFiveLaserCollision()) {
    resetLevelFiveAfterLaser();
    return;
  }
  const cameraNumber = Number(levelFiveNearbyCamera.dataset.levelFiveCamera);
  const expectedCamera = levelFiveCameraSequence[levelFiveSequenceIndex];
  if (cameraNumber !== expectedCamera) {
    levelFiveWrongAttempts += 1;
    playFailedHack();
    levelFiveHackInterface.hidden = false;
    levelFiveHackInterface.className = "level-five-hack-interface error";
    levelFiveHackText.textContent = `WRONG CAMERA — TRY CAM ${expectedCamera}`;
    levelFiveHackProgressFill.style.width = "0%";
    window.setTimeout(() => updateLevelFiveHackInterface(), 1800);
    return;
  }

  levelFiveHackingCamera = levelFiveNearbyCamera;
  levelFiveHackProgress = 0;
  levelFiveHackStartTime = undefined;
  levelFiveHackInterface.hidden = false;
  levelFiveHackInterface.className = "level-five-hack-interface hacking";
  levelFiveHackText.textContent = "HACKING 0%";
  levelFiveHackProgressFill.style.width = "0%";
  levelFiveHackFrame = window.requestAnimationFrame(updateLevelFiveCameraHack);
}

function updateLevelFiveCameraHack(timestamp) {
  if (gamePaused) {
    levelFiveHackFrame = window.requestAnimationFrame(updateLevelFiveCameraHack);
    return;
  }
  if (!levelFiveHackingCamera || levelFiveScreen.hidden) {
    cancelLevelFiveCameraHack();
    return;
  }
  if (hasLevelFiveLaserCollision()) {
    resetLevelFiveAfterLaser();
    return;
  }
  if (getNearestLevelFiveCamera() !== levelFiveHackingCamera) {
    cancelLevelFiveCameraHack("HACK FAILED - TOO FAR");
    return;
  }
  if (levelFiveHackStartTime === undefined) levelFiveHackStartTime = timestamp;
  levelFiveHackProgress = Math.min(100, ((timestamp - levelFiveHackStartTime) / 2600) * 100);
  levelFiveHackProgressFill.style.width = `${levelFiveHackProgress}%`;
  levelFiveHackText.textContent = `HACKING ${Math.round(levelFiveHackProgress)}%`;
  if (levelFiveHackProgress >= 100) completeLevelFiveCameraHack();
  else levelFiveHackFrame = window.requestAnimationFrame(updateLevelFiveCameraHack);
}

function completeLevelFiveCameraHack() {
  if (!levelFiveHackingCamera) return;

  playSuccessfulHack();
  addScore(1000);
  const hackedCamera = levelFiveHackingCamera;
  const cameraNumber = Number(hackedCamera.dataset.levelFiveCamera);
  hackedCamera.classList.add("hacked");
  levelFiveHackingCamera = null;
  levelFiveHackFrame = null;
  levelFiveHackStartTime = undefined;
  levelFiveSequenceIndex += 1;

  const led = levelFiveCameraLeds[cameraNumber - 1];
  if (led) led.classList.add("hacked");
  levelFiveHackInterface.hidden = false;
  levelFiveHackInterface.className = "level-five-hack-interface hacked";
  levelFiveHackProgressFill.style.width = "100%";
  levelFiveHackText.textContent = levelFiveSequenceIndex === levelFiveCameraSequence.length
    ? "ALL CAMERAS HACKED"
    : `CAMERA ${cameraNumber} HACKED — NEXT: CAM ${levelFiveCameraSequence[levelFiveSequenceIndex]}`;
  updateLevelFiveDetection();

  if (levelFiveSequenceIndex === levelFiveCameraSequence.length) completeLevelFive();
  window.setTimeout(() => {
    levelFiveHackInterface.className = "level-five-hack-interface";
    updateLevelFiveHackInterface();
  }, 1200);
}

function completeLevelFive() {
  if (levelFiveCompleted) return;
  playLevelComplete();
  levelFiveCompleted = true;
  stopLevelTimer();
  activeCompletedLevel = 5;
  movementKeys.clear();
  levelFivePlayer.classList.remove("is-moving");
  const elapsedMilliseconds = Date.now() - levelFiveStartTime;
  const score = finalizeLevelScore(elapsedMilliseconds);
  try {
    localStorage.setItem("cameraHackerLevel5Completion", JSON.stringify({
      timeMilliseconds: elapsedMilliseconds,
      score,
      wrongAttempts: levelFiveWrongAttempts,
      laserHits: levelFiveLaserHits
    }));
  } catch (error) {
    // Completion remains valid even when storage is unavailable.
  }
  showFinalVictory();
}

function showFinalVictory() {
  let levelScores = {};
  let totalTimeMilliseconds = 0;

  try {
    levelScores = JSON.parse(localStorage.getItem("cameraHackerLevelScores") || "{}");
  } catch (error) {
    levelScores = {};
  }

  for (let level = 1; level <= 5; level += 1) {
    try {
      const completion = JSON.parse(localStorage.getItem(`cameraHackerLevel${level}Completion`) || "null");
      if (completion && Number.isFinite(Number(completion.timeMilliseconds))) {
        totalTimeMilliseconds += Number(completion.timeMilliseconds);
      }
    } catch (error) {
      // Missing individual records do not prevent the final screen from opening.
    }
  }

  const totalScore = Object.values(levelScores).reduce((sum, score) =>
    sum + (Number.isFinite(Number(score)) ? Number(score) : 0), 0);
  const savedTotalScore = Math.max(0, Number.isFinite(totalScore) ? totalScore : 0);
  const finalProgress = {
    completed: true,
    completedAt: new Date().toISOString(),
    totalScore: savedTotalScore,
    totalTimeMilliseconds
  };

  if (finalTotalScore) finalTotalScore.textContent = String(savedTotalScore).padStart(4, "0");
  if (finalTotalTime) finalTotalTime.textContent = formatFinalTime(totalTimeMilliseconds);

  try {
    localStorage.setItem("cameraHackerTotalScore", String(savedTotalScore));
    localStorage.setItem("cameraHackerFinalProgress", JSON.stringify(finalProgress));
  } catch (error) {
    // The final victory remains visible even when storage is unavailable.
  }

  if (levelCompleteDialog && levelCompleteDialog.open) levelCompleteDialog.close();
  if (finalVictoryDialog && !finalVictoryDialog.open) finalVictoryDialog.showModal();
  updatePauseButtonVisibility();
}

function enterLevelFive() {
  if (getSavedUnlockedLevel() < 5) {
    stopLevelTimer();
    levelMessage.textContent = "COMPLETE LEVEL 4 TO UNLOCK LEVEL 5";
    levelScreen.hidden = false;
    return;
  }
  resetLevelLives(5);
  startLevelTimer(5);

  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = false;
  movementKeys.clear();
  levelFivePlayer.classList.remove("is-moving");
  resetLevelFiveCameras();
  if (levelFiveLaserTimer !== null) {
    window.clearTimeout(levelFiveLaserTimer);
    levelFiveLaserTimer = null;
  }
  levelFivePlayer.classList.remove("level-five-laser-hit");
  levelFiveRoom.classList.remove("level-five-laser-active");
  if (levelFiveLaserWarning) levelFiveLaserWarning.hidden = true;
  resetLevelFivePlayer();
  if (levelFiveStatusText) levelFiveStatusText.textContent = "CONTROL CORE // OFFLINE";
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function completeLevelFour() {
  if (levelFourCompleted) return;
  playLevelComplete();
  levelFourCompleted = true;
  stopLevelTimer();
  activeCompletedLevel = 4;
  movementKeys.clear();
  levelFourPlayer.classList.remove("is-moving");
  const elapsedMilliseconds = Date.now() - levelFourStartTime;
  const score = finalizeLevelScore(elapsedMilliseconds);
  victoryTitle.innerHTML = "LEVEL 4 <span>COMPLETED!</span>";
  victoryMessage.textContent = "The laser grid and all security cameras have been secured.";
  completionTime.textContent = formatCompletionTime(elapsedMilliseconds);
  unlockLevelFive();
  try {
    localStorage.setItem("cameraHackerLevel4Completion", JSON.stringify({
      timeMilliseconds: elapsedMilliseconds,
      score,
      laserHits: levelFourLaserHits
    }));
  } catch (error) {
    // Completion remains valid even when storage is unavailable.
  }
  if (levelCompleteDialog && !levelCompleteDialog.open) levelCompleteDialog.showModal();
}

function enterLevelFour() {
  if (getSavedUnlockedLevel() < 4) {
    stopLevelTimer();
    levelMessage.textContent = "COMPLETE LEVEL 3 TO UNLOCK LEVEL 4";
    return;
  }
  resetLevelLives(4);
  startLevelTimer(4);

  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = false;
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  levelFourCollisionLocked = false;
  levelFourLaserHits = 0;
  resetLevelFourCameras();
  if (levelFourWarningTimer !== null) {
    window.clearTimeout(levelFourWarningTimer);
    levelFourWarningTimer = null;
  }
  levelFourRoom.classList.remove("laser-warning-active");
  levelFourPlayer.classList.remove("laser-hit");
  if (levelFourWarning) levelFourWarning.hidden = true;
  levelFourPlayer.classList.remove("is-moving");
  resetLevelFourPlayer();
  levelFourStatus.classList.remove("detected");
  levelFourStatusText.textContent = "SECURITY GRID // SAFE";
  updateLevelFourDetection();
  updateLevelFourHackInterface();
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function enterLevelThree() {
  if (getSavedUnlockedLevel() < 3) {
    stopLevelTimer();
    levelMessage.textContent = "COMPLETE LEVEL 2 TO UNLOCK LEVEL 3";
    return;
  }
  resetLevelLives(3);
  startLevelTimer(3);

  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = false;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  levelThreePlayer.classList.remove("is-moving");
  resetLevelThreeCameras();
  resetLevelThreePlayer();
  levelThreeStartTime = Date.now();
  updateLevelThreeCameraDetection();
  updateLevelThreeHackInterface();
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function enterLevelTwo() {
  if (getSavedUnlockedLevel() < 2) {
    stopLevelTimer();
    levelMessage.textContent = "COMPLETE LEVEL 1 TO UNLOCK LEVEL 2";
    return;
  }
  resetLevelLives(2);
  startLevelTimer(2);

  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = false;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  levelTwoPlayer.classList.remove("is-moving");
  levelTwoCollisionLocked = false;
  levelTwoCompleted = false;
  levelTwoCollisionAttempts = 0;
  setLevelTwoCollisionWarning(false);
  resetLevelTwoCameras();
  resetLevelTwoPlayer();
  levelTwoStartTime = Date.now();
  updateLevelTwoCameraDetection();
  previousFrameTime = null;

  if (movementFrame === null) {
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
  }
}

function updatePlayerMovement(timestamp) {
  if (gamePaused) {
    previousFrameTime = null;
    movementFrame = window.requestAnimationFrame(updatePlayerMovement);
    return;
  }
  updatePauseButtonVisibility();
  if (
    (trainingScreen.hidden && levelTwoScreen.hidden && levelThreeScreen.hidden && levelFourScreen.hidden && levelFiveScreen.hidden)
    || (!trainingScreen.hidden && levelCompleted)
    || (!levelTwoScreen.hidden && levelTwoCompleted)
    || (!levelThreeScreen.hidden && levelThreeCompleted)
    || (!levelFourScreen.hidden && levelFourCompleted)
    || (!levelFiveScreen.hidden && levelFiveCompleted)
  ) {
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
    const speed = !trainingScreen.hidden
      ? levelMovementSpeeds[1]
      : !levelTwoScreen.hidden
        ? levelMovementSpeeds[2]
        : !levelThreeScreen.hidden
          ? levelMovementSpeeds[3]
          : !levelFourScreen.hidden
            ? levelMovementSpeeds[4]
            : levelMovementSpeeds[5];
    if (!levelFiveScreen.hidden) {
      const previousX = levelFivePlayerX;
      const previousY = levelFivePlayerY;
      levelFivePlayerX += (horizontal / diagonalLength) * speed * elapsed;
      clampLevelFivePlayer();
      if (hasLevelFiveObstacleCollision()) levelFivePlayerX = previousX;
      levelFivePlayerY += (vertical / diagonalLength) * speed * elapsed;
      clampLevelFivePlayer();
      if (hasLevelFiveObstacleCollision()) levelFivePlayerY = previousY;
      clampLevelFivePlayer();
      levelFivePlayer.classList.add("is-moving");
      if (hasLevelFiveLaserCollision()) resetLevelFiveAfterLaser();
    } else if (!levelFourScreen.hidden) {
      const previousX = levelFourPlayerX;
      const previousY = levelFourPlayerY;
      levelFourPlayerX += (horizontal / diagonalLength) * speed * elapsed;
      clampLevelFourPlayer();
      if (hasLevelFourObstacleCollision()) levelFourPlayerX = previousX;
      levelFourPlayerY += (vertical / diagonalLength) * speed * elapsed;
      clampLevelFourPlayer();
      if (hasLevelFourObstacleCollision()) levelFourPlayerY = previousY;
      clampLevelFourPlayer();
      levelFourPlayer.classList.add("is-moving");
      if (hasLevelFourLaserCollision()) resetLevelFourAfterLaser();
    } else if (!levelThreeScreen.hidden) {
      const previousX = levelThreePlayerX;
      const previousY = levelThreePlayerY;

      levelThreePlayerX += (horizontal / diagonalLength) * speed * elapsed;
      clampLevelThreePlayer();
      if (hasLevelThreeObstacleCollision()) {
        levelThreePlayerX = previousX;
      }

      levelThreePlayerY += (vertical / diagonalLength) * speed * elapsed;
      clampLevelThreePlayer();
      if (hasLevelThreeObstacleCollision()) {
        levelThreePlayerY = previousY;
      }

      clampLevelThreePlayer();
      levelThreePlayer.classList.add("is-moving");
    } else if (!levelTwoScreen.hidden) {
      levelTwoPlayerX += (horizontal / diagonalLength) * speed * elapsed;
      levelTwoPlayerY += (vertical / diagonalLength) * speed * elapsed;
      levelTwoPlayer.classList.add("is-moving");
      clampLevelTwoPlayer();
      if (hasLevelTwoBlockerCollision()) {
        resetLevelTwoAfterCollision();
      }
    } else {
      playerX += (horizontal / diagonalLength) * speed * elapsed;
      playerY += (vertical / diagonalLength) * speed * elapsed;
      player.classList.add("is-moving");
      clampPlayerPosition();
    }
  } else {
    if (!levelFiveScreen.hidden) {
      levelFivePlayer.classList.remove("is-moving");
    } else if (!levelFourScreen.hidden) {
      levelFourPlayer.classList.remove("is-moving");
    } else if (!levelThreeScreen.hidden) {
      levelThreePlayer.classList.remove("is-moving");
    } else if (!levelTwoScreen.hidden) {
      levelTwoPlayer.classList.remove("is-moving");
    } else {
      player.classList.remove("is-moving");
    }
  }

  if (!trainingScreen.hidden) {
    updateCameraDetection();
    updateHackInterface();
  } else if (!levelTwoScreen.hidden) {
    if (hasLevelTwoBlockerCollision()) {
      resetLevelTwoAfterCollision();
    }
    updateLevelTwoCameraDetection();
    updateLevelTwoHackInterface();
  } else if (!levelThreeScreen.hidden) {
    updateLevelThreeCameraDetection();
    updateLevelThreeHackInterface();
  } else if (!levelFiveScreen.hidden) {
    levelFivePlayer.classList.toggle("is-moving", movementKeys.size > 0);
    if (hasLevelFiveLaserCollision()) resetLevelFiveAfterLaser();
    updateLevelFiveDetection();
    updateLevelFiveHackInterface();
  } else if (!levelFourScreen.hidden) {
    if (hasLevelFourLaserCollision()) resetLevelFourAfterLaser();
    updateLevelFourDetection();
    updateLevelFourHackInterface();
  }
  movementFrame = window.requestAnimationFrame(updatePlayerMovement);
}

startButton.addEventListener("click", () => {
  homeScreen.hidden = true;
  levelScreen.hidden = false;
  levelMessage.textContent = "";
});

function showHome() {
  gamePaused = false;
  document.body.classList.remove("game-paused");
  if (pauseDialog && pauseDialog.open) pauseDialog.close();
  clearCameraEscapeCountdown();
  stopLevelTimer();
  cancelCameraHack();
  cancelLevelTwoCameraHack();
  cancelLevelThreeCameraHack();
  cancelLevelFourCameraHack();
  cancelLevelFiveCameraHack();
  levelScreen.hidden = true;
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  levelTwoCollisionLocked = false;
  if (levelTwoCollisionTimer !== null) {
    window.clearTimeout(levelTwoCollisionTimer);
    levelTwoCollisionTimer = null;
  }
  setLevelTwoCollisionWarning(false);
  if (levelCompleteDialog && levelCompleteDialog.open) levelCompleteDialog.close();
  if (gameOverDialog && gameOverDialog.open) gameOverDialog.close();
  if (finalVictoryDialog && finalVictoryDialog.open) finalVictoryDialog.close();
  homeScreen.hidden = false;
  levelOneButton.classList.remove("level-selected");
  levelMessage.textContent = "";
  gameMessage.textContent = "";
}

const homeWordmark = document.querySelector(".home-screen .wordmark");
if (homeWordmark) {
  homeWordmark.addEventListener("click", (event) => {
    event.preventDefault();
    showHome();
  });
}

backHomeButton.addEventListener("click", showHome);
levelHomeWordmark.addEventListener("click", showHome);

levelOneButton.addEventListener("click", () => {
  levelOneButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 1 — TRAINING ROOM SELECTED";
  enterTrainingRoom();
});

replayLevelButton.addEventListener("click", () => {
  if (levelCompleteDialog && levelCompleteDialog.open) levelCompleteDialog.close();
  if (activeCompletedLevel === 2) {
    enterLevelTwo();
  } else if (activeCompletedLevel === 3) {
    enterLevelThree();
  } else if (activeCompletedLevel === 4) {
    enterLevelFour();
  } else if (activeCompletedLevel === 5) {
    enterLevelFive();
  } else {
    enterTrainingRoom();
  }
});

nextLevelButton.addEventListener("click", () => {
  if (levelCompleteDialog && levelCompleteDialog.open) levelCompleteDialog.close();
  if (activeCompletedLevel === 2) {
    unlockLevelThree();
    enterLevelThree();
  } else if (activeCompletedLevel === 3) {
    unlockLevelFour();
    enterLevelFour();
  } else if (activeCompletedLevel === 4) {
    unlockLevelFive();
    enterLevelFive();
  } else if (activeCompletedLevel === 5) {
    enterLevelFive();
  } else {
    unlockLevelTwo();
    enterLevelTwo();
  }
});

levelTwoButton.addEventListener("click", () => {
  if (levelTwoButton.disabled) return;
  levelTwoButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 2 — MOVING BLOCKERS UNLOCKED";
  enterLevelTwo();
});

levelThreeButton.addEventListener("click", () => {
  if (levelThreeButton.disabled) return;
  levelThreeButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 3 — MULTIPLE CAMERAS UNLOCKED";
  enterLevelThree();
});

levelFourButton.addEventListener("click", () => {
  if (levelFourButton.disabled) return;
  levelFourButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 4 - LASER SECURITY UNLOCKED";
  enterLevelFour();
});

levelFiveButton.addEventListener("click", () => {
  if (levelFiveButton.disabled) return;
  levelFiveButton.classList.add("level-selected");
  levelMessage.textContent = "LEVEL 5 — FINAL MISSION UNLOCKED";
  enterLevelFive();
});

backMenuButton.addEventListener("click", () => {
  clearCameraEscapeCountdown();
  stopLevelTimer();
  cancelCameraHack();
  if (levelCompleteDialog && levelCompleteDialog.open) levelCompleteDialog.close();
  trainingScreen.hidden = true;
  movementKeys.clear();
  levelScreen.hidden = false;
});

levelTwoBackButton.addEventListener("click", () => {
  clearCameraEscapeCountdown();
  stopLevelTimer();
  cancelLevelTwoCameraHack();
  levelTwoScreen.hidden = true;
  movementKeys.clear();
  levelTwoPlayer.classList.remove("is-moving");
  levelTwoCollisionLocked = false;
  if (levelTwoCollisionTimer !== null) {
    window.clearTimeout(levelTwoCollisionTimer);
    levelTwoCollisionTimer = null;
  }
  setLevelTwoCollisionWarning(false);
  levelScreen.hidden = false;
});

levelThreeBackButton.addEventListener("click", () => {
  clearCameraEscapeCountdown();
  stopLevelTimer();
  cancelLevelThreeCameraHack();
  levelThreeScreen.hidden = true;
  movementKeys.clear();
  levelThreePlayer.classList.remove("is-moving");
  levelScreen.hidden = false;
});

levelFourBackButton.addEventListener("click", () => {
  clearCameraEscapeCountdown();
  stopLevelTimer();
  cancelLevelFourCameraHack();
  levelFourScreen.hidden = true;
  movementKeys.clear();
  levelFourPlayer.classList.remove("is-moving");
  levelScreen.hidden = false;
});

levelFiveBackButton.addEventListener("click", () => {
  clearCameraEscapeCountdown();
  stopLevelTimer();
  levelFiveScreen.hidden = true;
  movementKeys.clear();
  cancelLevelFiveCameraHack();
  if (levelFiveLaserTimer !== null) {
    window.clearTimeout(levelFiveLaserTimer);
    levelFiveLaserTimer = null;
  }
  levelFiveCollisionLocked = false;
  levelFiveRoom.classList.remove("level-five-laser-active");
  levelFivePlayer.classList.remove("level-five-laser-hit");
  if (levelFiveLaserWarning) levelFiveLaserWarning.hidden = true;
  levelFivePlayer.classList.remove("is-moving");
  levelScreen.hidden = false;
});

window.addEventListener("keydown", (event) => {
  const modalOpen = [howToPlayDialog, settingsDialog, gameOverDialog, levelCompleteDialog, finalVictoryDialog]
    .some((dialog) => dialog && dialog.open);
  if (modalOpen) return;

  if (event.code === "Escape" && !event.repeat) {
    event.preventDefault();
    if (gamePaused) resumeGameplay();
    else if (
      !trainingScreen.hidden
      || !levelTwoScreen.hidden
      || !levelThreeScreen.hidden
      || !levelFourScreen.hidden
      || !levelFiveScreen.hidden
    ) pauseGameplay();
    return;
  }

  if (gamePaused) return;
  if (
    (!trainingScreen.hidden || !levelTwoScreen.hidden || !levelThreeScreen.hidden || !levelFourScreen.hidden || !levelFiveScreen.hidden)
    && movementKeyCodes.has(event.code)
  ) {
    event.preventDefault();
    movementKeys.add(event.code);
  }

  if (!trainingScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startCameraHack();
  }
  if (!levelTwoScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startLevelTwoCameraHack();
  }
  if (!levelThreeScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startLevelThreeCameraHack();
  }
  if (!levelFourScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startLevelFourCameraHack();
  }
  if (!levelFiveScreen.hidden && event.code === "KeyE" && !event.repeat) {
    event.preventDefault();
    startLevelFiveCameraHack();
  }
});

window.addEventListener("keyup", (event) => {
  movementKeys.delete(event.code);
});

window.addEventListener("blur", () => {
  movementKeys.clear();
  if (player) player.classList.remove("is-moving");
  if (levelTwoPlayer) levelTwoPlayer.classList.remove("is-moving");
  if (levelThreePlayer) levelThreePlayer.classList.remove("is-moving");
  if (levelFourPlayer) levelFourPlayer.classList.remove("is-moving");
  if (levelFivePlayer) levelFivePlayer.classList.remove("is-moving");
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseGameplay();
  }
});

window.addEventListener("resize", () => {
  clampPlayerPosition();
  clampLevelTwoPlayer();
  clampLevelThreePlayer();
  clampLevelFourPlayer();
  clampLevelFivePlayer();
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

retryLevelButton.addEventListener("click", () => {
  if (gameOverDialog && gameOverDialog.open) gameOverDialog.close();
  gamePaused = false;
  document.body.classList.remove("game-paused");
  clearCameraEscapeCountdown();
  stopLevelTimer();
  if (activeLifeLevel === 2) enterLevelTwo();
  else if (activeLifeLevel === 3) enterLevelThree();
  else if (activeLifeLevel === 4) enterLevelFour();
  else if (activeLifeLevel === 5) enterLevelFive();
  else enterTrainingRoom();
});

if (gameOverMainMenuButton) {
  gameOverMainMenuButton.addEventListener("click", () => {
    if (gameOverDialog && gameOverDialog.open) gameOverDialog.close();
    showHome();
  });
}

if (gameOverDialog) {
  gameOverDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
  });
}

if (replayAllButton) {
  replayAllButton.addEventListener("click", () => {
    if (finalVictoryDialog && finalVictoryDialog.open) finalVictoryDialog.close();
    enterTrainingRoom();
  });
}

if (finalMainMenuButton) {
  finalMainMenuButton.addEventListener("click", () => {
    if (finalVictoryDialog && finalVictoryDialog.open) finalVictoryDialog.close();
    showHome();
  });
}

if (finalVictoryDialog) {
  finalVictoryDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
  });
}

const pauseButton = document.querySelector("#pause-button");
const pauseDialog = document.querySelector("#pause-dialog");
const resumeButton = document.querySelector("#resume-button");
const restartButton = document.querySelector("#restart-button");
const pauseMainMenuButton = document.querySelector("#pause-main-menu-button");

function updatePauseButtonVisibility() {
  if (!pauseButton) return;
  const modalOpen = (levelCompleteDialog && levelCompleteDialog.open)
    || (gameOverDialog && gameOverDialog.open)
    || (finalVictoryDialog && finalVictoryDialog.open)
    || (pauseDialog && pauseDialog.open);
  pauseButton.hidden = !(
    (
      !trainingScreen.hidden
      || !levelTwoScreen.hidden
      || !levelThreeScreen.hidden
      || !levelFourScreen.hidden
      || !levelFiveScreen.hidden
    ) && !modalOpen
  );
}

function goToLevelMenuFromPause() {
  gamePaused = false;
  document.body.classList.remove("game-paused");
  stopLevelTimer();
  clearCameraEscapeCountdown();
  movementKeys.clear();
  cancelCameraHack();
  cancelLevelTwoCameraHack();
  cancelLevelThreeCameraHack();
  cancelLevelFourCameraHack();
  cancelLevelFiveCameraHack();
  if (pauseDialog && pauseDialog.open) pauseDialog.close();
  trainingScreen.hidden = true;
  levelTwoScreen.hidden = true;
  levelThreeScreen.hidden = true;
  levelFourScreen.hidden = true;
  levelFiveScreen.hidden = true;
  levelScreen.hidden = false;
  updatePauseButtonVisibility();
}

if (pauseButton) pauseButton.addEventListener("click", pauseGameplay);
if (resumeButton) resumeButton.addEventListener("click", resumeGameplay);
if (restartButton) {
  restartButton.addEventListener("click", () => {
    if (pauseDialog && pauseDialog.open) pauseDialog.close();
    gamePaused = false;
    document.body.classList.remove("game-paused");
    if (activeLifeLevel === 2) enterLevelTwo();
    else if (activeLifeLevel === 3) enterLevelThree();
    else if (activeLifeLevel === 4) enterLevelFour();
    else if (activeLifeLevel === 5) enterLevelFive();
    else enterTrainingRoom();
  });
}
if (pauseMainMenuButton) pauseMainMenuButton.addEventListener("click", goToLevelMenuFromPause);

const musicToggle = document.querySelector("#music-toggle");
const soundToggle = document.querySelector("#sound-toggle");
const settingsButton = document.querySelector("#settings-button");
const settingsDialog = document.querySelector("#settings-dialog");
const settingsBackButton = document.querySelector("#settings-back-button");
const musicVolumeInput = document.querySelector("#music-volume");
const soundVolumeInput = document.querySelector("#sound-volume");
const musicVolumeValue = document.querySelector("#music-volume-value");
const soundVolumeValue = document.querySelector("#sound-volume-value");
const settingsMusicToggle = document.querySelector("#settings-music-toggle");
const settingsSoundToggle = document.querySelector("#settings-sound-toggle");
const fullscreenToggle = document.querySelector("#fullscreen-toggle");
const fullscreenState = document.querySelector("#fullscreen-state");

function syncSettingsControls() {
  if (musicVolumeInput) {
    musicVolumeInput.value = String(musicVolume);
  }
  if (soundVolumeInput) {
    soundVolumeInput.value = String(soundVolume);
  }
  if (musicVolumeValue) musicVolumeValue.textContent = `${musicVolume}%`;
  if (soundVolumeValue) soundVolumeValue.textContent = `${soundVolume}%`;
  updateAudioControls();
  updateFullscreenControl();
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch (error) {
    // The setting remains valid for the current session.
  }
}

function updateFullscreenControl() {
  const isFullscreen = Boolean(document.fullscreenElement);
  if (fullscreenToggle) {
    fullscreenToggle.setAttribute("aria-pressed", String(isFullscreen));
  }
  if (fullscreenState) {
    fullscreenState.textContent = isFullscreen ? "ON" : "OFF";
  }
}

if (musicToggle) {
  musicToggle.addEventListener("click", () => {
    getAudioContext();
    musicEnabled = !musicEnabled;
    try { localStorage.setItem("cameraHackerMusicEnabled", String(musicEnabled)); } catch (error) {}
    if (musicEnabled) startAmbientMusic();
    else stopAmbientMusic();
    updateAudioControls();
  });
}

if (soundToggle) {
  soundToggle.addEventListener("click", () => {
    getAudioContext();
    soundEnabled = !soundEnabled;
    try { localStorage.setItem("cameraHackerSoundEnabled", String(soundEnabled)); } catch (error) {}
    updateAudioControls();
  });
}

if (settingsButton && settingsDialog) {
  settingsButton.addEventListener("click", () => {
    syncSettingsControls();
    settingsDialog.showModal();
  });
}

if (settingsBackButton && settingsDialog) {
  settingsBackButton.addEventListener("click", () => settingsDialog.close());
}

if (settingsDialog) {
  settingsDialog.addEventListener("click", (event) => {
    if (event.target === settingsDialog) settingsDialog.close();
  });
}

if (musicVolumeInput) {
  musicVolumeInput.addEventListener("input", () => {
    musicVolume = Math.min(100, Math.max(0, Number(musicVolumeInput.value) || 0));
    if (musicVolumeValue) musicVolumeValue.textContent = `${musicVolume}%`;
    saveSetting("cameraHackerMusicVolume", musicVolume);
    getAudioContext();
    setAudioVolumes();
  });
}

if (soundVolumeInput) {
  soundVolumeInput.addEventListener("input", () => {
    soundVolume = Math.min(100, Math.max(0, Number(soundVolumeInput.value) || 0));
    if (soundVolumeValue) soundVolumeValue.textContent = `${soundVolume}%`;
    saveSetting("cameraHackerSoundVolume", soundVolume);
    getAudioContext();
    setAudioVolumes();
  });
}

if (settingsMusicToggle) {
  settingsMusicToggle.addEventListener("click", () => {
    getAudioContext();
    musicEnabled = !musicEnabled;
    saveSetting("cameraHackerMusicEnabled", musicEnabled);
    if (musicEnabled) startAmbientMusic();
    else stopAmbientMusic();
    updateAudioControls();
  });
}

if (settingsSoundToggle) {
  settingsSoundToggle.addEventListener("click", () => {
    getAudioContext();
    soundEnabled = !soundEnabled;
    saveSetting("cameraHackerSoundEnabled", soundEnabled);
    updateAudioControls();
  });
}

if (fullscreenToggle) {
  fullscreenToggle.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
        saveSetting("cameraHackerFullscreen", false);
      } else {
        await document.documentElement.requestFullscreen();
        saveSetting("cameraHackerFullscreen", true);
      }
    } catch (error) {
      // Fullscreen availability depends on browser and user gesture.
      updateFullscreenControl();
    }
  });
}

document.addEventListener("fullscreenchange", updateFullscreenControl);

document.addEventListener("click", (event) => {
  if (event.target.closest("button") && event.target.closest("button") !== musicToggle && event.target.closest("button") !== soundToggle) {
    playButtonClick();
  }
});

["pointerdown", "keydown"].forEach((eventName) => {
  window.addEventListener(eventName, () => {
    getAudioContext();
    if (musicEnabled) startAmbientMusic();
  }, { once: true });
});

updateAudioControls();
if (musicEnabled) {
  window.addEventListener("load", () => {
    // Browsers permit ambient playback only after a gesture; the first interaction starts it.
  }, { once: true });
}

applySavedProgress();
