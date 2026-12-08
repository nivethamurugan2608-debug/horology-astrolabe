(() => {
  "use strict";

  const GAME_STATE = {
    TITLE: "title",
    PLAYING: "playing",
    PAUSED: "paused",
    GAME_OVER: "game_over",
  };

  const ENTITY_KIND = {
    GOLD_BEARING: "gold_bearing",
    SAPPHIRE_BEARING: "sapphire_bearing",
    CINDER: "cinder",
  };

  const STORAGE_KEY_BEST = "the_last_bearing_best_score_v1";
  const MAX_INTEGRITY = 5;
  const NOTCH_HALF_ANGLE = 0.46; // ~26.4 degrees on each side
  const TAU = Math.PI * 2;

  const canvas = document.getElementById("gameCanvas");
  const ctx = canvas.getContext("2d");

  const dom = {
    hudScore: document.getElementById("hudScore"),
    hudCombo: document.getElementById("hudCombo"),
    hudBest: document.getElementById("hudBest"),
    hudSeals: document.getElementById("hudSeals"),
    btnPulse: document.getElementById("btnPulse"),
    pulseFill: document.getElementById("pulseFill"),
    pulseText: document.getElementById("pulseText"),
    btnMute: document.getElementById("btnMute"),
    btnPause: document.getElementById("btnPause"),
    startOverlay: document.getElementById("startOverlay"),
    pauseOverlay: document.getElementById("pauseOverlay"),
    gameOverOverlay: document.getElementById("gameOverOverlay"),
    btnStart: document.getElementById("btnStart"),
    btnResume: document.getElementById("btnResume"),
    btnRestartFromPause: document.getElementById("btnRestartFromPause"),
    btnRestart: document.getElementById("btnRestart"),
    finalScore: document.getElementById("finalScore"),
    finalBest: document.getElementById("finalBest"),
    finalSeated: document.getElementById("finalSeated"),
    finalMaxCombo: document.getElementById("finalMaxCombo"),
  };

  const layout = {
    width: 0,
    height: 0,
    dpr: 1,
    centerX: 0,
    centerY: 0,
    dialRadius: 240,
    cradleRadius: 96,
    hubRadius: 36,
    spawnRadius: 255,
  };

  const state = {
    mode: GAME_STATE.TITLE,
    score: 0,
    bestScore: loadBestScore(),
    combo: 1,
    maxCombo: 1,
    seatedCount: 0,
    integrity: MAX_INTEGRITY,
    pulseCharge: 0,
    pulseWave: null,
    slowMoTimer: 0,
    elapsedTime: 0,
    spawnTimer: 0.75,
    difficulty: 1,
    cradleAngle: -Math.PI / 2,
    targetAngle: -Math.PI / 2,
    conjunctionAngle: -Math.PI / 2,
    outerRingAngle: 0,
    reteAngle: 0,
    hubSpinAngle: 0,
    screenShake: 0,
    flashAlpha: 0,
    flashColor: "#f2cf7e",
    muted: false,
    keys: {
      left: false,
      right: false,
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
      // Ignore storage failures in restricted contexts.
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

    const isCompact = width <= 640;
    const topHudClearance = isCompact ? 86 : 62;
    const bottomMargin = isCompact ? 18 : 22;
    const usableHeight = Math.max(220, height - topHudClearance - bottomMargin);
    const usableWidth = Math.max(220, width - 24);

    layout.centerX = width * 0.5;
    layout.centerY = topHudClearance + usableHeight * 0.5;
    layout.dialRadius = Math.min(usableWidth, usableHeight) * 0.455;
    layout.cradleRadius = layout.dialRadius * 0.365;
    layout.hubRadius = layout.dialRadius * 0.145;
    layout.spawnRadius = layout.dialRadius * 1.03;
  }

  function resetRunState() {
    state.score = 0;
    state.combo = 1;
    state.maxCombo = 1;
    state.seatedCount = 0;
    state.integrity = MAX_INTEGRITY;
    state.pulseCharge = 35;
    state.pulseWave = null;
    state.slowMoTimer = 0;
    state.elapsedTime = 0;
    state.spawnTimer = 0.65;
    state.difficulty = 1;
    state.cradleAngle = -Math.PI / 2;
    state.targetAngle = -Math.PI / 2;
    state.conjunctionAngle = -Math.PI / 2;
    state.screenShake = 0;
    state.flashAlpha = 0;
    state.entities = [];
    state.particles = [];
    state.floatingTexts = [];
    syncHUD();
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
      case "seat_gold":
        playTone(580, 880, 0.14, "triangle", 0.09);
        break;
      case "seat_sapphire":
        playTone(740, 1180, 0.18, "sine", 0.1);
        break;
      case "conjunction":
        playTone(660, 1320, 0.24, "triangle", 0.11);
        break;
      case "deflect":
        playTone(260, 170, 0.08, "square", 0.045);
        break;
      case "miss_gold":
        playTone(320, 220, 0.1, "sine", 0.04);
        break;
      case "damage":
        playTone(170, 62, 0.28, "sawtooth", 0.11);
        break;
      case "pulse":
        playTone(330, 660, 0.32, "sine", 0.11);
        playTone(495, 990, 0.36, "triangle", 0.08);
        break;
      case "game_over":
        playTone(240, 58, 0.55, "sawtooth", 0.12);
        break;
      default:
        break;
    }
  }

  /* -------------------- Math & Angle Helpers -------------------- */

  function normalizeAngle(angle) {
    let a = angle % TAU;
    if (a > Math.PI) a -= TAU;
    if (a < -Math.PI) a += TAU;
    return a;
  }

  function angleDiff(a, b) {
    return Math.abs(normalizeAngle(a - b));
  }

  function lerpAngle(current, target, factor) {
    return current + normalizeAngle(target - current) * factor;
  }

  /* -------------------- Game Lifecycle & UI Sync -------------------- */

  function startGame() {
    ensureAudioContext();
    resetRunState();
    state.mode = GAME_STATE.PLAYING;
    updateOverlayVisibility();
    syncHUD();
  }

  function togglePause() {
    if (state.mode === GAME_STATE.PLAYING) {
      state.mode = GAME_STATE.PAUSED;
      updateOverlayVisibility();
    } else if (state.mode === GAME_STATE.PAUSED) {
      state.mode = GAME_STATE.PLAYING;
      updateOverlayVisibility();
    }
  }

  function endGame() {
    state.mode = GAME_STATE.GAME_OVER;
    if (state.score > state.bestScore) {
      state.bestScore = state.score;
      saveBestScore(state.bestScore);
    }
    dom.finalScore.textContent = state.score.toLocaleString();
    dom.finalBest.textContent = state.bestScore.toLocaleString();
    dom.finalSeated.textContent = String(state.seatedCount);
    dom.finalMaxCombo.textContent = `${state.maxCombo}x`;
    playSound("game_over");
    updateOverlayVisibility();
    syncHUD();
  }

  function toggleMute() {
    state.muted = !state.muted;
    dom.btnMute.textContent = state.muted ? "SFX OFF" : "SFX ON";
    if (!state.muted) {
      ensureAudioContext();
      playSound("seat_gold");
    }
  }

  function updateOverlayVisibility() {
    dom.startOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.TITLE);
    dom.pauseOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.PAUSED);
    dom.gameOverOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.GAME_OVER);
    dom.btnPause.textContent = state.mode === GAME_STATE.PAUSED ? "RESUME" : "PAUSE";
    dom.btnPause.disabled = state.mode === GAME_STATE.TITLE || state.mode === GAME_STATE.GAME_OVER;
  }

  function syncHUD() {
    dom.hudScore.textContent = state.score.toLocaleString();
    dom.hudCombo.textContent = `${state.combo}x`;
    dom.hudBest.textContent = state.bestScore.toLocaleString();

    const pips = dom.hudSeals.children;
    for (let i = 0; i < pips.length; i += 1) {
      pips[i].classList.toggle("broken", i >= state.integrity);
    }

    const chargePct = Math.min(100, Math.floor(state.pulseCharge));
    dom.pulseFill.style.width = `${chargePct}%`;
    dom.pulseText.textContent = chargePct >= 100 ? "PULSE READY" : `PULSE ${chargePct}%`;
    dom.btnPulse.disabled = chargePct < 100 || state.mode !== GAME_STATE.PLAYING;
    dom.btnPulse.classList.toggle("ready", chargePct >= 100 && state.mode === GAME_STATE.PLAYING);
  }

  /* -------------------- Input Handling -------------------- */

  function aimTowardClientPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dx = x - layout.centerX;
    const dy = y - layout.centerY;
    if (dx * dx + dy * dy > 16) {
      state.targetAngle = Math.atan2(dy, dx);
    }
  }

  function isPointInCenterHub(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const dx = x - layout.centerX;
    const dy = y - layout.centerY;
    const hitRadius = layout.hubRadius * 1.45;
    return dx * dx + dy * dy <= hitRadius * hitRadius;
  }

  function handlePointerMove(event) {
    if (state.mode !== GAME_STATE.PLAYING) return;
    aimTowardClientPoint(event.clientX, event.clientY);
  }

  function handlePointerDown(event) {
    if (state.mode !== GAME_STATE.PLAYING) return;
    ensureAudioContext();

    if (event.pointerType === "touch") {
      if (isPointInCenterHub(event.clientX, event.clientY) && state.pulseCharge >= 100) {
        triggerChronoPulse();
        return;
      }
      aimTowardClientPoint(event.clientX, event.clientY);
      return;
    }

    aimTowardClientPoint(event.clientX, event.clientY);
    if (state.pulseCharge >= 100) {
      triggerChronoPulse();
    }
  }

  function handleKeyDown(event) {
    const key = event.key.toLowerCase();

    if (key === "arrowleft" || key === "a") {
      state.keys.left = true;
    } else if (key === "arrowright" || key === "d") {
      state.keys.right = true;
    } else if (key === " " || event.code === "Space") {
      if (state.mode === GAME_STATE.PLAYING) {
        event.preventDefault();
        triggerChronoPulse();
      } else if (state.mode === GAME_STATE.TITLE || state.mode === GAME_STATE.GAME_OVER) {
        event.preventDefault();
        startGame();
      }
    } else if (key === "p" || key === "escape") {
      if (state.mode === GAME_STATE.PLAYING || state.mode === GAME_STATE.PAUSED) {
        togglePause();
      }
    } else if (key === "m") {
      toggleMute();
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

  function spawnEntity() {
    const roll = Math.random();
    const cinderChance = Math.min(0.48, 0.24 + state.difficulty * 0.032);
    const sapphireChance = Math.min(0.22, 0.11 + state.difficulty * 0.015);

    let kind = ENTITY_KIND.GOLD_BEARING;
    if (roll < cinderChance) {
      kind = ENTITY_KIND.CINDER;
    } else if (roll < cinderChance + sapphireChance) {
      kind = ENTITY_KIND.SAPPHIRE_BEARING;
    }

    const baseAngle = Math.random() * TAU - Math.PI;
    const spiralSign = Math.random() < 0.5 ? 1 : -1;
    const speedFactor =
      kind === ENTITY_KIND.SAPPHIRE_BEARING
        ? 1.28
        : kind === ENTITY_KIND.CINDER
          ? 1.06
          : 0.94;

    state.entities.push({
      kind,
      angle: baseAngle,
      radiusNorm: 1.03,
      radialSpeed: (0.21 + Math.min(0.22, state.difficulty * 0.022)) * speedFactor,
      angularDrift: spiralSign * (0.14 + Math.random() * 0.16),
      sizeNorm: kind === ENTITY_KIND.SAPPHIRE_BEARING ? 0.026 : 0.03,
      spin: Math.random() * TAU,
      resolved: false,
    });
  }

  function triggerChronoPulse() {
    if (state.mode !== GAME_STATE.PLAYING || state.pulseCharge < 100) return;

    state.pulseCharge = 0;
    state.pulseWave = {
      radiusNorm: 0.16,
      alpha: 1,
    };
    state.slowMoTimer = 1.65;
    state.flashAlpha = 0.26;
    state.flashColor = "#4fd1ff";
    state.screenShake = Math.max(state.screenShake, 5);
    playSound("pulse");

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
      const bonus = purifiedCount * 35 * state.combo;
      state.score += bonus;
      addFloatingText(
        layout.centerX,
        layout.centerY - layout.hubRadius * 1.6,
        `PURIFIED +${bonus}`,
        "#7ee8ff"
      );
    } else {
      addFloatingText(
        layout.centerX,
        layout.centerY - layout.hubRadius * 1.6,
        "CHRONO-PULSE",
        "#7ee8ff"
      );
    }

    syncHUD();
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
      const speed = 25 + Math.random() * maxSpeed;
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 2.8,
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

  function resolveCradleCrossing(entity) {
    const diff = angleDiff(entity.angle, state.cradleAngle);
    const inNotch = diff <= NOTCH_HALF_ANGLE;
    const pos = getEntityScreenPos(entity);

    if (entity.kind === ENTITY_KIND.CINDER) {
      if (!inNotch) {
        entity.resolved = true;
        const points = 15 * state.combo;
        state.score += points;
        state.pulseCharge = Math.min(100, state.pulseCharge + 6);
        spawnBurst(pos.x, pos.y, "#f7b267", 10, 120);
        addFloatingText(pos.x, pos.y, `+${points}`, "#f7b267");
        playSound("deflect");
        syncHUD();
        return true;
      }
      return false;
    }

    // Gold or Sapphire Bearing
    if (inNotch) {
      entity.resolved = true;
      state.seatedCount += 1;
      state.combo = Math.min(12, state.combo + 1);
      state.maxCombo = Math.max(state.maxCombo, state.combo);

      const isSapphire = entity.kind === ENTITY_KIND.SAPPHIRE_BEARING;
      const basePoints = isSapphire ? 55 : 25;
      const nearConjunction = angleDiff(entity.angle, state.conjunctionAngle) <= 0.32;
      const multiplier = nearConjunction ? 2 : 1;
      const awarded = basePoints * state.combo * multiplier;

      state.score += awarded;
      state.pulseCharge = Math.min(100, state.pulseCharge + (isSapphire ? 22 : 14));

      const burstColor = nearConjunction ? "#7ee8ff" : isSapphire ? "#4fd1ff" : "#f2cf7e";
      spawnBurst(pos.x, pos.y, burstColor, nearConjunction ? 18 : 12, 150);

      const label = nearConjunction ? `ALIGNED +${awarded}` : `+${awarded}`;
      addFloatingText(pos.x, pos.y, label, burstColor);
      playSound(nearConjunction ? "conjunction" : isSapphire ? "seat_sapphire" : "seat_gold");
      syncHUD();
      return true;
    }

    // Bearing struck the solid brass outer rim instead of entering the notch
    entity.resolved = true;
    state.combo = 1;
    spawnBurst(pos.x, pos.y, "#94a3b8", 7, 85);
    addFloatingText(pos.x, pos.y, "RIM HIT", "#94a3b8");
    playSound("miss_gold");
    syncHUD();
    return true;
  }

  function resolveHubImpact(entity) {
    const pos = getEntityScreenPos(entity);
    if (entity.kind === ENTITY_KIND.CINDER) {
      state.integrity = Math.max(0, state.integrity - 1);
      state.combo = 1;
      state.screenShake = 11;
      state.flashAlpha = 0.32;
      state.flashColor = "#f45b69";
      spawnBurst(pos.x, pos.y, "#f45b69", 18, 175);
      addFloatingText(layout.centerX, layout.centerY - layout.hubRadius * 1.4, "SEAL CRACKED", "#ff8590");
      playSound("damage");
      syncHUD();

      if (state.integrity <= 0) {
        endGame();
      }
    }
  }

  function updateGame(dt) {
    state.outerRingAngle += dt * 0.14;
    state.reteAngle -= dt * 0.22;
    state.conjunctionAngle = normalizeAngle(state.conjunctionAngle + dt * 0.34);

    if (state.mode !== GAME_STATE.PLAYING) {
      state.hubSpinAngle += dt * 0.45;
      updateParticles(dt);
      return;
    }

    // Keyboard rotation
    const keyTurnSpeed = 3.2;
    if (state.keys.left) {
      state.targetAngle = normalizeAngle(state.targetAngle - keyTurnSpeed * dt);
    }
    if (state.keys.right) {
      state.targetAngle = normalizeAngle(state.targetAngle + keyTurnSpeed * dt);
    }

    state.cradleAngle = lerpAngle(state.cradleAngle, state.targetAngle, Math.min(1, dt * 18));
    state.hubSpinAngle += dt * (0.7 + state.combo * 0.18);

    if (state.slowMoTimer > 0) {
      state.slowMoTimer = Math.max(0, state.slowMoTimer - dt);
    }

    const timeScale = state.slowMoTimer > 0 ? 0.52 : 1;
    const simDt = dt * timeScale;

    state.elapsedTime += dt;
    state.difficulty = 1 + state.elapsedTime / 24;

    if (state.screenShake > 0) {
      state.screenShake = Math.max(0, state.screenShake - dt * 28);
    }
    if (state.flashAlpha > 0) {
      state.flashAlpha = Math.max(0, state.flashAlpha - dt * 0.85);
    }

    if (state.pulseWave) {
      state.pulseWave.radiusNorm += dt * 1.75;
      state.pulseWave.alpha = Math.max(0, 1 - state.pulseWave.radiusNorm / 1.15);
      if (state.pulseWave.alpha <= 0) {
        state.pulseWave = null;
      }
    }

    state.spawnTimer -= simDt;
    if (state.spawnTimer <= 0) {
      spawnEntity();
      const baseInterval = Math.max(0.38, 1.28 - state.difficulty * 0.085);
      state.spawnTimer = baseInterval * (0.82 + Math.random() * 0.36);
    }

    const cradleNorm = layout.cradleRadius / layout.dialRadius;
    const hubNorm = layout.hubRadius / layout.dialRadius;

    for (let i = state.entities.length - 1; i >= 0; i -= 1) {
      const entity = state.entities[i];
      entity.radiusNorm -= entity.radialSpeed * simDt;
      entity.angle = normalizeAngle(entity.angle + entity.angularDrift * simDt);
      entity.spin += dt * 2.6;

      if (!entity.resolved && entity.radiusNorm <= cradleNorm + 0.028 && entity.radiusNorm >= cradleNorm - 0.045) {
        const consumed = resolveCradleCrossing(entity);
        if (consumed) {
          state.entities.splice(i, 1);
          continue;
        }
      }

      if (entity.radiusNorm <= hubNorm + 0.015) {
        resolveHubImpact(entity);
        state.entities.splice(i, 1);
      }
    }

    updateParticles(dt);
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

  /* -------------------- Canvas Rendering -------------------- */

  function drawBackground(timeSec) {
    ctx.fillStyle = "#060a13";
    ctx.fillRect(0, 0, layout.width, layout.height);

    const bgGrad = ctx.createRadialGradient(
      layout.centerX,
      layout.centerY,
      layout.hubRadius * 0.4,
      layout.centerX,
      layout.centerY,
      layout.dialRadius * 1.45
    );
    bgGrad.addColorStop(0, "rgba(22, 36, 66, 0.72)");
    bgGrad.addColorStop(0.6, "rgba(10, 17, 32, 0.55)");
    bgGrad.addColorStop(1, "rgba(5, 8, 16, 0)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, layout.width, layout.height);

    // Subtle twinkling stars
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

  function drawAstrolabeDial() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const R = layout.dialRadius;

    ctx.save();
    ctx.translate(cx, cy);

    // Stereographic azimuth spokes
    ctx.strokeStyle = "rgba(212, 168, 83, 0.11)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 12; i += 1) {
      const angle = (i / 12) * TAU;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * layout.hubRadius, Math.sin(angle) * layout.hubRadius);
      ctx.lineTo(Math.cos(angle) * R, Math.sin(angle) * R);
      ctx.stroke();
    }

    // Almucantar rings
    const ringScales = [0.58, 0.78, 0.94];
    for (let i = 0; i < ringScales.length; i += 1) {
      ctx.beginPath();
      ctx.arc(0, 0, R * ringScales[i], 0, TAU);
      ctx.strokeStyle = i === 1 ? "rgba(79, 209, 255, 0.12)" : "rgba(212, 168, 83, 0.16)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    // Off-center rotating Ecliptic Rete ring
    ctx.save();
    ctx.rotate(state.reteAngle);
    ctx.beginPath();
    ctx.arc(R * 0.14, 0, R * 0.56, 0, TAU);
    ctx.strokeStyle = "rgba(212, 168, 83, 0.24)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Outer engraved brass zodiac rim
    ctx.save();
    ctx.rotate(state.outerRingAngle);
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, TAU);
    ctx.strokeStyle = "rgba(212, 168, 83, 0.45)";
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

    // Orbiting Celestial Conjunction Star + faint alignment ray
    const conjX = Math.cos(state.conjunctionAngle) * R;
    const conjY = Math.sin(state.conjunctionAngle) * R;

    const rayGrad = ctx.createLinearGradient(0, 0, conjX, conjY);
    rayGrad.addColorStop(0, "rgba(79, 209, 255, 0.04)");
    rayGrad.addColorStop(1, "rgba(79, 209, 255, 0.28)");
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(conjX, conjY);
    ctx.strokeStyle = rayGrad;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#7ee8ff";
    ctx.shadowColor = "#4fd1ff";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(conjX, conjY, Math.max(4, R * 0.022), 0, TAU);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  function drawEscapementCradle() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const r = layout.cradleRadius;
    const shieldStart = state.cradleAngle + NOTCH_HALF_ANGLE;
    const shieldEnd = state.cradleAngle + TAU - NOTCH_HALF_ANGLE;

    ctx.save();
    ctx.translate(cx, cy);

    // Subtle sighting guide beam from the jewel notch
    const beamLen = layout.dialRadius * 0.94;
    const beamGrad = ctx.createLinearGradient(
      Math.cos(state.cradleAngle) * r,
      Math.sin(state.cradleAngle) * r,
      Math.cos(state.cradleAngle) * beamLen,
      Math.sin(state.cradleAngle) * beamLen
    );
    beamGrad.addColorStop(0, "rgba(242, 207, 126, 0.22)");
    beamGrad.addColorStop(1, "rgba(242, 207, 126, 0)");

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, beamLen, state.cradleAngle - NOTCH_HALF_ANGLE * 0.85, state.cradleAngle + NOTCH_HALF_ANGLE * 0.85);
    ctx.closePath();
    ctx.fillStyle = beamGrad;
    ctx.fill();

    // Solid brass shield arc
    ctx.beginPath();
    ctx.arc(0, 0, r, shieldStart, shieldEnd);
    ctx.strokeStyle = "#d4a853";
    ctx.lineWidth = Math.max(7, r * 0.11);
    ctx.lineCap = "round";
    ctx.stroke();

    // Inner bright brass highlight
    ctx.beginPath();
    ctx.arc(0, 0, r, shieldStart, shieldEnd);
    ctx.strokeStyle = "#fde6a2";
    ctx.lineWidth = Math.max(2, r * 0.032);
    ctx.lineCap = "round";
    ctx.stroke();

    // Glowing caliper tips framing the Jewel Notch
    const tipAngles = [state.cradleAngle - NOTCH_HALF_ANGLE, state.cradleAngle + NOTCH_HALF_ANGLE];
    for (let i = 0; i < tipAngles.length; i += 1) {
      const ta = tipAngles[i];
      const tx = Math.cos(ta) * r;
      const ty = Math.sin(ta) * r;
      ctx.fillStyle = "#7ee8ff";
      ctx.shadowColor = "#4fd1ff";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(tx, ty, Math.max(3.5, r * 0.055), 0, TAU);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  function drawCentralBearingHub() {
    const cx = layout.centerX;
    const cy = layout.centerY;
    const hr = layout.hubRadius;

    ctx.save();
    ctx.translate(cx, cy);

    // Outer brass bezel
    const bezelGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.25, hr * 0.15, 0, 0, hr);
    bezelGrad.addColorStop(0, "#fbe39d");
    bezelGrad.addColorStop(0.55, "#c69237");
    bezelGrad.addColorStop(1, "#5c3f11");

    ctx.beginPath();
    ctx.arc(0, 0, hr, 0, TAU);
    ctx.fillStyle = bezelGrad;
    ctx.fill();

    // Dark recessed jewel housing
    ctx.beginPath();
    ctx.arc(0, 0, hr * 0.72, 0, TAU);
    ctx.fillStyle = "#0a1120";
    ctx.fill();

    // Rotating balance wheel spokes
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

    // Central Ruby / Sapphire Last Bearing core
    const pulseReady = state.pulseCharge >= 100;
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
      const radius = Math.max(6, entity.sizeNorm * layout.dialRadius);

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
        const isSapphire = entity.kind === ENTITY_KIND.SAPPHIRE_BEARING;
        const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 1, 0, 0, radius);
        if (isSapphire) {
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.45, "#67e8f9");
          grad.addColorStop(1, "#0369a1");
          ctx.shadowColor = "rgba(79, 209, 255, 0.85)";
        } else {
          grad.addColorStop(0, "#fff8db");
          grad.addColorStop(0.5, "#f2cf7e");
          grad.addColorStop(1, "#9a6817");
          ctx.shadowColor = "rgba(242, 207, 126, 0.85)";
        }

        ctx.shadowBlur = 12;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, TAU);
        ctx.fill();

        // Precision brass ring collar around bearing
        ctx.shadowBlur = 0;
        ctx.strokeStyle = isSapphire ? "rgba(224, 242, 254, 0.85)" : "rgba(254, 243, 199, 0.85)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, radius * 0.62, 0, TAU);
        ctx.stroke();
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
    drawAstrolabeDial();
    drawEscapementCradle();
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
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerdown", handlePointerDown);

    dom.btnStart.addEventListener("click", startGame);
    dom.btnRestart.addEventListener("click", startGame);
    dom.btnRestartFromPause.addEventListener("click", startGame);
    dom.btnResume.addEventListener("click", togglePause);
    dom.btnPause.addEventListener("click", togglePause);
    dom.btnMute.addEventListener("click", toggleMute);
    dom.btnPulse.addEventListener("click", triggerChronoPulse);
  }

  function initGame() {
    state.stars = createStarfield(80);
    buildSealPips();
    resizeCanvas();
    bindEvents();
    updateOverlayVisibility();
    syncHUD();
    window.requestAnimationFrame(gameLoop);
  }

  initGame();
})();
