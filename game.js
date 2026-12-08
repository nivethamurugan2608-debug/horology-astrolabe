(() => {
  "use strict";

  const GAME_STATE = {
    TITLE: "title",
    ACTIVE_LEVEL: "active_level",
    PAUSED: "paused",
    LEVEL_COMPLETE: "level_complete",
    GAME_OVER: "game_over",
    VICTORY: "victory",
  };

  const ENTITY_KIND = {
    STARLIGHT_BEARING: "starlight_bearing",
    CINDER: "cinder",
  };

  const LEVELS = [
    {
      level: 1,
      name: "First Watch",
      ringCount: 2,
      dawnDuration: 45,
      tolerance: 0.2,
      waterSpeed: 0.65,
      waterTorque: 0.08,
      spawnInterval: 1.85,
      cinderRatio: 0.45,
    },
    {
      level: 2,
      name: "Tidal Surge",
      ringCount: 3,
      dawnDuration: 55,
      tolerance: 0.17,
      waterSpeed: 0.9,
      waterTorque: 0.14,
      spawnInterval: 1.55,
      cinderRatio: 0.55,
    },
    {
      level: 3,
      name: "Meridian Drift",
      ringCount: 3,
      dawnDuration: 60,
      tolerance: 0.15,
      waterSpeed: 1.15,
      waterTorque: 0.2,
      spawnInterval: 1.32,
      cinderRatio: 0.62,
    },
    {
      level: 4,
      name: "Eclipse Tide",
      ringCount: 4,
      dawnDuration: 70,
      tolerance: 0.135,
      waterSpeed: 1.35,
      waterTorque: 0.25,
      spawnInterval: 1.15,
      cinderRatio: 0.68,
    },
    {
      level: 5,
      name: "The Last Bearing",
      ringCount: 4,
      dawnDuration: 75,
      tolerance: 0.12,
      waterSpeed: 1.6,
      waterTorque: 0.31,
      spawnInterval: 0.98,
      cinderRatio: 0.72,
    },
  ];

  const STORAGE_KEY_BEST = "the_last_bearing_best_score_v2";
  const MAX_INTEGRITY = 5;
  const LOCK_DWELL_SECONDS = 0.42;
  const TAU = Math.PI * 2;

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const dom = {
    hudLevel: document.getElementById("hudLevel"),
    hudDawn: document.getElementById("hudDawn"),
    hudAligned: document.getElementById("hudAligned"),
    hudScore: document.getElementById("hudScore"),
    hudBest: document.getElementById("hudBest"),
    hudSeals: document.getElementById("hudSeals"),
    btnPulse: document.getElementById("btnPulse"),
    pulseFill: document.getElementById("pulseFill"),
    pulseText: document.getElementById("pulseText"),
    btnMute: document.getElementById("btnMute"),
    btnPause: document.getElementById("btnPause"),
    startOverlay: document.getElementById("startOverlay"),
    pauseOverlay: document.getElementById("pauseOverlay"),
    levelCompleteOverlay: document.getElementById("levelCompleteOverlay"),
    gameOverOverlay: document.getElementById("gameOverOverlay"),
    victoryOverlay: document.getElementById("victoryOverlay"),
    btnStart: document.getElementById("btnStart"),
    btnResume: document.getElementById("btnResume"),
    btnRestartFromPause: document.getElementById("btnRestartFromPause"),
    btnNextLevel: document.getElementById("btnNextLevel"),
    btnRestartFromLevel: document.getElementById("btnRestartFromLevel"),
    btnRestart: document.getElementById("btnRestart"),
    btnPlayAgain: document.getElementById("btnPlayAgain"),
    levelCompleteEyebrow: document.getElementById("levelCompleteEyebrow"),
    levelCompleteTitle: document.getElementById("levelCompleteTitle"),
    levelCompleteSubtitle: document.getElementById("levelCompleteSubtitle"),
    levelCompleteTimeLeft: document.getElementById("levelCompleteTimeLeft"),
    levelCompleteBonus: document.getElementById("levelCompleteBonus"),
    levelCompleteElapsed: document.getElementById("levelCompleteElapsed"),
    levelCompleteScore: document.getElementById("levelCompleteScore"),
    gameOverTitle: document.getElementById("gameOverTitle"),
    gameOverReason: document.getElementById("gameOverReason"),
    finalLevel: document.getElementById("finalLevel"),
    finalScore: document.getElementById("finalScore"),
    finalElapsed: document.getElementById("finalElapsed"),
    finalBest: document.getElementById("finalBest"),
    victoryScore: document.getElementById("victoryScore"),
    victoryBest: document.getElementById("victoryBest"),
    victoryElapsed: document.getElementById("victoryElapsed"),
    victorySeals: document.getElementById("victorySeals"),
  };

  const layout = {
    width: 0,
    height: 0,
    dpr: 1,
    centerX: 0,
    centerY: 0,
    dialRadius: 240,
    hubRadius: 34,
    ringRadii: [],
  };

  const state = {
    mode: GAME_STATE.TITLE,
    currentLevel: 1,
    elapsedTime: 0,
    totalElapsedTime: 0,
    timeUntilDawn: LEVELS[0].dawnDuration,
    dawnDuration: LEVELS[0].dawnDuration,
    waterPhase: 0,
    ringAngles: [],
    targetBearings: [],
    alignmentState: {
      tolerance: LEVELS[0].tolerance,
      rings: [],
      alignedCount: 0,
      lockedCount: 0,
      allAligned: false,
    },
    springPositions: [],
    collisionCooldowns: {
      damage: 0,
      pulse: 0,
      ringBump: [],
    },
    score: 0,
    bestScore: loadBestScore(),
    integrity: MAX_INTEGRITY,
    activeRingIndex: 0,
    pulseCharge: 35,
    pulseWave: null,
    calmTimer: 0,
    spawnTimer: 1.0,
    outerRingAngle: 0,
    hubSpinAngle: 0,
    screenShake: 0,
    flashAlpha: 0,
    flashColor: "#f2cf7e",
    muted: false,
    keys: {
      left: false,
      right: false,
    },
    pointer: {
      isDown: false,
      pointerId: null,
      lastAngle: 0,
    },
    entities: [],
    particles: [],
    floatingTexts: [],
    stars: [],
  };

  let audioCtx = null;
  let lastTimestamp = 0;

  /* -------------------- Initialization & Persistence -------------------- */

  function loadBestScore() {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_BEST));
      return Number.isFinite(saved) && saved > 0 ? Math.floor(saved) : 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(STORAGE_KEY_BEST, String(Math.floor(value)));
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }

  function createStarfield(count) {
    const stars = [];
    for (let i = 0; i < count; i += 1) {
      stars.push({
        xNorm: Math.random(),
        yNorm: Math.random(),
        size: 0.6 + Math.random() * 1.6,
        alpha: 0.25 + Math.random() * 0.65,
        twinkleSpeed: 0.8 + Math.random() * 2.2,
        phase: Math.random() * TAU,
      });
    }
    return stars;
  }

  function buildSealPips() {
    dom.hudSeals.innerHTML = "";
    for (let i = 0; i < MAX_INTEGRITY; i += 1) {
      const pip = document.createElement("span");
      pip.className = "seal-pip";
      dom.hudSeals.appendChild(pip);
    }
  }

  function computeRingRadii(ringCount) {
    const minRadius = layout.hubRadius * 1.85;
    const maxRadius = layout.dialRadius * 0.84;
    const radii = [];
    if (ringCount <= 1) {
      radii.push((minRadius + maxRadius) * 0.5);
      return radii;
    }
    const step = (maxRadius - minRadius) / (ringCount - 1);
    for (let i = 0; i < ringCount; i += 1) {
      radii.push(maxRadius - i * step);
    }
    return radii;
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(320, Math.floor(rect.width || window.innerWidth));
    const height = Math.max(320, Math.floor(rect.height || window.innerHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);

    layout.width = width;
    layout.height = height;
    layout.dpr = dpr;

    const isCompact = width <= 700;
    const topHudClearance = isCompact ? 88 : 64;
    const bottomMargin = isCompact ? 18 : 22;
    const usableHeight = Math.max(220, height - topHudClearance - bottomMargin);
    const usableWidth = Math.max(220, width - 24);

    layout.centerX = width * 0.5;
    layout.centerY = topHudClearance + usableHeight * 0.5;
    layout.dialRadius = Math.min(usableWidth, usableHeight) * 0.455;
    layout.hubRadius = layout.dialRadius * 0.145;

    const cfg = getLevelConfig(state.currentLevel);
    layout.ringRadii = computeRingRadii(cfg.ringCount);
  }

  function getLevelConfig(levelNumber) {
    const index = Math.max(0, Math.min(LEVELS.length - 1, levelNumber - 1));
    return LEVELS[index];
  }

  /* -------------------- Procedural Web Audio -------------------- */

  function ensureAudioContext() {
    if (state.muted) return null;
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return null;
      audioCtx = new AudioContextCtor();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freqStart, freqEnd, duration, type, volume) {
    const ac = ensureAudioContext();
    if (!ac || state.muted) return;

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSound(effect) {
    if (state.muted) return;
    switch (effect) {
      case "ring_lock":
        playTone(540, 1080, 0.22, "triangle", 0.1);
        break;
      case "bearing_collect":
        playTone(680, 1020, 0.16, "sine", 0.09);
        break;
      case "deflect":
        playTone(280, 180, 0.09, "square", 0.045);
        break;
      case "spring_bump":
        playTone(210, 130, 0.14, "triangle", 0.08);
        break;
      case "damage":
        playTone(170, 62, 0.28, "sawtooth", 0.11);
        break;
      case "pulse":
        playTone(330, 660, 0.3, "sine", 0.1);
        playTone(495, 990, 0.34, "triangle", 0.075);
        break;
      case "level_complete":
        playTone(523, 784, 0.24, "triangle", 0.1);
        playTone(784, 1046, 0.34, "sine", 0.09);
        break;
      case "victory":
        playTone(523, 1046, 0.42, "triangle", 0.11);
        playTone(659, 1318, 0.5, "sine", 0.09);
        break;
      case "game_over":
        playTone(240, 58, 0.55, "sawtooth", 0.12);
        break;
      default:
        break;
    }
  }

  /* -------------------- Math & Formatting Helpers -------------------- */

  function normalizeAngle(angle) {
    let a = angle % TAU;
    if (a > Math.PI) a -= TAU;
    if (a < -Math.PI) a += TAU;
    return a;
  }

  function angleDiff(a, b) {
    return Math.abs(normalizeAngle(a - b));
  }

  function formatCountdown(seconds) {
    const clamped = Math.max(0, Math.ceil(seconds));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  /* -------------------- State Transitions & Level Setup -------------------- */

  function isGameplayInputActive() {
    return state.mode === GAME_STATE.ACTIVE_LEVEL;
  }

  function stopLevelInput() {
    state.keys.left = false;
    state.keys.right = false;
    state.pointer.isDown = false;
    state.pointer.pointerId = null;
  }

  function transitionToState(nextMode) {
    state.mode = nextMode;
    if (nextMode !== GAME_STATE.ACTIVE_LEVEL) {
      stopLevelInput();
    }
    updateOverlayVisibility();
    syncHUD();
  }

  function setupLevel(levelNumber) {
    const cfg = getLevelConfig(levelNumber);
    state.currentLevel = cfg.level;
    state.elapsedTime = 0;
    state.timeUntilDawn = cfg.dawnDuration;
    state.dawnDuration = cfg.dawnDuration;
    state.waterPhase = 0;
    state.calmTimer = 0;
    state.pulseWave = null;
    state.spawnTimer = 0.85;
    state.activeRingIndex = 0;
    state.entities = [];
    state.particles = [];
    state.floatingTexts = [];
    state.screenShake = 0;
    state.flashAlpha = 0;

    state.ringAngles = [];
    state.targetBearings = [];
    state.springPositions = [];
    state.collisionCooldowns = {
      damage: 0,
      pulse: 0,
      ringBump: [],
    };
    state.alignmentState = {
      tolerance: cfg.tolerance,
      rings: [],
      alignedCount: 0,
      lockedCount: 0,
      allAligned: false,
    };

    for (let i = 0; i < cfg.ringCount; i += 1) {
      const target = normalizeAngle(-Math.PI / 2 + (i * TAU) / cfg.ringCount + (Math.random() - 0.5) * 0.65);
      const offsetDirection = i % 2 === 0 ? 1 : -1;
      const startAngle = normalizeAngle(target + offsetDirection * (1.05 + Math.random() * 1.1));

      state.targetBearings.push(target);
      state.ringAngles.push(startAngle);
      state.springPositions.push({
        displacement: 0,
        velocity: 0,
        rest: 0,
      });
      state.collisionCooldowns.ringBump.push(0);
      state.alignmentState.rings.push({
        error: angleDiff(startAngle, target),
        inZone: false,
        dwell: 0,
        locked: false,
      });
    }

    layout.ringRadii = computeRingRadii(cfg.ringCount);
    recomputeAlignmentSummary();
  }

  function startGame() {
    ensureAudioContext();
    state.score = 0;
    state.totalElapsedTime = 0;
    state.integrity = MAX_INTEGRITY;
    state.pulseCharge = 40;
    setupLevel(1);
    transitionToState(GAME_STATE.ACTIVE_LEVEL);
  }

  function restartGame() {
    stopLevelInput();
    startGame();
  }

  function pauseGame() {
    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
    transitionToState(GAME_STATE.PAUSED);
  }

  function resumeGame() {
    if (state.mode !== GAME_STATE.PAUSED) return;
    transitionToState(GAME_STATE.ACTIVE_LEVEL);
  }

  function togglePause() {
    if (state.mode === GAME_STATE.ACTIVE_LEVEL) {
      pauseGame();
    } else if (state.mode === GAME_STATE.PAUSED) {
      resumeGame();
    }
  }

  function completeLevel() {
    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
    stopLevelInput();

    const timeRemaining = Math.max(0, state.timeUntilDawn);
    const dawnBonus = Math.ceil(timeRemaining) * 25;
    state.score += dawnBonus;
    state.totalElapsedTime += state.elapsedTime;

    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      saveBestScore(state.bestScore);
    }

    if (state.currentLevel >= LEVELS.length) {
      triggerVictory();
      return;
    }

    const cfg = getLevelConfig(state.currentLevel);
    dom.levelCompleteEyebrow.textContent = `WATCH ${cfg.level} OF ${LEVELS.length} CALIBRATED`;
    dom.levelCompleteTitle.textContent = `${cfg.name} Complete`;
    dom.levelCompleteSubtitle.textContent = "All astrolabe rings locked before dawn.";
    dom.levelCompleteTimeLeft.textContent = formatCountdown(timeRemaining);
    dom.levelCompleteBonus.textContent = `+${dawnBonus}`;
    dom.levelCompleteElapsed.textContent = `${state.elapsedTime.toFixed(1)}s`;
    dom.levelCompleteScore.textContent = state.score.toLocaleString();

    playSound("level_complete");
    transitionToState(GAME_STATE.LEVEL_COMPLETE);
  }

  function advanceToNextLevel() {
    if (state.mode !== GAME_STATE.LEVEL_COMPLETE) return;
    ensureAudioContext();
    const nextLevel = state.currentLevel + 1;
    if (nextLevel > LEVELS.length) {
      triggerVictory();
      return;
    }
    setupLevel(nextLevel);
    transitionToState(GAME_STATE.ACTIVE_LEVEL);
  }

  function triggerGameOver(reasonText) {
    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
    stopLevelInput();

    state.totalElapsedTime += state.elapsedTime;
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      saveBestScore(state.bestScore);
    }

    dom.gameOverTitle.textContent =
      state.timeUntilDawn <= 0 ? "Dawn Broke Unaligned" : "The Bearing Ceased";
    dom.gameOverReason.textContent = reasonText;
    dom.finalLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
    dom.finalScore.textContent = state.score.toLocaleString();
    dom.finalElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
    dom.finalBest.textContent = state.bestScore.toLocaleString();

    playSound("game_over");
    transitionToState(GAME_STATE.GAME_OVER);
  }

  function triggerVictory() {
    stopLevelInput();
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      saveBestScore(state.bestScore);
    }

    dom.victoryScore.textContent = state.score.toLocaleString();
    dom.victoryBest.textContent = state.bestScore.toLocaleString();
    dom.victoryElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
    dom.victorySeals.textContent = `${state.integrity}/${MAX_INTEGRITY}`;

    playSound("victory");
    transitionToState(GAME_STATE.VICTORY);
  }

  function toggleMute() {
    state.muted = !state.muted;
    dom.btnMute.textContent = state.muted ? "SFX OFF" : "SFX ON";
    if (!state.muted) {
      ensureAudioContext();
      playSound("bearing_collect");
    }
  }

  function updateOverlayVisibility() {
    dom.startOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.TITLE);
    dom.pauseOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.PAUSED);
    dom.levelCompleteOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.LEVEL_COMPLETE);
    dom.gameOverOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.GAME_OVER);
    dom.victoryOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.VICTORY);

    const canPause =
      state.mode === GAME_STATE.ACTIVE_LEVEL || state.mode === GAME_STATE.PAUSED;
    dom.btnPause.disabled = !canPause;
    dom.btnPause.textContent = state.mode === GAME_STATE.PAUSED ? "RESUME" : "PAUSE";
  }

  function syncHUD() {
    const cfg = getLevelConfig(state.currentLevel);
    dom.hudLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
    dom.hudDawn.textContent = formatCountdown(state.timeUntilDawn);
    dom.hudDawn.classList.toggle(
      "dawn-urgent",
      state.mode === GAME_STATE.ACTIVE_LEVEL && state.timeUntilDawn <= 12
    );
    dom.hudAligned.textContent = `${state.alignmentState.lockedCount}/${cfg.ringCount}`;
    dom.hudScore.textContent = state.score.toLocaleString();
    dom.hudBest.textContent = state.bestScore.toLocaleString();

    const pips = dom.hudSeals.children;
    for (let i = 0; i < pips.length; i += 1) {
      pips[i].classList.toggle("broken", i >= state.integrity);
    }

    const chargePct = Math.min(100, Math.floor(state.pulseCharge));
    const pulseReady =
      chargePct >= 100 &&
      state.collisionCooldowns.pulse <= 0 &&
      isGameplayInputActive();

    dom.pulseFill.style.width = `${chargePct}%`;
    dom.pulseText.textContent = pulseReady ? "PULSE READY" : `PULSE ${chargePct}%`;
    dom.btnPulse.disabled = !pulseReady;
    dom.btnPulse.classList.toggle("ready", pulseReady);
  }

  /* -------------------- Input Handling -------------------- */

  function getPointerCoords(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dx = x - layout.centerX;
    const dy = y - layout.centerY;
    return {
      x,
      y,
      dist: Math.hypot(dx, dy),
      angle: Math.atan2(dy, dx),
    };
  }

  function findClosestRingIndex(dist) {
    let bestIndex = 0;
    let bestDelta = Infinity;
    for (let i = 0; i < layout.ringRadii.length; i += 1) {
      const delta = Math.abs(dist - layout.ringRadii[i]);
      if (delta < bestDelta) {
        bestDelta = delta;
        bestIndex = i;
      }
    }
    return bestIndex;
  }

  function selectRing(index) {
    const count = state.ringAngles.length;
    if (count === 0) return;
    state.activeRingIndex = ((index % count) + count) % count;
  }

  function handlePointerDown(event) {
    if (!isGameplayInputActive()) return;
    ensureAudioContext();

    const coords = getPointerCoords(event.clientX, event.clientY);
    if (coords.dist <= layout.hubRadius * 1.15) {
      if (state.pulseCharge >= 100 && state.collisionCooldowns.pulse <= 0) {
        triggerChronoPulse();
      }
      return;
    }

    const chosenRing = findClosestRingIndex(coords.dist);
    selectRing(chosenRing);
    state.pointer.isDown = true;
    state.pointer.pointerId = event.pointerId;
    state.pointer.lastAngle = coords.angle;
  }

  function handlePointerMove(event) {
    if (!isGameplayInputActive()) return;
    if (!state.pointer.isDown || event.pointerId !== state.pointer.pointerId) return;

    const coords = getPointerCoords(event.clientX, event.clientY);
    if (coords.dist < 14) return;

    const delta = normalizeAngle(coords.angle - state.pointer.lastAngle);
    state.pointer.lastAngle = coords.angle;

    const idx = state.activeRingIndex;
    if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
      state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + delta);
    }
  }

  function handlePointerUp(event) {
    if (event.pointerId === state.pointer.pointerId) {
      state.pointer.isDown = false;
      state.pointer.pointerId = null;
    }
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (key === "p" || key === "escape") {
      if (state.mode === GAME_STATE.ACTIVE_LEVEL || state.mode === GAME_STATE.PAUSED) {
        togglePause();
      }
      return;
    }

    if (key === "m") {
      toggleMute();
      return;
    }

    // Stop gameplay input whenever the active level has ended or is paused.
    if (!isGameplayInputActive()) {
      return;
    }

    if (key === "arrowleft" || key === "a") {
      event.preventDefault();
      state.keys.left = true;
    } else if (key === "arrowright" || key === "d") {
      event.preventDefault();
      state.keys.right = true;
    } else if (key === "arrowup" || key === "w") {
      event.preventDefault();
      selectRing(state.activeRingIndex - 1);
    } else if (key === "arrowdown" || key === "s") {
      event.preventDefault();
      selectRing(state.activeRingIndex + 1);
    } else if (key >= "1" && key <= "4") {
      const idx = Number(key) - 1;
      if (idx < state.ringAngles.length) {
        selectRing(idx);
      }
    } else if (key === " " || event.code === "Space") {
      event.preventDefault();
      triggerChronoPulse();
    }
  }

  function handleKeyUp(event) {
    const key = event.key.toLowerCase();
    if (key === "arrowleft" || key === "a") {
      state.keys.left = false;
    } else if (key === "arrowright" || key === "d") {
      state.keys.right = false;
    }
  }

  /* -------------------- Gameplay Simulation -------------------- */

  function triggerChronoPulse() {
    if (!isGameplayInputActive()) return;
    if (state.pulseCharge < 100 || state.collisionCooldowns.pulse > 0) return;

    state.pulseCharge = 0;
    state.collisionCooldowns.pulse = 0.75;
    state.calmTimer = 2.6;
    state.pulseWave = {
      radiusNorm: 0.14,
      alpha: 1,
    };
    state.flashAlpha = 0.24;
    state.flashColor = "#4fd1ff";
    state.screenShake = Math.max(state.screenShake, 5);
    playSound("pulse");

    for (let i = 0; i < state.springPositions.length; i += 1) {
      state.springPositions[i].velocity += 3.2;
    }

    let purifiedCount = 0;
    for (let i = state.entities.length - 1; i >= 0; i -= 1) {
      const entity = state.entities[i];
      if (entity.kind === ENTITY_KIND.CINDER) {
        const pos = getEntityScreenPos(entity);
        spawnBurst(pos.x, pos.y, "#4fd1ff", 12, 140);
        state.entities.splice(i, 1);
        purifiedCount += 1;
      }
    }

    if (purifiedCount > 0) {
      const bonus = purifiedCount * 35;
      state.score += bonus;
      addFloatingText(
        layout.centerX,
        layout.centerY - layout.hubRadius * 1.5,
        `PURIFIED +${bonus}`,
        "#7ee8ff"
      );
    } else {
      addFloatingText(
        layout.centerX,
        layout.centerY - layout.hubRadius * 1.5,
        "TIDE CALMED",
        "#7ee8ff"
      );
    }

    syncHUD();
  }

  function spawnEntity() {
    const cfg = getLevelConfig(state.currentLevel);
    const kind =
      Math.random() < cfg.cinderRatio ? ENTITY_KIND.CINDER : ENTITY_KIND.STARLIGHT_BEARING;

    state.entities.push({
      kind,
      angle: Math.random() * TAU - Math.PI,
      radiusNorm: 1.02,
      radialSpeed: kind === ENTITY_KIND.CINDER ? 0.18 + cfg.level * 0.024 : 0.21 + cfg.level * 0.015,
      angularDrift: (Math.random() < 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.16),
      spin: Math.random() * TAU,
      hitCooldown: 0,
    });
  }

  function getEntityScreenPos(entity) {
    const r = entity.radiusNorm * layout.dialRadius;
    return {
      x: layout.centerX + Math.cos(entity.angle) * r,
      y: layout.centerY + Math.sin(entity.angle) * r,
    };
  }

  function spawnBurst(x, y, color, count, maxSpeed) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * TAU;
      const speed = 24 + Math.random() * maxSpeed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 2.6,
        life: 0.35 + Math.random() * 0.35,
        maxLife: 0.7,
        color,
      });
    }
  }

  function addFloatingText(x, y, text, color) {
    state.floatingTexts.push({
      x,
      y,
      text,
      color,
      life: 0.85,
      maxLife: 0.85,
    });
  }

  function recomputeAlignmentSummary() {
    let alignedCount = 0;
    let lockedCount = 0;
    for (let i = 0; i < state.alignmentState.rings.length; i += 1) {
      const ringState = state.alignmentState.rings[i];
      if (ringState.inZone || ringState.locked) alignedCount += 1;
      if (ringState.locked) lockedCount += 1;
    }
    state.alignmentState.alignedCount = alignedCount;
    state.alignmentState.lockedCount = lockedCount;
    state.alignmentState.allAligned =
      state.alignmentState.rings.length > 0 &&
      lockedCount === state.alignmentState.rings.length;
  }

  function updateSprings(dt) {
    const stiffness = 85;
    const damping = 9.5;
    for (let i = 0; i < state.springPositions.length; i += 1) {
      const spring = state.springPositions[i];
      const force = -stiffness * (spring.displacement - spring.rest);
      spring.velocity += force * dt;
      spring.velocity *= Math.exp(-damping * dt);
      spring.displacement += spring.velocity * dt;
    }
  }

  function updateCooldowns(dt) {
    state.collisionCooldowns.damage = Math.max(0, state.collisionCooldowns.damage - dt);
    state.collisionCooldowns.pulse = Math.max(0, state.collisionCooldowns.pulse - dt);
    for (let i = 0; i < state.collisionCooldowns.ringBump.length; i += 1) {
      state.collisionCooldowns.ringBump[i] = Math.max(
        0,
        state.collisionCooldowns.ringBump[i] - dt
      );
    }
  }

  function updateRingsAndAlignment(dt) {
    const cfg = getLevelConfig(state.currentLevel);
    const tideFactor = state.calmTimer > 0 ? 0.25 : 1;
    const tideWave = Math.sin(state.waterPhase) * cfg.waterTorque * tideFactor;

    const keySpeed = 2.25;
    if (state.keys.left || state.keys.right) {
      const idx = state.activeRingIndex;
      if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
        const dir = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
        state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + dir * keySpeed * dt);
      }
    }

    for (let i = 0; i < state.ringAngles.length; i += 1) {
      const ringState = state.alignmentState.rings[i];
      if (!ringState.locked) {
        const isBeingDragged = state.pointer.isDown && state.activeRingIndex === i;
        if (!isBeingDragged) {
          const sign = i % 2 === 0 ? 1 : -1;
          state.ringAngles[i] = normalizeAngle(state.ringAngles[i] + tideWave * sign * dt);
        }
      }

      const err = angleDiff(state.ringAngles[i], state.targetBearings[i]);
      ringState.error = err;

      if (ringState.locked) {
        ringState.inZone = true;
        ringState.dwell = 1;
        continue;
      }

      ringState.inZone = err <= state.alignmentState.tolerance;
      if (ringState.inZone) {
        ringState.dwell = Math.min(1, ringState.dwell + dt / LOCK_DWELL_SECONDS);
        state.springPositions[i].rest = 0.22 * ringState.dwell;
        if (ringState.dwell >= 1) {
          ringState.locked = true;
          state.ringAngles[i] = state.targetBearings[i];
          state.springPositions[i].rest = 0;
          state.springPositions[i].velocity = 4.6;
          const lockScore = 150 * state.currentLevel;
          state.score += lockScore;
          state.pulseCharge = Math.min(100, state.pulseCharge + 24);

          const r = layout.ringRadii[i];
          const lx = layout.centerX + Math.cos(state.targetBearings[i]) * r;
          const ly = layout.centerY + Math.sin(state.targetBearings[i]) * r;
          spawnBurst(lx, ly, "#f2cf7e", 16, 150);
          addFloatingText(lx, ly - 10, `LOCKED +${lockScore}`, "#f2cf7e");
          playSound("ring_lock");

          // Automatically select next unlocked ring for convenience.
          const nextUnlocked = state.alignmentState.rings.findIndex((rState) => !rState.locked);
          if (nextUnlocked !== -1) {
            selectRing(nextUnlocked);
          }
        }
      } else {
        ringState.dwell = Math.max(0, ringState.dwell - dt * 1.6);
        state.springPositions[i].rest = 0;
      }
    }

    recomputeAlignmentSummary();
  }

  function updateEntities(dt) {
    const cfg = getLevelConfig(state.currentLevel);
    const speedScale = state.calmTimer > 0 ? 0.55 : 1;

    state.spawnTimer -= dt * speedScale;
    if (state.spawnTimer <= 0) {
      spawnEntity();
      state.spawnTimer = cfg.spawnInterval * (0.8 + Math.random() * 0.4);
    }

    const hubNorm = layout.hubRadius / layout.dialRadius;

    for (let i = state.entities.length - 1; i >= 0; i -= 1) {
      const entity = state.entities[i];
      entity.radiusNorm -= entity.radialSpeed * dt * speedScale;
      entity.angle = normalizeAngle(entity.angle + entity.angularDrift * dt * speedScale);
      entity.spin += dt * 2.4;
      entity.hitCooldown = Math.max(0, entity.hitCooldown - dt);

      const pos = getEntityScreenPos(entity);

      if (entity.hitCooldown <= 0) {
        let consumed = false;
        for (let rIdx = 0; rIdx < layout.ringRadii.length; rIdx += 1) {
          const ringNorm = layout.ringRadii[rIdx] / layout.dialRadius;
          if (Math.abs(entity.radiusNorm - ringNorm) <= 0.028) {
            const nearPointer = angleDiff(entity.angle, state.ringAngles[rIdx]) <= 0.34;
            const ringState = state.alignmentState.rings[rIdx];

            if (entity.kind === ENTITY_KIND.STARLIGHT_BEARING && nearPointer) {
              state.score += 60;
              state.timeUntilDawn = Math.min(state.dawnDuration, state.timeUntilDawn + 2.5);
              state.pulseCharge = Math.min(100, state.pulseCharge + 18);
              state.springPositions[rIdx].velocity += 2.2;
              spawnBurst(pos.x, pos.y, "#7ee8ff", 12, 130);
              addFloatingText(pos.x, pos.y, "+2.5s DAWN", "#7ee8ff");
              playSound("bearing_collect");
              state.entities.splice(i, 1);
              consumed = true;
              break;
            }

            if (entity.kind === ENTITY_KIND.CINDER && ringState.locked) {
              state.score += 20;
              state.springPositions[rIdx].velocity -= 2.4;
              spawnBurst(pos.x, pos.y, "#f7b267", 9, 110);
              addFloatingText(pos.x, pos.y, "+20 BLOCKED", "#f7b267");
              playSound("deflect");
              state.entities.splice(i, 1);
              consumed = true;
              break;
            }

            if (
              entity.kind === ENTITY_KIND.CINDER &&
              !ringState.locked &&
              nearPointer &&
              state.collisionCooldowns.ringBump[rIdx] <= 0
            ) {
              const pushSign = Math.random() < 0.5 ? 1 : -1;
              state.ringAngles[rIdx] = normalizeAngle(state.ringAngles[rIdx] + pushSign * 0.34);
              state.springPositions[rIdx].velocity -= 5.2;
              state.collisionCooldowns.ringBump[rIdx] = 0.65;
              entity.hitCooldown = 0.5;
              spawnBurst(pos.x, pos.y, "#ff8f70", 11, 135);
              addFloatingText(pos.x, pos.y, "RING BUMPED", "#ff8f70");
              playSound("spring_bump");
              state.entities.splice(i, 1);
              consumed = true;
              break;
            }
          }
        }
        if (consumed) continue;
      }

      if (entity.radiusNorm <= hubNorm + 0.015) {
        if (entity.kind === ENTITY_KIND.CINDER && state.collisionCooldowns.damage <= 0) {
          state.integrity = Math.max(0, state.integrity - 1);
          state.collisionCooldowns.damage = 0.85;
          state.screenShake = 11;
          state.flashAlpha = 0.3;
          state.flashColor = "#f45b69";
          spawnBurst(pos.x, pos.y, "#f45b69", 18, 175);
          addFloatingText(layout.centerX, layout.centerY - layout.hubRadius * 1.4, "SEAL CRACKED", "#ff8590");
          playSound("damage");

          if (state.integrity <= 0) {
            state.entities.splice(i, 1);
            triggerGameOver("All bearing seals fractured under cinder impacts.");
            return;
          }
        }
        state.entities.splice(i, 1);
      }
    }
  }

  function updateParticles(dt) {
    for (let i = state.particles.length - 1; i >= 0; i -= 1) {
      const p = state.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.96;
      p.vy *= 0.96;
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      }
    }

    for (let i = state.floatingTexts.length - 1; i >= 0; i -= 1) {
      const ft = state.floatingTexts[i];
      ft.y -= 28 * dt;
      ft.life -= dt;
      if (ft.life <= 0) {
        state.floatingTexts.splice(i, 1);
      }
    }
  }

  function updateGame(dt) {
    state.outerRingAngle += dt * 0.12;

    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
      state.hubSpinAngle += dt * 0.45;
      updateSprings(dt);
      updateParticles(dt);
      return;
    }

    const cfg = getLevelConfig(state.currentLevel);
    state.elapsedTime += dt;
    state.timeUntilDawn = Math.max(0, state.timeUntilDawn - dt);
    state.waterPhase = (state.waterPhase + dt * cfg.waterSpeed) % TAU;
    state.hubSpinAngle += dt * (0.75 + state.alignmentState.lockedCount * 0.35);
    state.pulseCharge = Math.min(100, state.pulseCharge + dt * 4.5);

    if (state.calmTimer > 0) {
      state.calmTimer = Math.max(0, state.calmTimer - dt);
    }
    if (state.screenShake > 0) {
      state.screenShake = Math.max(0, state.screenShake - dt * 28);
    }
    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - dt * 0.85);
    }
    if (state.pulseWave) {
      state.pulseWave.radiusNorm += dt * 1.7;
      state.pulseWave.alpha = Math.max(0, 1 - state.pulseWave.radiusNorm / 1.15);
      if (state.pulseWave.alpha <= 0) {
        state.pulseWave = null;
      }
    }

    updateCooldowns(dt);
    updateRingsAndAlignment(dt);

    if (state.alignmentState.allAligned) {
      completeLevel();
      return;
    }

    updateEntities(dt);
    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
      return;
    }

    if (state.timeUntilDawn <= 0) {
      triggerGameOver("Dawn broke before the astrolabe rings locked.");
      return;
    }

    updateSprings(dt);
    updateParticles(dt);
    syncHUD();
  }

  /* -------------------- Canvas Rendering -------------------- */

  function drawBackground(timeSec) {
    ctx.fillStyle = "#060a13";
    ctx.fillRect(0, 0, layout.width, layout.height);

    const dawnProgress =
      state.dawnDuration > 0 ? 1 - state.timeUntilDawn / state.dawnDuration : 0;

    const bgGrad = ctx.createRadialGradient(
      layout.centerX,
      layout.centerY,
      layout.hubRadius * 0.4,
      layout.centerX,
      layout.centerY,
      layout.dialRadius * 1.5
    );
    bgGrad.addColorStop(0, "rgba(22, 38, 70, 0.76)");
    bgGrad.addColorStop(0.62, "rgba(10, 17, 32, 0.6)");
    bgGrad.addColorStop(1, "rgba(5, 8, 16, 0)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, layout.width, layout.height);

    if (dawnProgress > 0.15) {
      const horizonAlpha = Math.min(0.28, (dawnProgress - 0.15) * 0.34);
      const dawnGrad = ctx.createLinearGradient(0, layout.height * 0.55, 0, layout.height);
      dawnGrad.addColorStop(0, "rgba(255, 138, 76, 0)");
      dawnGrad.addColorStop(1, `rgba(255, 146, 84, ${horizonAlpha.toFixed(3)})`);
      ctx.fillStyle = dawnGrad;
      ctx.fillRect(0, 0, layout.width, layout.height);
    }

    for (let i = 0; i < state.stars.length; i += 1) {
      const star = state.stars[i];
      const twinkle = 0.55 + 0.45 * Math.sin(timeSec * star.twinkleSpeed + star.phase);
      ctx.globalAlpha = star.alpha * twinkle;
      ctx.fillStyle = "#dbeafe";
      ctx.beginPath();
      ctx.arc(star.xNorm * layout.width, star.yNorm * layout.height, star.size, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function drawWaterPhaseBasin() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const R = layout.dialRadius * 0.96;

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, TAU);
    ctx.clip();

    const surgeNorm = 0.5 + 0.5 * Math.sin(state.waterPhase);
    const surfaceY = cy + R * (0.68 - surgeNorm * 0.42);
    const waveAmp = R * 0.045;

    ctx.beginPath();
    ctx.moveTo(cx - R, cy + R);
    for (let x = cx - R; x <= cx + R; x += 10) {
      const rel = (x - cx) / R;
      const y = surfaceY + Math.sin(rel * 4.2 + state.waterPhase * 1.4) * waveAmp;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(cx + R, cy + R);
    ctx.closePath();

    const waterGrad = ctx.createLinearGradient(0, surfaceY - waveAmp, 0, cy + R);
    waterGrad.addColorStop(0, "rgba(56, 189, 248, 0.22)");
    waterGrad.addColorStop(1, "rgba(14, 116, 144, 0.09)");
    ctx.fillStyle = waterGrad;
    ctx.fill();

    // Subtle crest highlight
    ctx.beginPath();
    for (let x = cx - R; x <= cx + R; x += 10) {
      const rel = (x - cx) / R;
      const y = surfaceY + Math.sin(rel * 4.2 + state.waterPhase * 1.4) * waveAmp;
      if (x === cx - R) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(126, 232, 255, 0.36)";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.restore();
  }

  function drawAstrolabeDial() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const R = layout.dialRadius;

    ctx.save();
    ctx.translate(cx, cy);

    // Azimuth spokes
    ctx.strokeStyle = "rgba(212, 168, 83, 0.12)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * layout.hubRadius, Math.sin(angle) * layout.hubRadius);
      ctx.lineTo(Math.cos(angle) * R, Math.sin(angle) * R);
      ctx.stroke();
    }

    // Outer engraved brass zodiac rim
    ctx.save();
    ctx.rotate(state.outerRingAngle);
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.strokeStyle = "rgba(212, 168, 83, 0.48)";
    ctx.lineWidth = Math.max(3, R * 0.025);
    ctx.stroke();

    const tickCount = 72;
    for (let i = 0; i < tickCount; i += 1) {
      const a = (i / tickCount) * TAU;
      const major = i % 6 === 0;
      const inner = R * (major ? 0.935 : 0.965);
      const outer = R * 1.005;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
      ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
      ctx.strokeStyle = major ? "rgba(242, 207, 126, 0.72)" : "rgba(212, 168, 83, 0.3)";
      ctx.lineWidth = major ? 2 : 1;
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  function drawSpringBracket(radius, targetAngle, springOffset, locked) {
    const coils = 4;
    const spanAngle = 0.18;
    const radialJitter = springOffset * (layout.dialRadius * 0.045);

    ctx.save();
    ctx.beginPath();
    for (let s = 0; s <= coils * 4; s += 1) {
      const t = s / (coils * 4);
      const a = targetAngle - spanAngle * 0.5 + t * spanAngle;
      const wave = Math.sin(t * coils * TAU) * (layout.dialRadius * 0.015);
      const rr = radius + radialJitter + wave;
      const px = Math.cos(a) * rr;
      const py = Math.sin(a) * rr;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = locked ? "rgba(126, 232, 255, 0.8)" : "rgba(242, 207, 126, 0.55)";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }

  function drawRingsAndBearings() {
    const cx = layout.centerX;
    const cy = layout.centerY;

    ctx.save();
    ctx.translate(cx, cy);

    for (let i = 0; i < layout.ringRadii.length; i += 1) {
      const r = layout.ringRadii[i];
      const angle = state.ringAngles[i] || 0;
      const target = state.targetBearings[i] || 0;
      const ringState = state.alignmentState.rings[i];
      const spring = state.springPositions[i] || { displacement: 0 };
      const isSelected = i === state.activeRingIndex && state.mode === GAME_STATE.ACTIVE_LEVEL;
      const locked = ringState ? ringState.locked : false;
      const inZone = ringState ? ringState.inZone : false;

      // Target Bearing Socket
      const tx = Math.cos(target) * r;
      const ty = Math.sin(target) * r;

      drawSpringBracket(r, target, spring.displacement, locked);

      ctx.beginPath();
      ctx.arc(tx, ty, Math.max(8, layout.dialRadius * 0.046), 0, TAU);
      ctx.strokeStyle = locked
        ? "#7ee8ff"
        : inZone
          ? "#fde68a"
          : "rgba(126, 232, 255, 0.65)";
      ctx.lineWidth = locked || inZone ? 2.6 : 1.8;
      ctx.stroke();

      // Main ring track
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.strokeStyle = locked
        ? "rgba(126, 232, 255, 0.65)"
        : isSelected
          ? "rgba(242, 207, 126, 0.88)"
          : "rgba(212, 168, 83, 0.36)";
      ctx.lineWidth = isSelected ? 6 : 4;
      ctx.stroke();

      // Dwell alignment arc around target socket
      if (ringState && ringState.dwell > 0 && !locked) {
        ctx.beginPath();
        ctx.arc(tx, ty, Math.max(11, layout.dialRadius * 0.058), -Math.PI / 2, -Math.PI / 2 + ringState.dwell * TAU);
        ctx.strokeStyle = "#fde047";
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }

      // Movable Jewel Bearing Pointer on the ring
      const jx = Math.cos(angle) * r;
      const jy = Math.sin(angle) * r;
      const jewelRadius = Math.max(6, layout.dialRadius * 0.033);

      ctx.save();
      ctx.fillStyle = locked ? "#7ee8ff" : isSelected ? "#fff3c4" : "#e2af48";
      ctx.shadowColor = locked ? "#4fd1ff" : "#f2cf7e";
      ctx.shadowBlur = locked || isSelected ? 14 : 7;
      ctx.beginPath();
      ctx.arc(jx, jy, jewelRadius, 0, TAU);
      ctx.fill();
      ctx.restore();

      ctx.beginPath();
      ctx.arc(jx, jy, jewelRadius * 0.55, 0, TAU);
      ctx.fillStyle = locked ? "#0284c7" : "#9a6817";
      ctx.fill();
    }

    ctx.restore();
  }

  function drawCentralBearingHub() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const hr = layout.hubRadius;

    ctx.save();
    ctx.translate(cx, cy);

    const bezelGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.25, hr * 0.15, 0, 0, hr);
    bezelGrad.addColorStop(0, "#fbe39d");
    bezelGrad.addColorStop(0.55, "#c69237");
    bezelGrad.addColorStop(1, "#5c3f11");

    ctx.beginPath();
    ctx.arc(0, 0, hr, 0, TAU);
    ctx.fillStyle = bezelGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(0, 0, hr * 0.72, 0, TAU);
    ctx.fillStyle = "#0a1120";
    ctx.fill();

    ctx.save();
    ctx.rotate(state.hubSpinAngle);
    ctx.strokeStyle = "rgba(242, 207, 126, 0.78)";
    ctx.lineWidth = Math.max(1.8, hr * 0.07);
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * TAU;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * hr * 0.7, Math.sin(a) * hr * 0.7);
      ctx.stroke();
    }
    ctx.restore();

    const pulseReady = state.pulseCharge >= 100 && state.collisionCooldowns.pulse <= 0;
    const coreGrad = ctx.createRadialGradient(-hr * 0.12, -hr * 0.12, 1, 0, 0, hr * 0.42);
    if (pulseReady) {
      coreGrad.addColorStop(0, "#ffffff");
      coreGrad.addColorStop(0.45, "#7ee8ff");
      coreGrad.addColorStop(1, "#0284c7");
    } else {
      coreGrad.addColorStop(0, "#ffd1dc");
      coreGrad.addColorStop(0.5, "#e11d48");
      coreGrad.addColorStop(1, "#7f1d1d");
    }

    ctx.beginPath();
    ctx.arc(0, 0, hr * 0.4, 0, TAU);
    ctx.fillStyle = coreGrad;
    ctx.shadowColor = pulseReady ? "#4fd1ff" : "#f43f5e";
    ctx.shadowBlur = pulseReady ? 16 : 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  function drawEntities() {
    for (let i = 0; i < state.entities.length; i += 1) {
      const entity = state.entities[i];
      const pos = getEntityScreenPos(entity);
      const radius = Math.max(6, 0.028 * layout.dialRadius);

      ctx.save();
      ctx.translate(pos.x, pos.y);

      if (entity.kind === ENTITY_KIND.CINDER) {
        ctx.rotate(entity.spin);
        ctx.fillStyle = "#b92b27";
        ctx.strokeStyle = "#ff8f70";
        ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(244, 91, 105, 0.75)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        const spikes = 6;
        for (let s = 0; s < spikes * 2; s += 1) {
          const r = s % 2 === 0 ? radius * 1.18 : radius * 0.58;
          const a = (s / (spikes * 2)) * TAU;
          if (s === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 1, 0, 0, radius);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.45, "#67e8f9");
        grad.addColorStop(1, "#0369a1");
        ctx.shadowColor = "rgba(79, 209, 255, 0.85)";
        ctx.shadowBlur = 12;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, TAU);
        ctx.fill();
      }

      ctx.restore();
    }
  }

  function drawEffects() {
    if (state.pulseWave) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(layout.centerX, layout.centerY, state.pulseWave.radiusNorm * layout.dialRadius, 0, TAU);
      ctx.strokeStyle = `rgba(79, 209, 255, ${state.pulseWave.alpha.toFixed(3)})`;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
    }

    for (let i = 0; i < state.particles.length; i += 1) {
      const p = state.particles[i];
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.font = "700 13px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    for (let i = 0; i < state.floatingTexts.length; i += 1) {
      const ft = state.floatingTexts[i];
      ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, ft.x, ft.y);
    }
    ctx.globalAlpha = 1;

    if (state.flashAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = state.flashAlpha;
      ctx.fillStyle = state.flashColor;
      ctx.fillRect(0, 0, layout.width, layout.height);
      ctx.restore();
    }
  }

  function renderFrame(timestamp) {
    ctx.save();
    ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);

    if (state.screenShake > 0.2) {
      const sx = (Math.random() - 0.5) * state.screenShake;
      const sy = (Math.random() - 0.5) * state.screenShake;
      ctx.translate(sx, sy);
    }

    drawBackground(timestamp * 0.001);
    drawWaterPhaseBasin();
    drawAstrolabeDial();
    drawRingsAndBearings();
    drawEntities();
    drawCentralBearingHub();
    drawEffects();

    ctx.restore();
  }

  /* -------------------- Main Loop & Event Binding -------------------- */

  function gameLoop(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const rawDt = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    const dt = Math.min(0.05, Math.max(0, rawDt));

    updateGame(dt);
    renderFrame(timestamp);

    window.requestAnimationFrame(gameLoop);
  }

  function bindEvents() {
    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("blur", stopLevelInput);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    canvas.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    dom.btnStart.addEventListener("click", startGame);
    dom.btnResume.addEventListener("click", resumeGame);
    dom.btnRestartFromPause.addEventListener("click", restartGame);
    dom.btnNextLevel.addEventListener("click", advanceToNextLevel);
    dom.btnRestartFromLevel.addEventListener("click", restartGame);
    dom.btnRestart.addEventListener("click", restartGame);
    dom.btnPlayAgain.addEventListener("click", restartGame);
    dom.btnPause.addEventListener("click", togglePause);
    dom.btnMute.addEventListener("click", toggleMute);
    dom.btnPulse.addEventListener("click", triggerChronoPulse);
  }

  function initGame() {
    state.stars = createStarfield(80);
    buildSealPips();
    setupLevel(1);
    resizeCanvas();
    bindEvents();
    transitionToState(GAME_STATE.TITLE);
    window.requestAnimationFrame(gameLoop);
  }

  initGame();
})();
