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
        MAINSPRING_COIL: "mainspring_coil",
    };
    const ENTITY_KIND = {
        STARLIGHT_BEARING: "starlight_bearing",
        MAINSPRING_COIL: "mainspring_coil",
    };

    const PATH_KIND = {
        SPIRAL_INWARD: "spiral_inward",
        ORBITAL_SWEEP: "orbital_sweep",
        PENDULUM_ARC: "pendulum_arc",
    };
    const PATH_KIND = {
        SPIRAL_INWARD: "spiral_inward",
        ORBITAL_SWEEP: "orbital_sweep",
        PENDULUM_ARC: "pendulum_arc",
    };

    const PALETTE = {
        brassBright: "#e5c579",
        brass: "#c29848",
        brassMid: "#9c732e",
        brassDark: "#5c4115",
        brassPatina: "#3a280c",
        steelLight: "#64748b",
        steel: "#334155",
        steelDark: "#1b2432",
        steelDeep: "#0f1520",
        enamel: "#101b2d",
        enamelDeep: "#09101c",
        enamelIvory: "#f2ead7",
        tealBright: "#5eead4",
        teal: "#2dd4bf",
        tealMid: "#14b8a6",
        tealDark: "#0f766e",
        cinder: "#d9534f",
        cinderGlow: "#f28b73",
    };
    const PALETTE = {
        brassBright: "#e5c579",
        brass: "#c29848",
        brassMid: "#9c732e",
        brassDark: "#5c4115",
        brassPatina: "#3a280c",
        steelLight: "#64748b",
        steel: "#334155",
        steelDark: "#1b2432",
        steelDeep: "#0f1520",
        enamel: "#101b2d",
        enamelDeep: "#09101c",
        enamelIvory: "#f2ead7",
        tealBright: "#5eead4",
        teal: "#2dd4bf",
        tealMid: "#14b8a6",
        tealDark: "#0f766e",
        cinder: "#d9534f",
        cinderGlow: "#f28b73",
    };

    const MOVEMENT_GEARS = [
        { xNorm: -0.45, yNorm: 0.34, radiusNorm: 0.2, teeth: 24, ratio: 0.35, material: "brass" },
        { xNorm: -0.18, yNorm: 0.25, radiusNorm: 0.14, teeth: 18, ratio: -0.5, material: "steel" },
        { xNorm: 0.37, yNorm: -0.34, radiusNorm: 0.18, teeth: 20, ratio: 0.42, material: "brass" },
        { xNorm: 0.54, yNorm: -0.13, radiusNorm: 0.11, teeth: 14, ratio: -0.68, material: "steel" },
        { xNorm: 0.4, yNorm: 0.36, radiusNorm: 0.16, teeth: 18, ratio: 0.48, material: "brass" },
    ];
    const MOVEMENT_GEARS = [
        { xNorm: -0.45, yNorm: 0.34, radiusNorm: 0.2, teeth: 24, ratio: 0.35, material: "brass" },
        { xNorm: -0.18, yNorm: 0.25, radiusNorm: 0.14, teeth: 18, ratio: -0.5, material: "steel" },
        { xNorm: 0.37, yNorm: -0.34, radiusNorm: 0.18, teeth: 20, ratio: 0.42, material: "brass" },
        { xNorm: 0.54, yNorm: -0.13, radiusNorm: 0.11, teeth: 14, ratio: -0.68, material: "steel" },
        { xNorm: 0.4, yNorm: 0.36, radiusNorm: 0.16, teeth: 18, ratio: 0.48, material: "brass" },
    ];

    const WATER_PHASE_DURATION = 10;
    const WATER_PHASE_NAMES = ["LOW EBB", "RISING", "HIGH SURGE", "RECEDING"];
    const LEVER_SUBMERGE_LEVEL = 0.56;
    const WATER_PHASE_DURATION = 10;
    const WATER_PHASE_NAMES = ["LOW EBB", "RISING", "HIGH SURGE", "RECEDING"];
    const LEVER_SUBMERGE_LEVEL = 0.56;

    const LEVELS = [
        {
            level: 1,
            name: "First Watch",
            name: "The Waking Gear",
            ringCount: 2,
            dawnDuration: 45,
            tolerance: 0.2,
            waterSpeed: 0.65,
            waterTorque: 0.08,
            spawnInterval: 1.85,
            cinderRatio: 0.45,
            starBearingTargets: [-Math.PI / 2, Math.PI / 4],
            initialOffsets: [-1.15, 1.35],
            dawnDuration: 65,
            tolerance: 0.22,
            springPaths: [PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.12,
            maxActiveSprings: 1,
            spawnInterval: 2.3,
            hazardRatio: 0.48,
            telegraphDuration: 1.4,
            waterSchedule: "single_surge",
            waterTorque: 0.05,
            submergedEffect: "SLOW_ROTATION",
            submergedSpeedFactor: 0.55,
            submergedLabel: "SLOW ROTATION (55%)",
            completionCondition: "Lock both star-bearings to wake the gear.",
            introSubtitle:
                "Align each ring to its star-bearing and press Space / Release. One 10s surge slows rotation.",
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
            name: "The Flooded Escapement",
            ringCount: 2,
            starBearingTargets: [-Math.PI * 0.72, Math.PI * 0.18],
            initialOffsets: [1.45, -1.6],
            dawnDuration: 68,
            tolerance: 0.18,
            springPaths: [PATH_KIND.SPIRAL_INWARD, PATH_KIND.ORBITAL_SWEEP],
            springSpeed: 0.16,
            maxActiveSprings: 2,
            spawnInterval: 1.75,
            hazardRatio: 0.58,
            telegraphDuration: 1.3,
            waterSchedule: "repeated_surges",
            waterTorque: 0.11,
            submergedEffect: "RELEASE_UNAVAILABLE",
            submergedSpeedFactor: 0.8,
            submergedLabel: "RELEASE JAMMED",
            completionCondition: "Lock both bearings between repeated flood surges.",
            introSubtitle:
                "Repeated 10s surges submerge the lower lever & jam Release. A second spring sweeps orbitally.",
        },
        {
            level: 3,
            name: "Meridian Drift",
            name: "The Slipping Spring",
            ringCount: 3,
            dawnDuration: 60,
            tolerance: 0.15,
            waterSpeed: 1.15,
            waterTorque: 0.2,
            spawnInterval: 1.32,
            cinderRatio: 0.62,
            starBearingTargets: [-Math.PI * 0.5, Math.PI * 0.08, -Math.PI * 0.88],
            initialOffsets: [-1.4, 1.65, -1.3],
            dawnDuration: 75,
            tolerance: 0.14,
            springPaths: [PATH_KIND.PENDULUM_ARC, PATH_KIND.ORBITAL_SWEEP, PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.21,
            maxActiveSprings: 2,
            spawnInterval: 1.45,
            hazardRatio: 0.65,
            telegraphDuration: 1.38,
            waterSchedule: "repeated_surges",
            waterTorque: 0.16,
            submergedEffect: "SLOW_ROTATION",
            submergedSpeedFactor: 0.42,
            submergedLabel: "HEAVY DRAG (42%)",
            completionCondition: "Lock all 3 star-bearings despite fast crossing springs.",
            introSubtitle:
                "Faster springs, tighter tolerance & telegraphed crossings. Surge applies heavy drag.",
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
            name: "The Dawn Triangulation",
            ringCount: 3,
            starBearingTargets: [-Math.PI * 0.5, Math.PI / 6, (-Math.PI * 5) / 6],
            initialOffsets: [1.75, -1.55, 1.45],
            dawnDuration: 85,
            tolerance: 0.13,
            springPaths: [PATH_KIND.PENDULUM_ARC, PATH_KIND.ORBITAL_SWEEP, PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.23,
            maxActiveSprings: 3,
            spawnInterval: 1.2,
            hazardRatio: 0.68,
            telegraphDuration: 1.25,
            waterSchedule: "repeated_surges",
            waterTorque: 0.2,
            submergedEffect: "LOWER_ROUTE_LOCKED",
            submergedSpeedFactor: 0.85,
            submergedLabel: "LOWER ROUTE JAMMED (USE UPPER / PULSE)",
            completionCondition: "Complete the final three-bearing lock before dawn.",
            introSubtitle:
                "Final 3-bearing lock! Multiple springs & surges: use the exposed upper arc or Pulse when flooded.",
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
    const LEVELS = [
        {
            level: 1,
            name: "The Waking Gear",
            ringCount: 2,
            requiredLocks: 2,
            starBearingTargets: [-Math.PI / 2, Math.PI / 4],
            initialOffsets: [-1.15, 1.35],
            dawnDuration: 65,
            tolerance: 0.22,
            springPaths: [PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.12,
            maxActiveSprings: 1,
            spawnInterval: 2.3,
            hazardRatio: 0.48,
            telegraphDuration: 1.4,
            waterSchedule: "single_surge",
            waterTorque: 0.05,
            submergedEffect: "SLOW_ROTATION",
            submergedSpeedFactor: 0.55,
            submergedLabel: "SLOW ROTATION (55%)",
            completionCondition: "Lock both star-bearings to wake the gear.",
            introSubtitle:
                "Align each ring to its star-bearing and press Space / Release. One 10s surge slows rotation.",
        },
        {
            level: 2,
            name: "The Flooded Escapement",
            ringCount: 2,
            requiredLocks: 2,
            starBearingTargets: [-Math.PI * 0.72, Math.PI * 0.18],
            initialOffsets: [1.45, -1.6],
            dawnDuration: 68,
            tolerance: 0.18,
            springPaths: [PATH_KIND.SPIRAL_INWARD, PATH_KIND.ORBITAL_SWEEP],
            springSpeed: 0.16,
            maxActiveSprings: 2,
            spawnInterval: 1.75,
            hazardRatio: 0.58,
            telegraphDuration: 1.3,
            waterSchedule: "repeated_surges",
            waterTorque: 0.11,
            submergedEffect: "RELEASE_UNAVAILABLE",
            submergedSpeedFactor: 0.8,
            submergedLabel: "RELEASE JAMMED",
            completionCondition: "Lock both bearings between repeated flood surges.",
            introSubtitle:
                "Repeated 10s surges submerge the lower lever & jam Release. A second spring sweeps orbitally.",
        },
        {
            level: 3,
            name: "The Slipping Spring",
            ringCount: 3,
            requiredLocks: 3,
            starBearingTargets: [-Math.PI * 0.5, Math.PI * 0.08, -Math.PI * 0.88],
            initialOffsets: [-1.4, 1.65, -1.3],
            dawnDuration: 75,
            tolerance: 0.14,
            springPaths: [PATH_KIND.PENDULUM_ARC, PATH_KIND.ORBITAL_SWEEP, PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.21,
            maxActiveSprings: 2,
            spawnInterval: 1.45,
            hazardRatio: 0.65,
            telegraphDuration: 1.38,
            waterSchedule: "repeated_surges",
            waterTorque: 0.16,
            submergedEffect: "SLOW_ROTATION",
            submergedSpeedFactor: 0.42,
            submergedLabel: "HEAVY DRAG (42%)",
            completionCondition: "Lock all 3 star-bearings despite fast crossing springs.",
            introSubtitle:
                "Faster springs, tighter tolerance & telegraphed crossings. Surge applies heavy drag.",
        },
        {
            level: 4,
            name: "The Dawn Triangulation",
            ringCount: 3,
            requiredLocks: 3,
            starBearingTargets: [-Math.PI * 0.5, Math.PI / 6, (-Math.PI * 5) / 6],
            initialOffsets: [1.75, -1.55, 1.45],
            dawnDuration: 85,
            tolerance: 0.13,
            springPaths: [PATH_KIND.PENDULUM_ARC, PATH_KIND.ORBITAL_SWEEP, PATH_KIND.SPIRAL_INWARD],
            springSpeed: 0.23,
            maxActiveSprings: 3,
            spawnInterval: 1.2,
            hazardRatio: 0.68,
            telegraphDuration: 1.25,
            waterSchedule: "repeated_surges",
            waterTorque: 0.2,
            submergedEffect: "LOWER_ROUTE_LOCKED",
            submergedSpeedFactor: 0.85,
            submergedLabel: "LOWER ROUTE JAMMED (USE UPPER / PULSE)",
            completionCondition: "Complete the final three-bearing lock before dawn.",
            introSubtitle:
                "Final 3-bearing lock! Multiple springs & surges: use the exposed upper arc or Pulse when flooded.",
        },
    ];

    const STORAGE_KEY_BEST = "the_last_bearing_best_score_v2";
    const MAX_INTEGRITY = 5;
    const LOCK_DWELL_SECONDS = 0.42;
    const TAU = Math.PI * 2;
    const STORAGE_KEY_BEST = "the_last_bearing_best_score_v2";
    const STORAGE_KEY_PROGRESS = "the_last_bearing_run_progress_v1";
    const MAX_INTEGRITY = 5;
    const LOCK_DWELL_SECONDS = 0.42;
    const TAU = Math.PI * 2;

    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");

    const dom = {
        hudLevel: document.getElementById("hudLevel"),
        hudDawn: document.getElementById("hudDawn"),
        hudTargetBearing: document.getElementById("hudTargetBearing"),
        hudAligned: document.getElementById("hudAligned"),
        hudWaterState: document.getElementById("hudWaterState"),
        hudNextSurge: document.getElementById("hudNextSurge"),
        hudLeverState: document.getElementById("hudLeverState"),
        hudScore: document.getElementById("hudScore"),
        hudBest: document.getElementById("hudBest"),
        hudSeals: document.getElementById("hudSeals"),
        hudTriangulation: document.getElementById("hudTriangulation"),
        hudRingPills: document.getElementById("hudRingPills"),
        playFooter: document.getElementById("playFooter"),
        btnPrecision: document.getElementById("btnPrecision"),
        btnRelease: document.getElementById("btnRelease"),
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
    const dom = {
        hudLevel: document.getElementById("hudLevel"),
        hudDawn: document.getElementById("hudDawn"),
        hudTargetBearing: document.getElementById("hudTargetBearing"),
        hudAligned: document.getElementById("hudAligned"),
        hudWaterState: document.getElementById("hudWaterState"),
        hudNextSurge: document.getElementById("hudNextSurge"),
        hudLeverState: document.getElementById("hudLeverState"),
        hudScore: document.getElementById("hudScore"),
        hudBest: document.getElementById("hudBest"),
        hudSeals: document.getElementById("hudSeals"),
        hudTriangulation: document.getElementById("hudTriangulation"),
        hudRingPills: document.getElementById("hudRingPills"),
        levelBriefing: document.getElementById("levelBriefing"),
        briefingTitle: document.getElementById("briefingTitle"),
        briefingText: document.getElementById("briefingText"),
        playFooter: document.getElementById("playFooter"),
        btnPrecision: document.getElementById("btnPrecision"),
        btnRelease: document.getElementById("btnRelease"),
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
        btnContinue: document.getElementById("btnContinue"),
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
        levelCompleteCleanBonus: document.getElementById("levelCompleteCleanBonus"),
        levelCompleteAccuracy: document.getElementById("levelCompleteAccuracy"),
        levelCompletePenalties: document.getElementById("levelCompletePenalties"),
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
        victoryAccuracy: document.getElementById("victoryAccuracy"),
        victoryPenalties: document.getElementById("victoryPenalties"),
    };

    const layout = {
        width: 0,
        height: 0,
        dpr: 1,
        centerX: 0,
        centerY: 0,
        dialRadius: 230,
        hubRadius: 32,
        ringRadii: [],
    };
    const layout = {
        width: 0,
        height: 0,
        dpr: 1,
        centerX: 0,
        centerY: 0,
        dialRadius: 230,
        hubRadius: 32,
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
        waterSystem: {
            phaseIndex: 0,
            phaseName: "LOW EBB",
            phaseElapsed: 0,
            phaseCountdown: WATER_PHASE_DURATION,
            nextSurgeCountdown: WATER_PHASE_DURATION * 2,
            waterLevel: 0.16,
            leverSubmerged: false,
            leverAngle: 0,
            singleSurgeDone: false,
            blockedFeedbackTimer: 0,
        },
        levelIntro: {
            title: "",
            subtitle: "",
            timer: 0,
            duration: 4.5,
        },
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
            release: 0,
            ringBump: [],
        },
        triangulationState: {
            inToleranceCount: 0,
            allReady: false,
            rejectedTimer: 0,
            successTimer: 0,
        },
        fineMode: false,
        score: 0,
        bestScore: loadBestScore(),
        integrity: MAX_INTEGRITY,
        activeRingIndex: 0,
        pulseCharge: 40,
        pulseWave: null,
        calmTimer: 0,
        spawnTimer: 1.0,
        gearClock: 0,
        escapementPhase: 0,
        outerRingAngle: 0,
        hubSpinAngle: 0,
        screenShake: 0,
        flashAlpha: 0,
        flashColor: PALETTE.brassBright,
        muted: false,
        keys: {
            left: false,
            right: false,
            shift: false,
            holdTime: 0,
        },
        pointer: {
            isDown: false,
            pointerId: null,
            lastAngle: 0,
        },
        entities: [],
        particles: [],
        impactEffects: [],
        floatingTexts: [],
        stars: [],
    };
    const state = {
        mode: GAME_STATE.TITLE,
        currentLevel: 1,
        elapsedTime: 0,
        totalElapsedTime: 0,
        timeUntilDawn: LEVELS[0].dawnDuration,
        dawnDuration: LEVELS[0].dawnDuration,
        waterPhase: 0,
        waterSystem: {
            phaseIndex: 0,
            phaseName: WATER_PHASE_NAMES[0],
            phaseElapsed: 0,
            phaseCountdown: WATER_PHASE_DURATION,
            nextSurgeCountdown: WATER_PHASE_DURATION * 2,
            waterLevel: 0.16,
            leverSubmerged: false,
            leverAngle: 0,
            singleSurgeDone: false,
            blockedFeedbackTimer: 0,
        },
        levelStats: {
            impactsTaken: 0,
            failedReleases: 0,
            penaltiesApplied: 0,
            accuracySum: 0,
            locksScored: 0,
        },
        runStats: {
            penaltiesApplied: 0,
            accuracySum: 0,
            locksScored: 0,
        },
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
            release: 0,
            ringBump: [],
        },
        triangulationState: {
            inToleranceCount: 0,
            allReady: false,
            rejectedTimer: 0,
            successTimer: 0,
        },
        fineMode: false,
        score: 0,
        bestScore: loadBestScore(),
        integrity: MAX_INTEGRITY,
        activeRingIndex: 0,
        pulseCharge: 40,
        pulseWave: null,
        calmTimer: 0,
        spawnTimer: 1.0,
        gearClock: 0,
        escapementPhase: 0,
        outerRingAngle: 0,
        hubSpinAngle: 0,
        screenShake: 0,
        flashAlpha: 0,
        flashColor: PALETTE.brassBright,
        muted: false,
        keys: {
            left: false,
            right: false,
            shift: false,
            holdTime: 0,
        },
        pointer: {
            isDown: false,
            pointerId: null,
            lastAngle: 0,
        },
        entities: [],
        particles: [],
        impactEffects: [],
        floatingTexts: [],
        stars: [],
    };

    let audioCtx = null;
    let lastTimestamp = 0;
    let audioCtx = null;
    let lastTimestamp = 0;

    /* -------------------- Initialization & Persistence -------------------- */
    /* -------------------- Initialization & Persistence -------------------- */

    function loadBestScore() {
        try {
            const saved = Number(localStorage.getItem(STORAGE_KEY_BEST));
            return Number.isFinite(saved) && saved > 0 ? Math.floor(saved) : 0;
        } catch {
            return 0;
        }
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
                        size: 0.6 + Math.random() * 1.5,
                        alpha: 0.25 + Math.random() * 0.65,
                        twinkleSpeed: 0.9 + Math.random() * 2.1,
                        phase: Math.random() * TAU,
                    });
                }
                return stars;
                function savePlaythroughProgress(nextLevelNumber) {
                    try {
                        const payload = {
                            currentLevel: nextLevelNumber,
                            score: state.score,
                            totalElapsedTime: state.totalElapsedTime,
                            integrity: state.integrity,
                            pulseCharge: state.pulseCharge,
                            runStats: state.runStats,
                        };
                        localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(payload));
                    } catch {
                        // Ignore storage errors in restricted environments.
                    }
                }

                function buildSealPips() {
                    dom.hudSeals.innerHTML = "";
                    for (let i = 0; i < MAX_INTEGRITY; i += 1) {
                        const pip = document.createElement("span");
                        pip.className = "seal-pip";
                        dom.hudSeals.appendChild(pip);
                    }
                    function loadPlaythroughProgress() {
                        try {
                            const raw = localStorage.getItem(STORAGE_KEY_PROGRESS);
                            if (!raw) return null;
                            const parsed = JSON.parse(raw);
                            if (
                                !parsed ||
                                typeof parsed.currentLevel !== "number" ||
                                parsed.currentLevel < 1 ||
                                parsed.currentLevel > LEVELS.length
                            ) {
                                return null;
                            }
                            return parsed;
                        } catch {
                            return null;
                        }
                    }

                    function buildRingPills(ringCount) {
                        dom.hudRingPills.innerHTML = "";
                        for (let i = 0; i < ringCount; i += 1) {
                            const pill = document.createElement("span");
                            pill.className = "ring-pill";
                            dom.hudRingPills.appendChild(pill);
                        }
                        function clearPlaythroughProgress() {
                            try {
                                localStorage.removeItem(STORAGE_KEY_PROGRESS);
                            } catch {
                                // Ignore storage errors in restricted environments.
                            }
                        }

                        function computeRingRadii(ringCount) {
                            const minRadius = layout.hubRadius * 1.85;
                            const maxRadius = layout.dialRadius * 0.82;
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
                            function refreshContinueButton() {
                                const saved = loadPlaythroughProgress();
                                if (saved && saved.currentLevel > 1) {
                                    dom.btnContinue.textContent = `CONTINUE WATCH ${saved.currentLevel}`;
                                    dom.btnContinue.classList.remove("hidden");
                                } else {
                                    dom.btnContinue.classList.add("hidden");
                                }
                            }

                            function resizeCanvas() {
                                const rect = canvas.getBoundingClientRect();
                                const width = Math.max(320, Math.floor(rect.width || window.innerWidth));
                                const height = Math.max(320, Math.floor(rect.height || window.innerHeight));
                                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                                function createStarfield(count) {
                                    const stars = [];
                                    for (let i = 0; i < count; i += 1) {
                                        stars.push({
                                            xNorm: Math.random(),
                                            yNorm: Math.random(),
                                            size: 0.6 + Math.random() * 1.5,
                                            alpha: 0.25 + Math.random() * 0.65,
                                            twinkleSpeed: 0.9 + Math.random() * 2.1,
                                            phase: Math.random() * TAU,
                                        });
                                    }
                                    return stars;
                                }

                                canvas.width = Math.floor(width * dpr);
                                canvas.height = Math.floor(height * dpr);
                                function buildSealPips() {
                                    dom.hudSeals.innerHTML = "";
                                    for (let i = 0; i < MAX_INTEGRITY; i += 1) {
                                        const pip = document.createElement("span");
                                        pip.className = "seal-pip";
                                        dom.hudSeals.appendChild(pip);
                                    }
                                }

                                layout.width = width;
                                layout.height = height;
                                layout.dpr = dpr;
                                function buildRingPills(ringCount) {
                                    dom.hudRingPills.innerHTML = "";
                                    for (let i = 0; i < ringCount; i += 1) {
                                        const pill = document.createElement("span");
                                        pill.className = "ring-pill";
                                        dom.hudRingPills.appendChild(pill);
                                    }
                                }

                                const isCompact = width <= 700;
                                const topHudClearance = isCompact ? 96 : 68;
                                const bottomFooterClearance = isCompact ? 56 : 52;
                                const usableHeight = Math.max(200, height - topHudClearance - bottomFooterClearance);
                                const usableWidth = Math.max(220, width - 24);
                                function computeRingRadii(ringCount) {
                                    const minRadius = layout.hubRadius * 1.85;
                                    const maxRadius = layout.dialRadius * 0.82;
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

                                // Extra headroom inside usableHeight so the 12-o'clock pocketwatch crown never clips the HUD.
                                const maxRadiusVertical = usableHeight / 2.38;
                                const maxRadiusHorizontal = usableWidth / 2.28;
                                function resizeCanvas() {
                                    const rect = canvas.getBoundingClientRect();
                                    const width = Math.max(320, Math.floor(rect.width || window.innerWidth));
                                    const height = Math.max(320, Math.floor(rect.height || window.innerHeight));
                                    const dpr = Math.min(window.devicePixelRatio || 1, 2);

                                    layout.dialRadius = Math.max(88, Math.min(maxRadiusVertical, maxRadiusHorizontal));
                                    layout.centerX = width * 0.5;
                                    layout.centerY = topHudClearance + usableHeight * 0.54;
                                    layout.hubRadius = layout.dialRadius * 0.145;
                                    canvas.width = Math.floor(width * dpr);
                                    canvas.height = Math.floor(height * dpr);

                                    const cfg = getLevelConfig(state.currentLevel);
                                    layout.ringRadii = computeRingRadii(cfg.ringCount);
                                }
                                layout.width = width;
                                layout.height = height;
                                layout.dpr = dpr;

                                function getLevelConfig(levelNumber) {
                                    const index = Math.max(0, Math.min(LEVELS.length - 1, levelNumber - 1));
                                    return LEVELS[index];
                                }
                                const isCompact = width <= 700;
                                const topHudClearance = isCompact ? 102 : 70;
                                const bottomFooterClearance = isCompact ? 132 : 60;
                                const usableHeight = Math.max(180, height - topHudClearance - bottomFooterClearance);
                                const usableWidth = Math.max(220, width - 24);

                                /* -------------------- Procedural Web Audio -------------------- */
                                const maxRadiusVertical = usableHeight / 2.38;
                                const maxRadiusHorizontal = usableWidth / 2.28;

                                function ensureAudioContext() {
                                    if (state.muted) return null;
                                    if (!audioCtx) {
                                        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
                                        if (!AudioContextCtor) return null;
                                        audioCtx = new AudioContextCtor();
                                    }
                                    if (audioCtx.state === "suspended") {
                                        audioCtx.resume().catch(() => { });
                                    }
                                    return audioCtx;
                                    layout.dialRadius = Math.max(82, Math.min(maxRadiusVertical, maxRadiusHorizontal));
                                    layout.centerX = width * 0.5;
                                    layout.centerY = topHudClearance + usableHeight * 0.52;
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
                                        audioCtx.resume().catch(() => { });
                                    }
                                    return audioCtx;
                                }

                                function playTone(freqStart, freqEnd, duration, type, volume) {
                                    const ac = ensureAudioContext();
                                    if (!ac || state.muted) return;
                                    function playTone(freqStart, freqEnd, duration, type, volume) {
                                        const ac = ensureAudioContext();
                                        if (!ac || state.muted) return;

                                        const now = ac.currentTime;
                                        const osc = ac.createOscillator();
                                        const gain = ac.createGain();
                                        const now = ac.currentTime;
                                        const osc = ac.createOscillator();
                                        const gain = ac.createGain();

                                        osc.type = type;
                                        osc.frequency.setValueAtTime(freqStart, now);
                                        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
                                        osc.type = type;
                                        osc.frequency.setValueAtTime(freqStart, now);
                                        osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);

                                        gain.gain.setValueAtTime(0.0001, now);
                                        gain.gain.linearRampToValueAtTime(volume, now + 0.012);
                                        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
                                        gain.gain.setValueAtTime(0.0001, now);
                                        gain.gain.linearRampToValueAtTime(volume, now + 0.012);
                                        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

                                        osc.connect(gain);
                                        gain.connect(ac.destination);
                                        osc.connect(gain);
                                        gain.connect(ac.destination);

                                        osc.start(now);
                                        osc.stop(now + duration + 0.02);
                                    }
                                    osc.start(now);
                                    osc.stop(now + duration + 0.02);
                                }

                                function playSound(effect) {
                                    if (state.muted) return;
                                    switch (effect) {
                                        case "ring_lock":
                                            playTone(540, 1080, 0.22, "triangle", 0.1);
                                            playTone(810, 1350, 0.24, "sine", 0.07);
                                            break;
                                        case "tolerance_enter":
                                            playTone(620, 740, 0.08, "sine", 0.055);
                                            break;
                                        case "release_rejected":
                                            playTone(195, 92, 0.18, "sawtooth", 0.09);
                                            playTone(145, 78, 0.2, "square", 0.06);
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
                                    function playSound(effect) {
                                        if (state.muted) return;
                                        switch (effect) {
                                            case "ring_lock":
                                                playTone(540, 1080, 0.22, "triangle", 0.1);
                                                playTone(810, 1350, 0.24, "sine", 0.07);
                                                break;
                                            case "tolerance_enter":
                                                playTone(620, 740, 0.08, "sine", 0.055);
                                                break;
                                            case "release_rejected":
                                                playTone(195, 92, 0.18, "sawtooth", 0.09);
                                                playTone(145, 78, 0.2, "square", 0.06);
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
                                    /* -------------------- Math & Formatting Helpers -------------------- */

                                    function normalizeAngle(angle) {
                                        let a = angle % TAU;
                                        if (a > Math.PI) a -= TAU;
                                        if (a < -Math.PI) a += TAU;
                                        return a;
                                    }
                                    function normalizeAngle(angle) {
                                        let a = angle % TAU;
                                        if (a > Math.PI) a -= TAU;
                                        if (a < -Math.PI) a += TAU;
                                        return a;
                                    }

                                    function angleDiff(a, b) {
                                        return Math.abs(normalizeAngle(a - b));
                                    }
                                    function angleDiff(a, b) {
                                        return Math.abs(normalizeAngle(a - b));
                                    }

                                    function angleToCompassDegrees(angleRad) {
                                        // 0° at 12 o'clock (-PI/2), increasing clockwise 0..359
                                        const deg = Math.round(((angleRad + Math.PI / 2) * 180) / Math.PI);
                                        return ((deg % 360) + 360) % 360;
                                    }
                                    function angleToCompassDegrees(angleRad) {
                                        const deg = Math.round(((angleRad + Math.PI / 2) * 180) / Math.PI);
                                        return ((deg % 360) + 360) % 360;
                                    }

                                    function formatCountdown(seconds) {
                                        const clamped = Math.max(0, Math.ceil(seconds));
                                        const mins = Math.floor(clamped / 60);
                                        const secs = clamped % 60;
                                        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
                                    }
                                    function formatCountdown(seconds) {
                                        const clamped = Math.max(0, Math.ceil(seconds));
                                        const mins = Math.floor(clamped / 60);
                                        const secs = clamped % 60;
                                        return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
                                    }

                                    function describeWaterState() {
                                        if (state.calmTimer > 0) return "CALM";
                                        const s = Math.sin(state.waterPhase);
                                        const ds = Math.cos(state.waterPhase);
                                        if (s > 0.72) return "HIGH CREST";
                                        if (s < -0.72) return "LOW EBB";
                                        return ds >= 0 ? "RISING" : "EBBING";
                                        if (state.calmTimer > 0) return `CALM ${Math.ceil(state.calmTimer)}s`;
                                        const secs = Math.max(0, Math.ceil(state.waterSystem.phaseCountdown));
                                        if (state.waterSystem.singleSurgeDone) return "LOW EBB";
                                        return `${state.waterSystem.phaseName} ${secs}s`;
                                    }
                                    function describeWaterState() {
                                        if (state.calmTimer > 0) return `CALM ${Math.ceil(state.calmTimer)}s`;
                                        const secs = Math.max(0, Math.ceil(state.waterSystem.phaseCountdown));
                                        if (state.waterSystem.singleSurgeDone) return "LOW EBB";
                                        return `${state.waterSystem.phaseName} ${secs}s`;
                                    }

                                    /* -------------------- State Transitions & Level Setup -------------------- */
                                    /* -------------------- State Transitions & Level Setup -------------------- */

                                    function isGameplayInputActive() {
                                        return state.mode === GAME_STATE.ACTIVE_LEVEL;
                                    }
                                    function isGameplayInputActive() {
                                        return state.mode === GAME_STATE.ACTIVE_LEVEL;
                                    }

                                    function stopLevelInput() {
                                        state.keys.left = false;
                                        state.keys.right = false;
                                        state.keys.shift = false;
                                        state.keys.holdTime = 0;
                                        state.pointer.isDown = false;
                                        state.pointer.pointerId = null;
                                    }
                                    function stopLevelInput() {
                                        state.keys.left = false;
                                        state.keys.right = false;
                                        state.keys.shift = false;
                                        state.keys.holdTime = 0;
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
                                            state.waterSystem = {
                                                phaseIndex: 0,
                                                phaseName: WATER_PHASE_NAMES[0],
                                                phaseElapsed: 0,
                                                phaseCountdown: WATER_PHASE_DURATION,
                                                nextSurgeCountdown: WATER_PHASE_DURATION * 2,
                                                waterLevel: 0.16,
                                                leverSubmerged: false,
                                                leverAngle: 0,
                                                singleSurgeDone: false,
                                                blockedFeedbackTimer: 0,
                                            };
                                            state.levelIntro = {
                                                title: `WATCH ${cfg.level}: ${cfg.name.toUpperCase()}`,
                                                subtitle: cfg.introSubtitle,
                                                timer: 4.8,
                                                duration: 4.8,
                                            };
                                            state.calmTimer = 0;
                                            state.pulseWave = null;
                                            state.spawnTimer = 0.85;
                                            state.activeRingIndex = 0;
                                            state.entities = [];
                                            state.particles = [];
                                            state.impactEffects = [];
                                            state.floatingTexts = [];
                                            state.screenShake = 0;
                                            state.flashAlpha = 0;
                                            function setupLevel(levelNumber) {
                                                const cfg = getLevelConfig(levelNumber);
                                                state.currentLevel = cfg.level;
                                                state.elapsedTime = 0;
                                                state.timeUntilDawn = cfg.dawnDuration;
                                                state.dawnDuration = cfg.dawnDuration;
                                                state.waterPhase = 0;
                                                state.waterSystem = {
                                                    phaseIndex: 0,
                                                    phaseName: WATER_PHASE_NAMES[0],
                                                    phaseElapsed: 0,
                                                    phaseCountdown: WATER_PHASE_DURATION,
                                                    nextSurgeCountdown: WATER_PHASE_DURATION * 2,
                                                    waterLevel: 0.16,
                                                    leverSubmerged: false,
                                                    leverAngle: 0,
                                                    singleSurgeDone: false,
                                                    blockedFeedbackTimer: 0,
                                                };
                                                state.levelStats = {
                                                    impactsTaken: 0,
                                                    failedReleases: 0,
                                                    penaltiesApplied: 0,
                                                    accuracySum: 0,
                                                    locksScored: 0,
                                                };
                                                state.calmTimer = 0;
                                                state.pulseWave = null;
                                                state.spawnTimer = 0.85;
                                                state.activeRingIndex = 0;
                                                state.entities = [];
                                                state.particles = [];
                                                state.impactEffects = [];
                                                state.floatingTexts = [];
                                                state.screenShake = 0;
                                                state.flashAlpha = 0;

                                                state.ringAngles = [];
                                                state.targetBearings = [];
                                                state.springPositions = [];
                                                state.collisionCooldowns = {
                                                    damage: 0,
                                                    pulse: 0,
                                                    release: 0,
                                                    ringBump: [],
                                                };
                                                state.triangulationState = {
                                                    inToleranceCount: 0,
                                                    allReady: false,
                                                    rejectedTimer: 0,
                                                    successTimer: 0,
                                                };
                                                state.alignmentState = {
                                                    tolerance: cfg.tolerance,
                                                    rings: [],
                                                    alignedCount: 0,
                                                    lockedCount: 0,
                                                    allAligned: false,
                                                };
                                                state.ringAngles = [];
                                                state.targetBearings = [];
                                                state.springPositions = [];
                                                state.collisionCooldowns = {
                                                    damage: 0,
                                                    pulse: 0,
                                                    release: 0,
                                                    ringBump: [],
                                                };
                                                state.triangulationState = {
                                                    inToleranceCount: 0,
                                                    allReady: false,
                                                    rejectedTimer: 0,
                                                    successTimer: 0,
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
                                                    const target = normalizeAngle(cfg.starBearingTargets[i]);
                                                    const startAngle = normalizeAngle(target + cfg.initialOffsets[i]);
                                                    for (let i = 0; i < cfg.ringCount; i += 1) {
                                                        const target = normalizeAngle(cfg.starBearingTargets[i]);
                                                        const startAngle = normalizeAngle(target + cfg.initialOffsets[i]);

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

                                                    buildRingPills(cfg.ringCount);
                                                    layout.ringRadii = computeRingRadii(cfg.ringCount);
                                                    recomputeAlignmentSummary();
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

                                                function startGame() {
                                                    ensureAudioContext();
                                                    state.score = 0;
                                                    state.totalElapsedTime = 0;
                                                    state.integrity = MAX_INTEGRITY;
                                                    state.pulseCharge = 40;
                                                    setupLevel(1);
                                                    transitionToState(GAME_STATE.ACTIVE_LEVEL);
                                                }
                                                dom.briefingTitle.textContent = `WATCH ${cfg.level} — ${cfg.name.toUpperCase()}`;
                                                dom.briefingText.textContent = `${cfg.completionCondition} ${cfg.introSubtitle}`;

                                                function restartGame() {
                                                    stopLevelInput();
                                                    startGame();
                                                    buildRingPills(cfg.ringCount);
                                                    layout.ringRadii = computeRingRadii(cfg.ringCount);
                                                    recomputeAlignmentSummary();
                                                }

                                                function startGame() {
                                                    ensureAudioContext();
                                                    clearPlaythroughProgress();
                                                    state.score = 0;
                                                    state.totalElapsedTime = 0;
                                                    state.integrity = MAX_INTEGRITY;
                                                    state.pulseCharge = 40;
                                                    state.runStats = {
                                                        penaltiesApplied: 0,
                                                        accuracySum: 0,
                                                        locksScored: 0,
                                                    };
                                                    setupLevel(1);
                                                    savePlaythroughProgress(1);
                                                    transitionToState(GAME_STATE.ACTIVE_LEVEL);
                                                }

                                                function continueSavedRun() {
                                                    const saved = loadPlaythroughProgress();
                                                    if (!saved) {
                                                        startGame();
                                                        return;
                                                    }
                                                    ensureAudioContext();
                                                    state.score = Math.max(0, Math.floor(saved.score || 0));
                                                    state.totalElapsedTime = Math.max(0, Number(saved.totalElapsedTime) || 0);
                                                    state.integrity = Math.max(1, Math.min(MAX_INTEGRITY, Math.floor(saved.integrity || MAX_INTEGRITY)));
                                                    state.pulseCharge = Math.max(0, Math.min(100, Number(saved.pulseCharge) || 40));
                                                    state.runStats = {
                                                        penaltiesApplied: (saved.runStats && saved.runStats.penaltiesApplied) || 0,
                                                        accuracySum: (saved.runStats && saved.runStats.accuracySum) || 0,
                                                        locksScored: (saved.runStats && saved.runStats.locksScored) || 0,
                                                    };
                                                    setupLevel(saved.currentLevel);
                                                    transitionToState(GAME_STATE.ACTIVE_LEVEL);
                                                }

                                                function pauseGame() {
                                                    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
                                                    transitionToState(GAME_STATE.PAUSED);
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

                                                    function resumeGame() {
                                                        if (state.mode !== GAME_STATE.PAUSED) return;
                                                        transitionToState(GAME_STATE.ACTIVE_LEVEL);
                                                        function applyScorePenalty(points, label, x, y) {
                                                            const deducted = Math.min(state.score, Math.max(0, Math.floor(points)));
                                                            state.score = Math.max(0, state.score - points);
                                                            state.levelStats.penaltiesApplied += points;
                                                            state.runStats.penaltiesApplied += points;
                                                            addFloatingText(x, y, `${label} -${deducted > 0 ? deducted : points}`, PALETTE.cinderGlow);
                                                        }

                                                        function completeLevel() {
                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
                                                            const cfg = getLevelConfig(state.currentLevel);
                                                            if (state.alignmentState.lockedCount < cfg.requiredLocks) return;

                                                            stopLevelInput();

                                                            const timeRemaining = Math.max(0, state.timeUntilDawn);
                                                            const speedBonus = Math.ceil(timeRemaining) * 25;
                                                            const cleanBonus = state.levelStats.impactsTaken === 0 ? 300 * state.currentLevel : 0;
                                                            const avgAccuracyPct =
                                                                state.levelStats.locksScored > 0
                                                                    ? Math.round((state.levelStats.accuracySum / state.levelStats.locksScored) * 100)
                                                                    : 100;

                                                            state.score += speedBonus + cleanBonus;
                                                            state.totalElapsedTime += state.elapsedTime;

                                                            if (state.score > state.bestScore) {
                                                                state.bestScore = state.score;
                                                                saveBestScore(state.bestScore);
                                                            }

                                                            function togglePause() {
                                                                if (state.mode === GAME_STATE.ACTIVE_LEVEL) {
                                                                    pauseGame();
                                                                } else if (state.mode === GAME_STATE.PAUSED) {
                                                                    resumeGame();
                                                                }
                                                                if (state.currentLevel >= LEVELS.length) {
                                                                    triggerVictory();
                                                                    return;
                                                                }

                                                                function completeLevel() {
                                                                    if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
                                                                    stopLevelInput();
                                                                    savePlaythroughProgress(state.currentLevel + 1);
                                                                    const nextCfg = getLevelConfig(state.currentLevel + 1);

                                                                    const timeRemaining = Math.max(0, state.timeUntilDawn);
                                                                    const dawnBonus = Math.ceil(timeRemaining) * 25;
                                                                    state.score += dawnBonus;
                                                                    state.totalElapsedTime += state.elapsedTime;
                                                                    dom.levelCompleteEyebrow.textContent = `WATCH ${cfg.level} OF ${LEVELS.length} CALIBRATED`;
                                                                    dom.levelCompleteTitle.textContent = `${cfg.name} Complete`;
                                                                    dom.levelCompleteSubtitle.textContent = `Next: ${nextCfg.name} — ${nextCfg.introSubtitle}`;
                                                                    dom.levelCompleteTimeLeft.textContent = formatCountdown(timeRemaining);
                                                                    dom.levelCompleteBonus.textContent = `+${speedBonus}`;
                                                                    dom.levelCompleteCleanBonus.textContent =
                                                                        cleanBonus > 0 ? `+${cleanBonus}` : `0 (${state.levelStats.impactsTaken} hits)`;
                                                                    dom.levelCompleteAccuracy.textContent = `${avgAccuracyPct}%`;
                                                                    dom.levelCompletePenalties.textContent =
                                                                        state.levelStats.penaltiesApplied > 0 ? `-${state.levelStats.penaltiesApplied}` : "0";
                                                                    dom.levelCompleteScore.textContent = state.score.toLocaleString();

                                                                    if (state.score > state.bestScore) {
                                                                        state.bestScore = state.score;
                                                                        saveBestScore(state.bestScore);
                                                                    }
                                                                    playSound("level_complete");
                                                                    transitionToState(GAME_STATE.LEVEL_COMPLETE);
                                                                }

                                                                if (state.currentLevel >= LEVELS.length) {
                                                                    triggerVictory();
                                                                    return;
                                                                }
                                                                function advanceToNextLevel() {
                                                                    if (state.mode !== GAME_STATE.LEVEL_COMPLETE) return;
                                                                    const cfg = getLevelConfig(state.currentLevel);
                                                                    if (state.alignmentState.lockedCount < cfg.requiredLocks) return;

                                                                    const cfg = getLevelConfig(state.currentLevel);
                                                                    const nextCfg = getLevelConfig(state.currentLevel + 1);
                                                                    dom.levelCompleteEyebrow.textContent = `WATCH ${cfg.level} OF ${LEVELS.length} CALIBRATED`;
                                                                    dom.levelCompleteTitle.textContent = `${cfg.name} Complete`;
                                                                    dom.levelCompleteSubtitle.textContent = "All astrolabe rings locked before dawn.";
                                                                    dom.levelCompleteSubtitle.textContent = `Next: ${nextCfg.name} — ${nextCfg.introSubtitle}`;
                                                                    dom.levelCompleteTimeLeft.textContent = formatCountdown(timeRemaining);
                                                                    dom.levelCompleteBonus.textContent = `+${dawnBonus}`;
                                                                    dom.levelCompleteElapsed.textContent = `${state.elapsedTime.toFixed(1)}s`;
                                                                    dom.levelCompleteScore.textContent = state.score.toLocaleString();

                                                                    playSound("level_complete");
                                                                    transitionToState(GAME_STATE.LEVEL_COMPLETE);
                                                                    ensureAudioContext();
                                                                    const nextLevel = state.currentLevel + 1;
                                                                    if (nextLevel > LEVELS.length) {
                                                                        triggerVictory();
                                                                        return;
                                                                    }
                                                                    setupLevel(nextLevel);
                                                                    savePlaythroughProgress(nextLevel);
                                                                    transitionToState(GAME_STATE.ACTIVE_LEVEL);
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
                                                                    function triggerGameOver(reasonText) {
                                                                        if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
                                                                        stopLevelInput();
                                                                        clearPlaythroughProgress();

                                                                        state.totalElapsedTime += state.elapsedTime;
                                                                        if (state.score > state.bestScore) {
                                                                            state.bestScore = state.score;
                                                                            saveBestScore(state.bestScore);
                                                                        }

                                                                        function triggerGameOver(reasonText) {
                                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) return;
                                                                            stopLevelInput();
                                                                            dom.gameOverTitle.textContent =
                                                                                state.timeUntilDawn <= 0 ? "Dawn Broke Unaligned" : "The Bearing Ceased";
                                                                            dom.gameOverReason.textContent = reasonText;
                                                                            dom.finalLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
                                                                            dom.finalScore.textContent = state.score.toLocaleString();
                                                                            dom.finalElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
                                                                            dom.finalBest.textContent = state.bestScore.toLocaleString();

                                                                            state.totalElapsedTime += state.elapsedTime;
                                                                            if (state.score > state.bestScore) {
                                                                                state.bestScore = state.score;
                                                                                saveBestScore(state.bestScore);
                                                                            }
                                                                            playSound("game_over");
                                                                            transitionToState(GAME_STATE.GAME_OVER);
                                                                        }

                                                                        dom.gameOverTitle.textContent =
                                                                            state.timeUntilDawn <= 0 ? "Dawn Broke Unaligned" : "The Bearing Ceased";
                                                                        dom.gameOverReason.textContent = reasonText;
                                                                        dom.finalLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
                                                                        dom.finalScore.textContent = state.score.toLocaleString();
                                                                        dom.finalElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
                                                                        dom.finalBest.textContent = state.bestScore.toLocaleString();
                                                                        function triggerVictory() {
                                                                            stopLevelInput();
                                                                            clearPlaythroughProgress();

                                                                            playSound("game_over");
                                                                            transitionToState(GAME_STATE.GAME_OVER);
                                                                            if (state.score > state.bestScore) {
                                                                                state.bestScore = state.score;
                                                                                saveBestScore(state.bestScore);
                                                                            }

                                                                            function triggerVictory() {
                                                                                stopLevelInput();
                                                                                if (state.score > state.bestScore) {
                                                                                    state.bestScore = state.score;
                                                                                    saveBestScore(state.bestScore);
                                                                                }
                                                                                const totalAccuracyPct =
                                                                                    state.runStats.locksScored > 0
                                                                                        ? Math.round((state.runStats.accuracySum / state.runStats.locksScored) * 100)
                                                                                        : 100;

                                                                                dom.victoryScore.textContent = state.score.toLocaleString();
                                                                                dom.victoryBest.textContent = state.bestScore.toLocaleString();
                                                                                dom.victoryElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
                                                                                dom.victorySeals.textContent = `${state.integrity}/${MAX_INTEGRITY}`;
                                                                                dom.victoryScore.textContent = state.score.toLocaleString();
                                                                                dom.victoryBest.textContent = state.bestScore.toLocaleString();
                                                                                dom.victoryElapsed.textContent = `${state.totalElapsedTime.toFixed(1)}s`;
                                                                                dom.victorySeals.textContent = `${state.integrity}/${MAX_INTEGRITY}`;
                                                                                dom.victoryAccuracy.textContent = `${totalAccuracyPct}%`;
                                                                                dom.victoryPenalties.textContent =
                                                                                    state.runStats.penaltiesApplied > 0 ? `-${state.runStats.penaltiesApplied}` : "0";

                                                                                playSound("victory");
                                                                                transitionToState(GAME_STATE.VICTORY);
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

                                                                            function toggleMute() {
                                                                                state.muted = !state.muted;
                                                                                dom.btnMute.textContent = state.muted ? "SFX OFF" : "SFX ON";
                                                                                if (!state.muted) {
                                                                                    ensureAudioContext();
                                                                                    playSound("bearing_collect");
                                                                                }
                                                                                function updateOverlayVisibility() {
                                                                                    if (state.mode === GAME_STATE.TITLE) {
                                                                                        refreshContinueButton();
                                                                                    }
                                                                                    dom.startOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.TITLE);
                                                                                    dom.pauseOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.PAUSED);
                                                                                    dom.levelCompleteOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.LEVEL_COMPLETE);
                                                                                    dom.gameOverOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.GAME_OVER);
                                                                                    dom.victoryOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.VICTORY);
                                                                                    dom.levelBriefing.classList.toggle("hidden", state.mode !== GAME_STATE.ACTIVE_LEVEL);
                                                                                    dom.playFooter.classList.toggle("hidden", state.mode !== GAME_STATE.ACTIVE_LEVEL);

                                                                                    function updateOverlayVisibility() {
                                                                                        dom.startOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.TITLE);
                                                                                        dom.pauseOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.PAUSED);
                                                                                        dom.levelCompleteOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.LEVEL_COMPLETE);
                                                                                        dom.gameOverOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.GAME_OVER);
                                                                                        dom.victoryOverlay.classList.toggle("hidden", state.mode !== GAME_STATE.VICTORY);
                                                                                        dom.playFooter.classList.toggle("hidden", state.mode !== GAME_STATE.ACTIVE_LEVEL);
                                                                                        const canPause =
                                                                                            state.mode === GAME_STATE.ACTIVE_LEVEL || state.mode === GAME_STATE.PAUSED;
                                                                                        dom.btnPause.disabled = !canPause;
                                                                                        dom.btnPause.textContent = state.mode === GAME_STATE.PAUSED ? "RESUME" : "PAUSE";
                                                                                    }

                                                                                    const canPause =
                                                                                        state.mode === GAME_STATE.ACTIVE_LEVEL || state.mode === GAME_STATE.PAUSED;
                                                                                    dom.btnPause.disabled = !canPause;
                                                                                    dom.btnPause.textContent = state.mode === GAME_STATE.PAUSED ? "RESUME" : "PAUSE";
                                                                                    function syncHUD() {
                                                                                        const cfg = getLevelConfig(state.currentLevel);
                                                                                        dom.hudLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
                                                                                        dom.hudDawn.textContent = formatCountdown(state.timeUntilDawn);
                                                                                        dom.hudDawn.classList.toggle(
                                                                                            "dawn-urgent",
                                                                                            state.mode === GAME_STATE.ACTIVE_LEVEL && state.timeUntilDawn <= 12
                                                                                        );

                                                                                        const activeIdx = Math.min(state.activeRingIndex, state.ringAngles.length - 1);
                                                                                        if (activeIdx >= 0) {
                                                                                            const currentDeg = angleToCompassDegrees(state.ringAngles[activeIdx]);
                                                                                            const targetDeg = angleToCompassDegrees(state.targetBearings[activeIdx]);
                                                                                            dom.hudTargetBearing.textContent = `R${activeIdx + 1} ${currentDeg}°→${targetDeg}°`;
                                                                                        } else {
                                                                                            dom.hudTargetBearing.textContent = "—";
                                                                                        }

                                                                                        function syncHUD() {
                                                                                            const cfg = getLevelConfig(state.currentLevel);
                                                                                            dom.hudLevel.textContent = `${state.currentLevel}/${LEVELS.length}`;
                                                                                            dom.hudDawn.textContent = formatCountdown(state.timeUntilDawn);
                                                                                            dom.hudDawn.classList.toggle(
                                                                                                "dawn-urgent",
                                                                                                state.mode === GAME_STATE.ACTIVE_LEVEL && state.timeUntilDawn <= 12
                                                                                            );
                                                                                            dom.hudAligned.textContent = `${state.alignmentState.lockedCount}/${cfg.requiredLocks}`;
                                                                                            dom.hudWaterState.textContent = describeWaterState();

                                                                                            const activeIdx = Math.min(state.activeRingIndex, state.ringAngles.length - 1);
                                                                                            if (activeIdx >= 0) {
                                                                                                const currentDeg = angleToCompassDegrees(state.ringAngles[activeIdx]);
                                                                                                const targetDeg = angleToCompassDegrees(state.targetBearings[activeIdx]);
                                                                                                dom.hudTargetBearing.textContent = `R${activeIdx + 1} ${currentDeg}°→${targetDeg}°`;
                                                                                            } else {
                                                                                                dom.hudTargetBearing.textContent = "—";
                                                                                            }
                                                                                            if (state.waterSystem.singleSurgeDone) {
                                                                                                dom.hudNextSurge.textContent = "PASSED";
                                                                                                dom.hudNextSurge.classList.remove("surge-imminent");
                                                                                            } else if (state.waterSystem.phaseIndex === 2 && state.calmTimer <= 0) {
                                                                                                dom.hudNextSurge.textContent = `ACTIVE ${Math.ceil(state.waterSystem.phaseCountdown)}s`;
                                                                                                dom.hudNextSurge.classList.add("surge-imminent");
                                                                                            } else {
                                                                                                const surgeSec = Math.max(0, Math.ceil(state.waterSystem.nextSurgeCountdown));
                                                                                                dom.hudNextSurge.textContent = `${surgeSec}s`;
                                                                                                dom.hudNextSurge.classList.toggle("surge-imminent", surgeSec <= 5);
                                                                                            }

                                                                                            dom.hudAligned.textContent = `${state.alignmentState.lockedCount}/${cfg.ringCount}`;
                                                                                            dom.hudWaterState.textContent = describeWaterState();
                                                                                            const submerged = state.waterSystem.leverSubmerged;
                                                                                            const isBlocked = state.waterSystem.blockedFeedbackTimer > 0;
                                                                                            dom.hudLeverState.classList.toggle("submerged", submerged && !isBlocked);
                                                                                            dom.hudLeverState.classList.toggle("blocked", isBlocked);
                                                                                            dom.hudLeverState.textContent = isBlocked
                                                                                                ? `LEVER BLOCKED: ${cfg.submergedLabel}`
                                                                                                : submerged
                                                                                                    ? `SUBMERGED: ${cfg.submergedLabel}`
                                                                                                    : `LEVER CLEAR • SURGE: ${cfg.submergedLabel}`;

                                                                                            if (state.waterSystem.singleSurgeDone) {
                                                                                                dom.hudNextSurge.textContent = "PASSED";
                                                                                                dom.hudNextSurge.classList.remove("surge-imminent");
                                                                                            } else if (state.waterSystem.phaseIndex === 2 && state.calmTimer <= 0) {
                                                                                                dom.hudNextSurge.textContent = `ACTIVE ${Math.ceil(state.waterSystem.phaseCountdown)}s`;
                                                                                                dom.hudNextSurge.classList.add("surge-imminent");
                                                                                            } else {
                                                                                                const surgeSec = Math.max(0, Math.ceil(state.waterSystem.nextSurgeCountdown));
                                                                                                dom.hudNextSurge.textContent = `${surgeSec}s`;
                                                                                                dom.hudNextSurge.classList.toggle("surge-imminent", surgeSec <= 5);
                                                                                            }
                                                                                            dom.hudScore.textContent = state.score.toLocaleString();
                                                                                            dom.hudBest.textContent = state.bestScore.toLocaleString();

                                                                                            const submerged = state.waterSystem.leverSubmerged;
                                                                                            const isBlocked = state.waterSystem.blockedFeedbackTimer > 0;
                                                                                            dom.hudLeverState.classList.toggle("submerged", submerged && !isBlocked);
                                                                                            dom.hudLeverState.classList.toggle("blocked", isBlocked);
                                                                                            dom.hudLeverState.textContent = isBlocked
                                                                                                ? `LEVER BLOCKED: ${cfg.submergedLabel}`
                                                                                                : submerged
                                                                                                    ? `SUBMERGED: ${cfg.submergedLabel}`
                                                                                                    : `LEVER CLEAR • SURGE: ${cfg.submergedLabel}`;
                                                                                            const pips = dom.hudSeals.children;
                                                                                            for (let i = 0; i < pips.length; i += 1) {
                                                                                                pips[i].classList.toggle("broken", i >= state.integrity);
                                                                                            }

                                                                                            dom.hudScore.textContent = state.score.toLocaleString();
                                                                                            dom.hudBest.textContent = state.bestScore.toLocaleString();
                                                                                            const ringPills = dom.hudRingPills.children;
                                                                                            for (let i = 0; i < ringPills.length; i += 1) {
                                                                                                const ringState = state.alignmentState.rings[i];
                                                                                                const pill = ringPills[i];
                                                                                                if (!ringState) continue;
                                                                                                const curDeg = angleToCompassDegrees(state.ringAngles[i]);
                                                                                                const tgtDeg = angleToCompassDegrees(state.targetBearings[i]);
                                                                                                pill.classList.toggle("active", i === state.activeRingIndex);
                                                                                                pill.classList.toggle("aligned", ringState.inZone && !ringState.locked);
                                                                                                pill.classList.toggle("locked", ringState.locked);
                                                                                                pill.textContent = ringState.locked
                                                                                                    ? `R${i + 1} ${tgtDeg}°/${tgtDeg}° LOCKED`
                                                                                                    : ringState.inZone
                                                                                                        ? `R${i + 1} ${curDeg}°→${tgtDeg}° READY`
                                                                                                        : `R${i + 1} ${curDeg}°→${tgtDeg}°`;
                                                                                            }

                                                                                            const pips = dom.hudSeals.children;
                                                                                            for (let i = 0; i < pips.length; i += 1) {
                                                                                                pips[i].classList.toggle("broken", i >= state.integrity);
                                                                                            }
                                                                                            const triCount = state.triangulationState.inToleranceCount;
                                                                                            const isRejected = state.triangulationState.rejectedTimer > 0;
                                                                                            const hasAlignedUnlocked = state.alignmentState.rings.some(
                                                                                                (rState) => rState.inZone && !rState.locked
                                                                                            );

                                                                                            const ringPills = dom.hudRingPills.children;
                                                                                            for (let i = 0; i < ringPills.length; i += 1) {
                                                                                                const ringState = state.alignmentState.rings[i];
                                                                                                const pill = ringPills[i];
                                                                                                if (!ringState) continue;
                                                                                                const curDeg = angleToCompassDegrees(state.ringAngles[i]);
                                                                                                const tgtDeg = angleToCompassDegrees(state.targetBearings[i]);
                                                                                                pill.classList.toggle("active", i === state.activeRingIndex);
                                                                                                pill.classList.toggle("aligned", ringState.inZone && !ringState.locked);
                                                                                                pill.classList.toggle("locked", ringState.locked);
                                                                                                pill.textContent = ringState.locked
                                                                                                    ? `R${i + 1} ${tgtDeg}°/${tgtDeg}° LOCKED`
                                                                                                    : ringState.inZone
                                                                                                        ? `R${i + 1} ${curDeg}°→${tgtDeg}° READY`
                                                                                                        : `R${i + 1} ${curDeg}°→${tgtDeg}°`;
                                                                                            }
                                                                                            dom.hudTriangulation.classList.toggle("rejected", isRejected);
                                                                                            dom.hudTriangulation.classList.toggle("in-tolerance", !isRejected && triCount > 0);
                                                                                            if (isRejected) {
                                                                                                dom.hudTriangulation.textContent = "RELEASE REJECTED";
                                                                                            } else if (hasAlignedUnlocked) {
                                                                                                dom.hudTriangulation.textContent = `TRIANGULATION ${triCount}/${cfg.ringCount} • READY`;
                                                                                            } else {
                                                                                                dom.hudTriangulation.textContent = `TRIANGULATION ${triCount}/${cfg.ringCount}`;
                                                                                            }

                                                                                            const triCount = state.triangulationState.inToleranceCount;
                                                                                            const isRejected = state.triangulationState.rejectedTimer > 0;
                                                                                            const hasAlignedUnlocked = state.alignmentState.rings.some(
                                                                                                (rState) => rState.inZone && !rState.locked
                                                                                            );
                                                                                            const isFine = state.fineMode || state.keys.shift;
                                                                                            dom.btnPrecision.textContent = isFine ? "FINE" : "FAST";
                                                                                            dom.btnPrecision.classList.toggle("fine-mode", isFine);
                                                                                            dom.btnPrecision.setAttribute("aria-pressed", isFine ? "true" : "false");
                                                                                            dom.btnPrecision.disabled = !isGameplayInputActive();

                                                                                            dom.hudTriangulation.classList.toggle("rejected", isRejected);
                                                                                            dom.hudTriangulation.classList.toggle("in-tolerance", !isRejected && triCount > 0);
                                                                                            if (isRejected) {
                                                                                                dom.hudTriangulation.textContent = "RELEASE REJECTED";
                                                                                            } else if (hasAlignedUnlocked) {
                                                                                                dom.hudTriangulation.textContent = `TRIANGULATION ${triCount}/${cfg.ringCount} • READY`;
                                                                                            } else {
                                                                                                dom.hudTriangulation.textContent = `TRIANGULATION ${triCount}/${cfg.ringCount}`;
                                                                                            }
                                                                                            const releaseAccess = getReleaseAccess();
                                                                                            dom.btnRelease.disabled = !isGameplayInputActive() || !releaseAccess.allowed;
                                                                                            dom.btnRelease.classList.toggle(
                                                                                                "ready",
                                                                                                hasAlignedUnlocked && !isRejected && releaseAccess.allowed
                                                                                            );
                                                                                            dom.btnRelease.classList.toggle("rejected", isRejected || !releaseAccess.allowed);

                                                                                            const isFine = state.fineMode || state.keys.shift;
                                                                                            dom.btnPrecision.textContent = isFine ? "FINE" : "FAST";
                                                                                            dom.btnPrecision.classList.toggle("fine-mode", isFine);
                                                                                            dom.btnPrecision.setAttribute("aria-pressed", isFine ? "true" : "false");
                                                                                            dom.btnPrecision.disabled = !isGameplayInputActive();
                                                                                            const chargePct = Math.min(100, Math.floor(state.pulseCharge));
                                                                                            const pulseReady =
                                                                                                chargePct >= 100 &&
                                                                                                state.collisionCooldowns.pulse <= 0 &&
                                                                                                isGameplayInputActive();

                                                                                            dom.btnRelease.disabled = !isGameplayInputActive();
                                                                                            dom.btnRelease.classList.toggle("ready", hasAlignedUnlocked && !isRejected);
                                                                                            dom.btnRelease.classList.toggle("rejected", isRejected);
                                                                                            const releaseAccess = getReleaseAccess();
                                                                                            dom.btnRelease.disabled = !isGameplayInputActive() || !releaseAccess.allowed;
                                                                                            dom.btnRelease.classList.toggle(
                                                                                                "ready",
                                                                                                hasAlignedUnlocked && !isRejected && releaseAccess.allowed
                                                                                            );
                                                                                            dom.btnRelease.classList.toggle("rejected", isRejected || !releaseAccess.allowed);
                                                                                            dom.pulseFill.style.width = `${chargePct}%`;
                                                                                            dom.pulseText.textContent = pulseReady ? "PULSE READY" : `PULSE ${chargePct}%`;
                                                                                            dom.btnPulse.disabled = !pulseReady;
                                                                                            dom.btnPulse.classList.toggle("ready", pulseReady);
                                                                                        }

                                                                                        const chargePct = Math.min(100, Math.floor(state.pulseCharge));
                                                                                        const pulseReady =
                                                                                            chargePct >= 100 &&
                                                                                            state.collisionCooldowns.pulse <= 0 &&
                                                                                            isGameplayInputActive();
                                                                                        /* -------------------- Water & Lower Lever Helpers -------------------- */

                                                                                        dom.pulseFill.style.width = `${chargePct}%`;
                                                                                        dom.pulseText.textContent = pulseReady ? "PULSE READY" : `PULSE ${chargePct}%`;
                                                                                        dom.btnPulse.disabled = !pulseReady;
                                                                                        dom.btnPulse.classList.toggle("ready", pulseReady);
                                                                                    }
                                                                                    function getWaterlineY() {
                                                                                        const R = layout.dialRadius * 0.97;
                                                                                        return layout.centerY + R * (0.76 - state.waterSystem.waterLevel * 0.62);
                                                                                    }

                                                                                    /* -------------------- Water & Lower Lever Helpers -------------------- */
                                                                                    function getLowerLeverY() {
                                                                                        return layout.centerY + layout.dialRadius * 0.415;
                                                                                    }

                                                                                    function getWaterlineY() {
                                                                                        const R = layout.dialRadius * 0.97;
                                                                                        return layout.centerY + R * (0.76 - state.waterSystem.waterLevel * 0.62);
                                                                                        function getRotationAccess(pointerY = null, isUpperVernierKey = false) {
                                                                                            if (!state.waterSystem.leverSubmerged) {
                                                                                                return { allowed: true, factor: 1, reason: "" };
                                                                                            }

                                                                                            function getLowerLeverY() {
                                                                                                return layout.centerY + layout.dialRadius * 0.415;
                                                                                            }

                                                                                            function getRotationAccess(pointerY = null, isUpperVernierKey = false) {
                                                                                                if (!state.waterSystem.leverSubmerged) {
                                                                                                    return { allowed: true, factor: 1, reason: "" };
                                                                                                }
                                                                                                const cfg = getLevelConfig(state.currentLevel);
                                                                                                if (cfg.submergedEffect === "LOWER_ROUTE_LOCKED") {
                                                                                                    if (isUpperVernierKey || (pointerY !== null && pointerY <= getWaterlineY())) {
                                                                                                        return { allowed: true, factor: cfg.submergedSpeedFactor, reason: "" };
                                                                                                    }
                                                                                                    return { allowed: false, factor: 0, reason: "LOWER ROUTE SUBMERGED" };
                                                                                                }
                                                                                                const cfg = getLevelConfig(state.currentLevel);
                                                                                                if (cfg.submergedEffect === "LOWER_ROUTE_LOCKED") {
                                                                                                    if (isUpperVernierKey || (pointerY !== null && pointerY <= getWaterlineY())) {
                                                                                                        return { allowed: true, factor: cfg.submergedSpeedFactor, reason: "" };
                                                                                                    }
                                                                                                    return { allowed: false, factor: 0, reason: "LOWER ROUTE SUBMERGED" };
                                                                                                }
                                                                                                return { allowed: true, factor: cfg.submergedSpeedFactor, reason: "" };
                                                                                            }

                                                                                            function getReleaseAccess() {
                                                                                                if (!state.waterSystem.leverSubmerged) {
                                                                                                    return { allowed: true, reason: "" };
                                                                                                }
                                                                                                const cfg = getLevelConfig(state.currentLevel);
                                                                                                if (
                                                                                                    cfg.submergedEffect === "RELEASE_UNAVAILABLE" ||
                                                                                                    cfg.submergedEffect === "LOWER_ROUTE_LOCKED"
                                                                                                ) {
                                                                                                    return { allowed: false, reason: "LEVER SUBMERGED — RELEASE JAMMED" };
                                                                                                }
                                                                                                return { allowed: true, reason: "" };
                                                                                                function getReleaseAccess() {
                                                                                                    if (!state.waterSystem.leverSubmerged) {
                                                                                                        return { allowed: true, reason: "" };
                                                                                                    }
                                                                                                    const cfg = getLevelConfig(state.currentLevel);
                                                                                                    if (
                                                                                                        cfg.submergedEffect === "RELEASE_UNAVAILABLE" ||
                                                                                                        cfg.submergedEffect === "LOWER_ROUTE_LOCKED"
                                                                                                    ) {
                                                                                                        return { allowed: false, reason: "LEVER SUBMERGED — RELEASE JAMMED" };
                                                                                                    }
                                                                                                    return { allowed: true, reason: "" };
                                                                                                }

                                                                                                function triggerLeverBlockedFeedback(message) {
                                                                                                    if (state.waterSystem.blockedFeedbackTimer <= 0) {
                                                                                                        state.waterSystem.blockedFeedbackTimer = 0.6;
                                                                                                        addFloatingText(
                                                                                                            layout.centerX,
                                                                                                            getLowerLeverY() - 16,
                                                                                                            message,
                                                                                                            PALETTE.cinderGlow
                                                                                                        );
                                                                                                        playSound("release_rejected");
                                                                                                    }
                                                                                                    function triggerLeverBlockedFeedback(message) {
                                                                                                        if (state.waterSystem.blockedFeedbackTimer <= 0) {
                                                                                                            state.waterSystem.blockedFeedbackTimer = 0.6;
                                                                                                            addFloatingText(
                                                                                                                layout.centerX,
                                                                                                                getLowerLeverY() - 16,
                                                                                                                message,
                                                                                                                PALETTE.cinderGlow
                                                                                                            );
                                                                                                            playSound("release_rejected");
                                                                                                        }
                                                                                                    }

                                                                                                    /* -------------------- Input Handling -------------------- */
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
                                                                                                        function selectRing(index) {
                                                                                                            const count = state.ringAngles.length;
                                                                                                            if (count === 0) return;
                                                                                                            state.activeRingIndex = ((index % count) + count) % count;
                                                                                                        }

                                                                                                        function togglePrecisionMode() {
                                                                                                            state.fineMode = !state.fineMode;
                                                                                                            syncHUD();
                                                                                                        }
                                                                                                        function togglePrecisionMode() {
                                                                                                            state.fineMode = !state.fineMode;
                                                                                                            syncHUD();
                                                                                                        }

                                                                                                        function nudgeActiveRing(direction) {
                                                                                                            if (!isGameplayInputActive()) return;
                                                                                                            const access = getRotationAccess(null, true);
                                                                                                            if (!access.allowed) {
                                                                                                                triggerLeverBlockedFeedback(access.reason);
                                                                                                                return;
                                                                                                            }
                                                                                                            const idx = state.activeRingIndex;
                                                                                                            const ringState = state.alignmentState.rings[idx];
                                                                                                            if (!ringState || ringState.locked) return;
                                                                                                            const stepRad = (1.5 * Math.PI) / 180;
                                                                                                            const stepRad = ((1.5 * Math.PI) / 180) * access.factor;
                                                                                                            state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + direction * stepRad);
                                                                                                            syncHUD();
                                                                                                            function nudgeActiveRing(direction) {
                                                                                                                if (!isGameplayInputActive()) return;
                                                                                                                const access = getRotationAccess(null, true);
                                                                                                                if (!access.allowed) {
                                                                                                                    triggerLeverBlockedFeedback(access.reason);
                                                                                                                    return;
                                                                                                                }
                                                                                                                const idx = state.activeRingIndex;
                                                                                                                const ringState = state.alignmentState.rings[idx];
                                                                                                                if (!ringState || ringState.locked) return;
                                                                                                                const stepRad = ((1.5 * Math.PI) / 180) * access.factor;
                                                                                                                state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + direction * stepRad);
                                                                                                                syncHUD();
                                                                                                            }

                                                                                                            function handlePointerDown(event) {
                                                                                                                if (!isGameplayInputActive()) return;
                                                                                                                ensureAudioContext();
                                                                                                                function handlePointerDown(event) {
                                                                                                                    if (!isGameplayInputActive()) return;
                                                                                                                    ensureAudioContext();

                                                                                                                    const coords = getPointerCoords(event.clientX, event.clientY);
                                                                                                                    if (coords.dist <= layout.hubRadius * 1.15) {
                                                                                                                        attemptEscapementRelease();
                                                                                                                        return;
                                                                                                                    }

                                                                                                                    const chosenRing = findClosestRingIndex(coords.dist);
                                                                                                                    selectRing(chosenRing);
                                                                                                                    state.pointer.isDown = true;
                                                                                                                    state.pointer.pointerId = event.pointerId;
                                                                                                                    state.pointer.lastAngle = coords.angle;
                                                                                                                    syncHUD();
                                                                                                                    const coords = getPointerCoords(event.clientX, event.clientY);
                                                                                                                    if (coords.dist <= layout.hubRadius * 1.15) {
                                                                                                                        attemptEscapementRelease();
                                                                                                                        return;
                                                                                                                    }

                                                                                                                    function handlePointerMove(event) {
                                                                                                                        if (!isGameplayInputActive()) return;
                                                                                                                        if (!state.pointer.isDown || event.pointerId !== state.pointer.pointerId) return;
                                                                                                                        const chosenRing = findClosestRingIndex(coords.dist);
                                                                                                                        selectRing(chosenRing);
                                                                                                                        state.pointer.isDown = true;
                                                                                                                        state.pointer.pointerId = event.pointerId;
                                                                                                                        state.pointer.lastAngle = coords.angle;
                                                                                                                        syncHUD();
                                                                                                                    }

                                                                                                                    const coords = getPointerCoords(event.clientX, event.clientY);
                                                                                                                    if (coords.dist < 14) return;
                                                                                                                    function handlePointerMove(event) {
                                                                                                                        if (!isGameplayInputActive()) return;
                                                                                                                        if (!state.pointer.isDown || event.pointerId !== state.pointer.pointerId) return;

                                                                                                                        const rawDelta = normalizeAngle(coords.angle - state.pointer.lastAngle);
                                                                                                                        state.pointer.lastAngle = coords.angle;
                                                                                                                        const coords = getPointerCoords(event.clientX, event.clientY);
                                                                                                                        if (coords.dist < 14) return;

                                                                                                                        const access = getRotationAccess(coords.y, false);
                                                                                                                        if (!access.allowed) {
                                                                                                                            triggerLeverBlockedFeedback(access.reason);
                                                                                                                            return;
                                                                                                                        }
                                                                                                                        const rawDelta = normalizeAngle(coords.angle - state.pointer.lastAngle);
                                                                                                                        state.pointer.lastAngle = coords.angle;

                                                                                                                        const isFine = state.fineMode || state.keys.shift;
                                                                                                                        const gain = isFine ? 0.36 : Math.abs(rawDelta) < 0.01 ? 0.78 : 1.35;
                                                                                                                        const gain = (isFine ? 0.36 : Math.abs(rawDelta) < 0.01 ? 0.78 : 1.35) * access.factor;
                                                                                                                        const delta = rawDelta * gain;
                                                                                                                        const access = getRotationAccess(coords.y, false);
                                                                                                                        if (!access.allowed) {
                                                                                                                            triggerLeverBlockedFeedback(access.reason);
                                                                                                                            return;
                                                                                                                        }

                                                                                                                        const idx = state.activeRingIndex;
                                                                                                                        if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
                                                                                                                            state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + delta);
                                                                                                                            state.waterSystem.leverAngle = Math.max(-0.4, Math.min(0.4, delta * 14));
                                                                                                                        }
                                                                                                                        const isFine = state.fineMode || state.keys.shift;
                                                                                                                        const gain = (isFine ? 0.36 : Math.abs(rawDelta) < 0.01 ? 0.78 : 1.35) * access.factor;
                                                                                                                        const delta = rawDelta * gain;

                                                                                                                        const idx = state.activeRingIndex;
                                                                                                                        if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
                                                                                                                            state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + delta);
                                                                                                                            state.waterSystem.leverAngle = Math.max(-0.4, Math.min(0.4, delta * 14));
                                                                                                                        }
                                                                                                                    }

                                                                                                                    function handlePointerUp(event) {
                                                                                                                        if (event.pointerId === state.pointer.pointerId) {
                                                                                                                            state.pointer.isDown = false;
                                                                                                                            state.pointer.pointerId = null;
                                                                                                                        }
                                                                                                                        function handlePointerUp(event) {
                                                                                                                            if (event.pointerId === state.pointer.pointerId) {
                                                                                                                                state.pointer.isDown = false;
                                                                                                                                state.pointer.pointerId = null;
                                                                                                                            }
                                                                                                                        }

                                                                                                                        function handleKeyDown(event) {
                                                                                                                            const key = event.key.toLowerCase();
                                                                                                                            function handleKeyDown(event) {
                                                                                                                                const key = event.key.toLowerCase();

                                                                                                                                if (key === "p" || key === "escape") {
                                                                                                                                    if (state.mode === GAME_STATE.ACTIVE_LEVEL || state.mode === GAME_STATE.PAUSED) {
                                                                                                                                        togglePause();
                                                                                                                                    }
                                                                                                                                    return;
                                                                                                                                }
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
                                                                                                                                if (key === "m") {
                                                                                                                                    toggleMute();
                                                                                                                                    return;
                                                                                                                                }

                                                                                                                                if (key === "shift") {
                                                                                                                                    state.keys.shift = true;
                                                                                                                                    return;
                                                                                                                                }
                                                                                                                                if (key === "shift") {
                                                                                                                                    state.keys.shift = true;
                                                                                                                                    return;
                                                                                                                                }

                                                                                                                                if (!isGameplayInputActive()) {
                                                                                                                                    return;
                                                                                                                                }
                                                                                                                                if (!isGameplayInputActive()) {
                                                                                                                                    return;
                                                                                                                                }

                                                                                                                                if (key === "arrowleft" || key === "a") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    state.keys.left = true;
                                                                                                                                } else if (key === "arrowright" || key === "d") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    state.keys.right = true;
                                                                                                                                } else if (key === "q") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    nudgeActiveRing(-1);
                                                                                                                                } else if (key === "e") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    nudgeActiveRing(1);
                                                                                                                                } else if (key === "f") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    togglePrecisionMode();
                                                                                                                                } else if (key === "arrowup" || key === "w") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    selectRing(state.activeRingIndex - 1);
                                                                                                                                    syncHUD();
                                                                                                                                } else if (key === "arrowdown" || key === "s") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    selectRing(state.activeRingIndex + 1);
                                                                                                                                    syncHUD();
                                                                                                                                } else if (key >= "1" && key <= "4") {
                                                                                                                                    const idx = Number(key) - 1;
                                                                                                                                    if (idx < state.ringAngles.length) {
                                                                                                                                        selectRing(idx);
                                                                                                                                        syncHUD();
                                                                                                                                    }
                                                                                                                                } else if (key === " " || event.code === "Space" || key === "enter") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    attemptEscapementRelease();
                                                                                                                                } else if (key === "c") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    triggerChronoPulse();
                                                                                                                                }
                                                                                                                                if (key === "arrowleft" || key === "a") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    state.keys.left = true;
                                                                                                                                } else if (key === "arrowright" || key === "d") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    state.keys.right = true;
                                                                                                                                } else if (key === "q") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    nudgeActiveRing(-1);
                                                                                                                                } else if (key === "e") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    nudgeActiveRing(1);
                                                                                                                                } else if (key === "f") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    togglePrecisionMode();
                                                                                                                                } else if (key === "arrowup" || key === "w") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    selectRing(state.activeRingIndex - 1);
                                                                                                                                    syncHUD();
                                                                                                                                } else if (key === "arrowdown" || key === "s") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    selectRing(state.activeRingIndex + 1);
                                                                                                                                    syncHUD();
                                                                                                                                } else if (key >= "1" && key <= "4") {
                                                                                                                                    const idx = Number(key) - 1;
                                                                                                                                    if (idx < state.ringAngles.length) {
                                                                                                                                        selectRing(idx);
                                                                                                                                        syncHUD();
                                                                                                                                    }
                                                                                                                                } else if (key === " " || event.code === "Space" || key === "enter") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    attemptEscapementRelease();
                                                                                                                                } else if (key === "c") {
                                                                                                                                    event.preventDefault();
                                                                                                                                    triggerChronoPulse();
                                                                                                                                }
                                                                                                                            }

                                                                                                                            function handleKeyUp(event) {
                                                                                                                                const key = event.key.toLowerCase();
                                                                                                                                if (key === "arrowleft" || key === "a") {
                                                                                                                                    state.keys.left = false;
                                                                                                                                    if (!state.keys.right) state.keys.holdTime = 0;
                                                                                                                                } else if (key === "arrowright" || key === "d") {
                                                                                                                                    state.keys.right = false;
                                                                                                                                    if (!state.keys.left) state.keys.holdTime = 0;
                                                                                                                                } else if (key === "shift") {
                                                                                                                                    state.keys.shift = false;
                                                                                                                                }
                                                                                                                                function handleKeyUp(event) {
                                                                                                                                    const key = event.key.toLowerCase();
                                                                                                                                    if (key === "arrowleft" || key === "a") {
                                                                                                                                        state.keys.left = false;
                                                                                                                                        if (!state.keys.right) state.keys.holdTime = 0;
                                                                                                                                    } else if (key === "arrowright" || key === "d") {
                                                                                                                                        state.keys.right = false;
                                                                                                                                        if (!state.keys.left) state.keys.holdTime = 0;
                                                                                                                                    } else if (key === "shift") {
                                                                                                                                        state.keys.shift = false;
                                                                                                                                    }
                                                                                                                                }

                                                                                                                                /* -------------------- Gameplay Simulation -------------------- */
                                                                                                                                /* -------------------- Gameplay Simulation -------------------- */

                                                                                                                                function triggerChronoPulse() {
                                                                                                                                    if (!isGameplayInputActive()) return;
                                                                                                                                    if (state.pulseCharge < 100 || state.collisionCooldowns.pulse > 0) return;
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
                                                                                                                                        state.flashAlpha = 0.22;
                                                                                                                                        state.flashColor = PALETTE.teal;
                                                                                                                                        state.screenShake = Math.max(state.screenShake, 5);
                                                                                                                                        playSound("pulse");
                                                                                                                                        state.pulseCharge = 0;
                                                                                                                                        state.collisionCooldowns.pulse = 0.75;
                                                                                                                                        state.calmTimer = 2.8;
                                                                                                                                        state.pulseWave = {
                                                                                                                                            radiusNorm: 0.14,
                                                                                                                                            alpha: 1,
                                                                                                                                        };
                                                                                                                                        state.flashAlpha = 0.22;
                                                                                                                                        state.flashColor = PALETTE.teal;
                                                                                                                                        state.screenShake = Math.max(state.screenShake, 5);
                                                                                                                                        playSound("pulse");

                                                                                                                                        for (let i = 0; i < state.springPositions.length; i += 1) {
                                                                                                                                            state.springPositions[i].velocity += 3.4;
                                                                                                                                        }
                                                                                                                                        for (let i = 0; i < state.springPositions.length; i += 1) {
                                                                                                                                            state.springPositions[i].velocity += 3.4;
                                                                                                                                        }

                                                                                                                                        let purifiedCount = 0;
                                                                                                                                        for (let i = state.entities.length - 1; i >= 0; i -= 1) {
                                                                                                                                            const entity = state.entities[i];
                                                                                                                                            if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                const pos = getEntityScreenPos(entity);
                                                                                                                                                spawnBurst(pos.x, pos.y, PALETTE.tealBright, 12, 140);
                                                                                                                                                spawnImpactEffect(pos.x, pos.y, PALETTE.tealBright, 1.0);
                                                                                                                                                state.entities.splice(i, 1);
                                                                                                                                                purifiedCount += 1;
                                                                                                                                            }
                                                                                                                                        }
                                                                                                                                        let purifiedCount = 0;
                                                                                                                                        for (let i = state.entities.length - 1; i >= 0; i -= 1) {
                                                                                                                                            const entity = state.entities[i];
                                                                                                                                            if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                const pos = getEntityScreenPos(entity);
                                                                                                                                                spawnBurst(pos.x, pos.y, PALETTE.tealBright, 12, 140);
                                                                                                                                                spawnImpactEffect(pos.x, pos.y, PALETTE.tealBright, 1.0);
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
                                                                                                                                                PALETTE.tealBright
                                                                                                                                            );
                                                                                                                                        } else {
                                                                                                                                            addFloatingText(
                                                                                                                                                layout.centerX,
                                                                                                                                                layout.centerY - layout.hubRadius * 1.5,
                                                                                                                                                "TIDE CALMED",
                                                                                                                                                PALETTE.tealBright
                                                                                                                                            );
                                                                                                                                        }

                                                                                                                                        syncHUD();
                                                                                                                                        if (purifiedCount > 0) {
                                                                                                                                            const bonus = purifiedCount * 35;
                                                                                                                                            state.score += bonus;
                                                                                                                                            addFloatingText(
                                                                                                                                                layout.centerX,
                                                                                                                                                layout.centerY - layout.hubRadius * 1.5,
                                                                                                                                                `PURIFIED +${bonus}`,
                                                                                                                                                PALETTE.tealBright
                                                                                                                                            );
                                                                                                                                        } else {
                                                                                                                                            addFloatingText(
                                                                                                                                                layout.centerX,
                                                                                                                                                layout.centerY - layout.hubRadius * 1.5,
                                                                                                                                                "TIDE CALMED",
                                                                                                                                                PALETTE.tealBright
                                                                                                                                            );
                                                                                                                                        }

                                                                                                                                        function computeCoilCoordsAtAge(entity, age) {
                                                                                                                                            if (entity.pathKind === PATH_KIND.ORBITAL_SWEEP) {
                                                                                                                                                if (age <= entity.sweepDuration) {
                                                                                                                                                    return {
                                                                                                                                                        radiusNorm: entity.startRadiusNorm,
                                                                                                                                                        angle: normalizeAngle(entity.startAngle + entity.sweepDir * entity.angularDrift * age),
                                                                                                                                                    };
                                                                                                                                                }
                                                                                                                                                const tIn = age - entity.sweepDuration;
                                                                                                                                                return {
                                                                                                                                                    radiusNorm: entity.startRadiusNorm - entity.radialSpeed * tIn,
                                                                                                                                                    angle: normalizeAngle(
                                                                                                                                                        entity.startAngle +
                                                                                                                                                        entity.sweepDir * entity.angularDrift * entity.sweepDuration +
                                                                                                                                                        entity.sweepDir * entity.angularDrift * 0.45 * tIn
                                                                                                                                                    ),
                                                                                                                                                };
                                                                                                                                            }
                                                                                                                                            syncHUD();
                                                                                                                                        }

                                                                                                                                        if (entity.pathKind === PATH_KIND.PENDULUM_ARC) {
                                                                                                                                            return {
                                                                                                                                                radiusNorm: entity.startRadiusNorm - entity.radialSpeed * 0.85 * age,
                                                                                                                                                angle: normalizeAngle(
                                                                                                                                                    entity.startAngle + Math.sin(age * entity.pendulumFreq) * entity.pendulumAmp
                                                                                                                                                ),
                                                                                                                                            };
                                                                                                                                        }

                                                                                                                                        function computeCoilCoordsAtAge(entity, age) {
                                                                                                                                            if (entity.pathKind === PATH_KIND.ORBITAL_SWEEP) {
                                                                                                                                                if (age <= entity.sweepDuration) {
                                                                                                                                                    return {
                                                                                                                                                        radiusNorm: entity.startRadiusNorm - entity.radialSpeed * age,
                                                                                                                                                        angle: normalizeAngle(entity.startAngle + entity.angularDrift * age),
                                                                                                                                                        radiusNorm: entity.startRadiusNorm,
                                                                                                                                                        angle: normalizeAngle(entity.startAngle + entity.sweepDir * entity.angularDrift * age),
                                                                                                                                                    };
                                                                                                                                                }
                                                                                                                                                const tIn = age - entity.sweepDuration;
                                                                                                                                                return {
                                                                                                                                                    radiusNorm: entity.startRadiusNorm - entity.radialSpeed * tIn,
                                                                                                                                                    angle: normalizeAngle(
                                                                                                                                                        entity.startAngle +
                                                                                                                                                        entity.sweepDir * entity.angularDrift * entity.sweepDuration +
                                                                                                                                                        entity.sweepDir * entity.angularDrift * 0.45 * tIn
                                                                                                                                                    ),
                                                                                                                                                };
                                                                                                                                            }

                                                                                                                                            function spawnEntity() {
                                                                                                                                                const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                const isHazard = Math.random() < cfg.cinderRatio;
                                                                                                                                                const activeCoils = state.entities.filter(
                                                                                                                                                    (e) => e.kind === ENTITY_KIND.MAINSPRING_COIL
                                                                                                                                                ).length;
                                                                                                                                                if (entity.pathKind === PATH_KIND.PENDULUM_ARC) {
                                                                                                                                                    return {
                                                                                                                                                        radiusNorm: entity.startRadiusNorm - entity.radialSpeed * 0.85 * age,
                                                                                                                                                        angle: normalizeAngle(
                                                                                                                                                            entity.startAngle + Math.sin(age * entity.pendulumFreq) * entity.pendulumAmp
                                                                                                                                                        ),
                                                                                                                                                    };
                                                                                                                                                }

                                                                                                                                                const canSpawnCoil = activeCoils < cfg.maxActiveSprings;
                                                                                                                                                const isHazard = canSpawnCoil && Math.random() < cfg.hazardRatio;
                                                                                                                                                return {
                                                                                                                                                    radiusNorm: entity.startRadiusNorm - entity.radialSpeed * age,
                                                                                                                                                    angle: normalizeAngle(entity.startAngle + entity.angularDrift * age),
                                                                                                                                                };
                                                                                                                                            }

                                                                                                                                            if (!isHazard) {
                                                                                                                                                const startAngle = Math.random() * TAU - Math.PI;
                                                                                                                                                state.entities.push({
                                                                                                                                                    kind: ENTITY_KIND.STARLIGHT_BEARING,
                                                                                                                                                    angle: startAngle,
                                                                                                                                                    radiusNorm: 0.96,
                                                                                                                                                    radialSpeed: 0.2 + cfg.level * 0.014,
                                                                                                                                                    radialSpeed: 0.19 + cfg.level * 0.015,
                                                                                                                                                    angularDrift: (Math.random() < 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.14),
                                                                                                                                                    spin: Math.random() * TAU,
                                                                                                                                                    age: 0,
                                                                                                                                                    telegraphTimer: 0,
                                                                                                                                                    telegraphDuration: 0,
                                                                                                                                                    hitCooldown: 0,
                                                                                                                                                });
                                                                                                                                                return;
                                                                                                                                            }
                                                                                                                                            function spawnEntity() {
                                                                                                                                                const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                const activeCoils = state.entities.filter(
                                                                                                                                                    (e) => e.kind === ENTITY_KIND.MAINSPRING_COIL
                                                                                                                                                ).length;

                                                                                                                                                const pathRoll = Math.random();
                                                                                                                                                let pathKind = PATH_KIND.SPIRAL_INWARD;
                                                                                                                                                if (pathRoll < 0.36 && layout.ringRadii.length > 0) {
                                                                                                                                                    pathKind = PATH_KIND.ORBITAL_SWEEP;
                                                                                                                                                } else if (pathRoll < 0.7) {
                                                                                                                                                    pathKind = PATH_KIND.PENDULUM_ARC;
                                                                                                                                                }
                                                                                                                                                const canSpawnCoil = activeCoils < cfg.maxActiveSprings;
                                                                                                                                                const isHazard = canSpawnCoil && Math.random() < cfg.hazardRatio;

                                                                                                                                                const telegraphDuration = Math.max(1.05, 1.42 - cfg.level * 0.06);
                                                                                                                                                const pathIndex = Math.floor(Math.random() * cfg.springPaths.length);
                                                                                                                                                const pathKind = cfg.springPaths[pathIndex];
                                                                                                                                                const telegraphDuration = cfg.telegraphDuration;
                                                                                                                                                const sweepSign = Math.random() < 0.5 ? 1 : -1;
                                                                                                                                                if (!isHazard) {
                                                                                                                                                    const startAngle = Math.random() * TAU - Math.PI;
                                                                                                                                                    state.entities.push({
                                                                                                                                                        kind: ENTITY_KIND.STARLIGHT_BEARING,
                                                                                                                                                        angle: startAngle,
                                                                                                                                                        radiusNorm: 0.96,
                                                                                                                                                        radialSpeed: 0.19 + cfg.level * 0.015,
                                                                                                                                                        angularDrift: (Math.random() < 0.5 ? 1 : -1) * (0.12 + Math.random() * 0.14),
                                                                                                                                                        spin: Math.random() * TAU,
                                                                                                                                                        age: 0,
                                                                                                                                                        telegraphTimer: 0,
                                                                                                                                                        telegraphDuration: 0,
                                                                                                                                                        hitCooldown: 0,
                                                                                                                                                    });
                                                                                                                                                    return;
                                                                                                                                                }

                                                                                                                                                let startRadiusNorm = 0.95;
                                                                                                                                                let startAngle = Math.random() * TAU - Math.PI;
                                                                                                                                                let angularDrift = sweepSign * (0.22 + cfg.level * 0.03);
                                                                                                                                                let angularDrift = sweepSign * (0.18 + cfg.level * 0.04);
                                                                                                                                                const pathIndex = Math.floor(Math.random() * cfg.springPaths.length);
                                                                                                                                                const pathKind = cfg.springPaths[pathIndex];
                                                                                                                                                const telegraphDuration = cfg.telegraphDuration;
                                                                                                                                                const sweepSign = Math.random() < 0.5 ? 1 : -1;

                                                                                                                                                if (pathKind === PATH_KIND.ORBITAL_SWEEP) {
                                                                                                                                                    const targetRingIdx = Math.floor(Math.random() * layout.ringRadii.length);
                                                                                                                                                    startRadiusNorm = layout.ringRadii[targetRingIdx] / layout.dialRadius;
                                                                                                                                                    // Spawn well away from the player's pointer so they can read the sweep and react.
                                                                                                                                                    startAngle = normalizeAngle(
                                                                                                                                                        state.ringAngles[targetRingIdx] + sweepSign * (1.35 + Math.random() * 0.7)
    let startRadiusNorm = 0.95;
                                                                                                                                                    let startAngle = Math.random() * TAU - Math.PI;
                                                                                                                                                    let angularDrift = sweepSign * (0.18 + cfg.level * 0.04);

                                                                                                                                                    if (pathKind === PATH_KIND.ORBITAL_SWEEP) {
                                                                                                                                                        const targetRingIdx = Math.floor(Math.random() * layout.ringRadii.length);
                                                                                                                                                        startRadiusNorm = layout.ringRadii[targetRingIdx] / layout.dialRadius;
                                                                                                                                                        startAngle = normalizeAngle(
                                                                                                                                                            state.ringAngles[targetRingIdx] + sweepSign * (1.35 + Math.random() * 0.65)
                                                                                                                                                        );
                                                                                                                                                        angularDrift = 0.78 + cfg.level * 0.06;
                                                                                                                                                        angularDrift = 0.68 + cfg.level * 0.08;
                                                                                                                                                    }

                                                                                                                                                    state.entities.push({
                                                                                                                                                        kind: ENTITY_KIND.MAINSPRING_COIL,
                                                                                                                                                        pathKind,
                                                                                                                                                        startAngle,
                                                                                                                                                        startRadiusNorm,
                                                                                                                                                        angle: startAngle,
                                                                                                                                                        radiusNorm: startRadiusNorm,
                                                                                                                                                        radialSpeed: 0.16 + cfg.level * 0.02,
                                                                                                                                                        radialSpeed: cfg.springSpeed,
                                                                                                                                                        angularDrift,
                                                                                                                                                        sweepDir: sweepSign,
                                                                                                                                                        sweepDuration: 1.75,
                                                                                                                                                        pendulumAmp: 0.44,
                                                                                                                                                        pendulumFreq: 2.25,
                                                                                                                                                        pendulumAmp: 0.45,
                                                                                                                                                        pendulumFreq: 2.3,
                                                                                                                                                        spin: Math.random() * TAU,
                                                                                                                                                        age: 0,
                                                                                                                                                        telegraphTimer: telegraphDuration,
                                                                                                                                                        telegraphDuration,
                                                                                                                                                        hitCooldown: 0,
                                                                                                                                                    });
      );
                                                                                                                                                    angularDrift = 0.68 + cfg.level * 0.08;
                                                                                                                                                }

                                                                                                                                                function spawnImpactEffect(x, y, color, scale = 1) {
                                                                                                                                                    state.impactEffects.push({
                                                                                                                                                        x,
                                                                                                                                                        y,
                                                                                                                                                        radius: 8 * scale,
                                                                                                                                                        maxRadius: 42 * scale,
                                                                                                                                                        life: 0.34,
                                                                                                                                                        maxLife: 0.34,
                                                                                                                                                        color,
                                                                                                                                                    });
                                                                                                                                                    state.entities.push({
                                                                                                                                                        kind: ENTITY_KIND.MAINSPRING_COIL,
                                                                                                                                                        pathKind,
                                                                                                                                                        startAngle,
                                                                                                                                                        startRadiusNorm,
                                                                                                                                                        angle: startAngle,
                                                                                                                                                        radiusNorm: startRadiusNorm,
                                                                                                                                                        radialSpeed: cfg.springSpeed,
                                                                                                                                                        angularDrift,
                                                                                                                                                        sweepDir: sweepSign,
                                                                                                                                                        sweepDuration: 1.75,
                                                                                                                                                        pendulumAmp: 0.45,
                                                                                                                                                        pendulumFreq: 2.3,
                                                                                                                                                        spin: Math.random() * TAU,
                                                                                                                                                        age: 0,
                                                                                                                                                        telegraphTimer: telegraphDuration,
                                                                                                                                                        telegraphDuration,
                                                                                                                                                        hitCooldown: 0,
                                                                                                                                                    });
                                                                                                                                                }

                                                                                                                                                function spawnImpactEffect(x, y, color, scale = 1) {
                                                                                                                                                    state.impactEffects.push({
                                                                                                                                                        x,
                                                                                                                                                        y,
                                                                                                                                                        radius: 8 * scale,
                                                                                                                                                        maxRadius: 42 * scale,
                                                                                                                                                        life: 0.34,
                                                                                                                                                        maxLife: 0.34,
                                                                                                                                                        color,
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

                                                                                                                                                function getEntityScreenPos(entity) {
                                                                                                                                                    const r = entity.radiusNorm * layout.dialRadius;
                                                                                                                                                    return {
                                                                                                                                                        x: layout.centerX + Math.cos(entity.angle) * r,
                                                                                                                                                        y: layout.centerY + Math.sin(entity.angle) * r,
                                                                                                                                                    };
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
                                                                                                                                                        const cfg = getLevelConfig(state.currentLevel);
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
                                                                                                                                                            state.alignmentState.rings.length > 0 && lockedCount >= cfg.requiredLocks;
                                                                                                                                                        state.triangulationState.inToleranceCount = alignedCount;
                                                                                                                                                        state.triangulationState.allReady =
                                                                                                                                                            state.alignmentState.rings.length > 0 &&
                                                                                                                                                            alignedCount === state.alignmentState.rings.length;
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

                                                                                                                                                        function addFloatingText(x, y, text, color) {
                                                                                                                                                            state.floatingTexts.push({
                                                                                                                                                                x,
                                                                                                                                                                y,
                                                                                                                                                                text,
                                                                                                                                                                color,
                                                                                                                                                                life: 0.85,
                                                                                                                                                                maxLife: 0.85,
                                                                                                                                                            });
                                                                                                                                                            function updateCooldowns(dt) {
                                                                                                                                                                state.collisionCooldowns.damage = Math.max(0, state.collisionCooldowns.damage - dt);
                                                                                                                                                                state.collisionCooldowns.pulse = Math.max(0, state.collisionCooldowns.pulse - dt);
                                                                                                                                                                state.collisionCooldowns.release = Math.max(0, state.collisionCooldowns.release - dt);
                                                                                                                                                                state.triangulationState.rejectedTimer = Math.max(
                                                                                                                                                                    0,
                                                                                                                                                                    state.triangulationState.rejectedTimer - dt
                                                                                                                                                                );
                                                                                                                                                                state.triangulationState.successTimer = Math.max(
                                                                                                                                                                    0,
                                                                                                                                                                    state.triangulationState.successTimer - dt
                                                                                                                                                                );
                                                                                                                                                                for (let i = 0; i < state.collisionCooldowns.ringBump.length; i += 1) {
                                                                                                                                                                    state.collisionCooldowns.ringBump[i] = Math.max(
                                                                                                                                                                        0,
                                                                                                                                                                        state.collisionCooldowns.ringBump[i] - dt
                                                                                                                                                                    );
                                                                                                                                                                }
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
                                                                                                                                                                state.triangulationState.inToleranceCount = alignedCount;
                                                                                                                                                                state.triangulationState.allReady =
                                                                                                                                                                    state.alignmentState.rings.length > 0 &&
                                                                                                                                                                    alignedCount === state.alignmentState.rings.length;
                                                                                                                                                                function attemptEscapementRelease() {
                                                                                                                                                                    if (!isGameplayInputActive()) return;
                                                                                                                                                                    if (state.collisionCooldowns.release > 0) return;
                                                                                                                                                                    ensureAudioContext();

                                                                                                                                                                    const releaseAccess = getReleaseAccess();
                                                                                                                                                                    if (!releaseAccess.allowed) {
                                                                                                                                                                        state.collisionCooldowns.release = 0.35;
                                                                                                                                                                        state.triangulationState.rejectedTimer = 0.65;
                                                                                                                                                                        triggerLeverBlockedFeedback(releaseAccess.reason);
                                                                                                                                                                        syncHUD();
                                                                                                                                                                        return;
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
                                                                                                                                                                        const alignedIndices = [];
                                                                                                                                                                        for (let i = 0; i < state.alignmentState.rings.length; i += 1) {
                                                                                                                                                                            const rState = state.alignmentState.rings[i];
                                                                                                                                                                            if (!rState.locked && rState.inZone) {
                                                                                                                                                                                alignedIndices.push(i);
                                                                                                                                                                            }
                                                                                                                                                                        }

                                                                                                                                                                        function updateCooldowns(dt) {
                                                                                                                                                                            state.collisionCooldowns.damage = Math.max(0, state.collisionCooldowns.damage - dt);
                                                                                                                                                                            state.collisionCooldowns.pulse = Math.max(0, state.collisionCooldowns.pulse - dt);
                                                                                                                                                                            state.collisionCooldowns.release = Math.max(0, state.collisionCooldowns.release - dt);
                                                                                                                                                                            state.triangulationState.rejectedTimer = Math.max(
                                                                                                                                                                                0,
                                                                                                                                                                                state.triangulationState.rejectedTimer - dt
    if (alignedIndices.length > 0) {
                                                                                                                                                                                state.collisionCooldowns.release = 0.25;
                                                                                                                                                                                state.triangulationState.rejectedTimer = 0;
                                                                                                                                                                                state.triangulationState.successTimer = 0.75;

                                                                                                                                                                                let totalAwarded = 0;
                                                                                                                                                                                for (let k = 0; k < alignedIndices.length; k += 1) {
                                                                                                                                                                                    const idx = alignedIndices[k];
                                                                                                                                                                                    const rState = state.alignmentState.rings[idx];
                                                                                                                                                                                    const accuracyRatio = Math.max(
                                                                                                                                                                                        0,
                                                                                                                                                                                        Math.min(1, 1 - rState.error / Math.max(0.01, state.alignmentState.tolerance))
                                                                                                                                                                                    );
                                                                                                                                                                                    state.triangulationState.successTimer = Math.max(
                                                                                                                                                                                        0,
                                                                                                                                                                                        state.triangulationState.successTimer - dt
                                                                                                                                                                                    );
                                                                                                                                                                                    for (let i = 0; i < state.collisionCooldowns.ringBump.length; i += 1) {
                                                                                                                                                                                        state.collisionCooldowns.ringBump[i] = Math.max(
                                                                                                                                                                                            0,
                                                                                                                                                                                            state.collisionCooldowns.ringBump[i] - dt
                                                                                                                                                                                        );
                                                                                                                                                                                    }
                                                                                                                                                                                }

                                                                                                                                                                                function attemptEscapementRelease() {
                                                                                                                                                                                    if (!isGameplayInputActive()) return;
                                                                                                                                                                                    if (state.collisionCooldowns.release > 0) return;
                                                                                                                                                                                    ensureAudioContext();
                                                                                                                                                                                    rState.locked = true;
                                                                                                                                                                                    rState.dwell = 1;
                                                                                                                                                                                    state.ringAngles[idx] = state.targetBearings[idx];
                                                                                                                                                                                    state.springPositions[idx].rest = 0;
                                                                                                                                                                                    state.springPositions[idx].velocity = 5.0;

                                                                                                                                                                                    const releaseAccess = getReleaseAccess();
                                                                                                                                                                                    if (!releaseAccess.allowed) {
                                                                                                                                                                                        state.collisionCooldowns.release = 0.35;
                                                                                                                                                                                        state.triangulationState.rejectedTimer = 0.65;
                                                                                                                                                                                        triggerLeverBlockedFeedback(releaseAccess.reason);
                                                                                                                                                                                        syncHUD();
                                                                                                                                                                                        return;
                                                                                                                                                                                    }
                                                                                                                                                                                    const baseScore = 120 * state.currentLevel;
                                                                                                                                                                                    const accuracyBonus = Math.round(120 * accuracyRatio * state.currentLevel);
                                                                                                                                                                                    const lockScore = baseScore + accuracyBonus;
                                                                                                                                                                                    totalAwarded += lockScore;
                                                                                                                                                                                    state.score += lockScore;
                                                                                                                                                                                    state.pulseCharge = Math.min(100, state.pulseCharge + 24);

                                                                                                                                                                                    const alignedIndices = [];
                                                                                                                                                                                    for (let i = 0; i < state.alignmentState.rings.length; i += 1) {
                                                                                                                                                                                        const rState = state.alignmentState.rings[i];
                                                                                                                                                                                        if (!rState.locked && rState.inZone) {
                                                                                                                                                                                            alignedIndices.push(i);
                                                                                                                                                                                        }
                                                                                                                                                                                    }
                                                                                                                                                                                    state.levelStats.accuracySum += accuracyRatio;
                                                                                                                                                                                    state.levelStats.locksScored += 1;
                                                                                                                                                                                    state.runStats.accuracySum += accuracyRatio;
                                                                                                                                                                                    state.runStats.locksScored += 1;

                                                                                                                                                                                    if (alignedIndices.length > 0) {
                                                                                                                                                                                        state.collisionCooldowns.release = 0.25;
                                                                                                                                                                                        state.triangulationState.rejectedTimer = 0;
                                                                                                                                                                                        state.triangulationState.successTimer = 0.75;
                                                                                                                                                                                        const r = layout.ringRadii[idx];
                                                                                                                                                                                        const lx = layout.centerX + Math.cos(state.targetBearings[idx]) * r;
                                                                                                                                                                                        const ly = layout.centerY + Math.sin(state.targetBearings[idx]) * r;
                                                                                                                                                                                        spawnBurst(lx, ly, PALETTE.tealBright, 16, 155);
                                                                                                                                                                                        const tag = accuracyRatio >= 0.8 ? `PRECISION +${lockScore}` : `LOCKED +${lockScore}`;
                                                                                                                                                                                        addFloatingText(lx, ly - 10, tag, PALETTE.tealBright);
                                                                                                                                                                                    }

                                                                                                                                                                                    let totalAwarded = 0;
                                                                                                                                                                                    for (let k = 0; k < alignedIndices.length; k += 1) {
                                                                                                                                                                                        const idx = alignedIndices[k];
                                                                                                                                                                                        const rState = state.alignmentState.rings[idx];
                                                                                                                                                                                        rState.locked = true;
                                                                                                                                                                                        rState.dwell = 1;
                                                                                                                                                                                        state.ringAngles[idx] = state.targetBearings[idx];
                                                                                                                                                                                        state.springPositions[idx].rest = 0;
                                                                                                                                                                                        state.springPositions[idx].velocity = 5.0;
                                                                                                                                                                                        state.flashAlpha = 0.2;
                                                                                                                                                                                        state.flashColor = PALETTE.tealBright;
                                                                                                                                                                                        state.screenShake = Math.max(state.screenShake, 4);
                                                                                                                                                                                        playSound("ring_lock");

                                                                                                                                                                                        const lockScore = 175 * state.currentLevel;
                                                                                                                                                                                        totalAwarded += lockScore;
                                                                                                                                                                                        state.score += lockScore;
                                                                                                                                                                                        state.pulseCharge = Math.min(100, state.pulseCharge + 24);
                                                                                                                                                                                        if (alignedIndices.length > 1) {
                                                                                                                                                                                            addFloatingText(
                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                layout.centerY - layout.hubRadius * 1.6,
                                                                                                                                                                                                `MULTI-LOCK +${totalAwarded}`,
                                                                                                                                                                                                PALETTE.brassBright
                                                                                                                                                                                            );
                                                                                                                                                                                        }

                                                                                                                                                                                        const r = layout.ringRadii[idx];
                                                                                                                                                                                        const lx = layout.centerX + Math.cos(state.targetBearings[idx]) * r;
                                                                                                                                                                                        const ly = layout.centerY + Math.sin(state.targetBearings[idx]) * r;
                                                                                                                                                                                        spawnBurst(lx, ly, PALETTE.tealBright, 16, 155);
                                                                                                                                                                                        addFloatingText(lx, ly - 10, `LOCKED +${lockScore}`, PALETTE.tealBright);
                                                                                                                                                                                    }
                                                                                                                                                                                    const nextUnlocked = state.alignmentState.rings.findIndex((rState) => !rState.locked);
                                                                                                                                                                                    if (nextUnlocked !== -1) {
                                                                                                                                                                                        selectRing(nextUnlocked);
                                                                                                                                                                                    }

                                                                                                                                                                                    state.flashAlpha = 0.2;
                                                                                                                                                                                    state.flashColor = PALETTE.tealBright;
                                                                                                                                                                                    state.screenShake = Math.max(state.screenShake, 4);
                                                                                                                                                                                    playSound("ring_lock");
                                                                                                                                                                                    recomputeAlignmentSummary();
                                                                                                                                                                                    syncHUD();

                                                                                                                                                                                    if (alignedIndices.length > 1) {
                                                                                                                                                                                        addFloatingText(
                                                                                                                                                                                            layout.centerX,
                                                                                                                                                                                            layout.centerY - layout.hubRadius * 1.6,
                                                                                                                                                                                            `MULTI-LOCK +${totalAwarded}`,
                                                                                                                                                                                            PALETTE.brassBright
                                                                                                                                                                                        );
                                                                                                                                                                                    }
                                                                                                                                                                                    if (state.alignmentState.allAligned) {
                                                                                                                                                                                        completeLevel();
                                                                                                                                                                                    }
                                                                                                                                                                                    return;
                                                                                                                                                                                }

                                                                                                                                                                                const nextUnlocked = state.alignmentState.rings.findIndex((rState) => !rState.locked);
                                                                                                                                                                                if (nextUnlocked !== -1) {
                                                                                                                                                                                    selectRing(nextUnlocked);
                                                                                                                                                                                }
                                                                                                                                                                                // Escapement release rejected: apply penalty & clear feedback.
                                                                                                                                                                                state.collisionCooldowns.release = 0.45;
                                                                                                                                                                                state.triangulationState.rejectedTimer = 0.85;
                                                                                                                                                                                state.screenShake = Math.max(state.screenShake, 8);
                                                                                                                                                                                state.flashAlpha = 0.22;
                                                                                                                                                                                state.flashColor = PALETTE.cinder;
                                                                                                                                                                                state.levelStats.failedReleases += 1;

                                                                                                                                                                                recomputeAlignmentSummary();
                                                                                                                                                                                syncHUD();
                                                                                                                                                                                const activeIdx = state.activeRingIndex;
                                                                                                                                                                                if (state.springPositions[activeIdx]) {
                                                                                                                                                                                    state.springPositions[activeIdx].velocity -= 6.5;
                                                                                                                                                                                }
                                                                                                                                                                                const activeState = state.alignmentState.rings[activeIdx];
                                                                                                                                                                                if (activeState && !activeState.locked) {
                                                                                                                                                                                    const recoilDir = activeIdx % 2 === 0 ? -1 : 1;
                                                                                                                                                                                    state.ringAngles[activeIdx] = normalizeAngle(state.ringAngles[activeIdx] + recoilDir * 0.08);
                                                                                                                                                                                }

                                                                                                                                                                                if (state.alignmentState.allAligned) {
                                                                                                                                                                                    completeLevel();
                                                                                                                                                                                }
                                                                                                                                                                                return;
                                                                                                                                                                            }
                                                                                                                                                                            const activeR = layout.ringRadii[activeIdx] || layout.hubRadius * 1.5;
                                                                                                                                                                            const rx = layout.centerX + Math.cos(state.ringAngles[activeIdx] || 0) * activeR;
                                                                                                                                                                            const ry = layout.centerY + Math.sin(state.ringAngles[activeIdx] || 0) * activeR;
                                                                                                                                                                            spawnBurst(rx, ry, PALETTE.cinder, 12, 130);
                                                                                                                                                                            applyScorePenalty(
                                                                                                                                                                                40 * state.currentLevel,
                                                                                                                                                                                "RELEASE REJECTED",
                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                layout.centerY - layout.hubRadius * 1.6
                                                                                                                                                                            );
                                                                                                                                                                            playSound("release_rejected");
                                                                                                                                                                            syncHUD();
                                                                                                                                                                        }

                                                                                                                                                                        // Escapement release rejected: no unlocked ring is currently within alignment tolerance.
                                                                                                                                                                        state.collisionCooldowns.release = 0.45;
                                                                                                                                                                        state.triangulationState.rejectedTimer = 0.85;
                                                                                                                                                                        state.screenShake = Math.max(state.screenShake, 8);
                                                                                                                                                                        state.flashAlpha = 0.22;
                                                                                                                                                                        state.flashColor = PALETTE.cinder;
                                                                                                                                                                        function updateRingsAndAlignment(dt) {
                                                                                                                                                                            const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                            const tideFactor = state.calmTimer > 0 ? 0.25 : 1;
                                                                                                                                                                            const tideWave = Math.sin(state.waterPhase) * cfg.waterTorque * tideFactor;

                                                                                                                                                                            const activeIdx = state.activeRingIndex;
                                                                                                                                                                            if (state.springPositions[activeIdx]) {
                                                                                                                                                                                state.springPositions[activeIdx].velocity -= 6.5;
                                                                                                                                                                                if (state.keys.left || state.keys.right) {
                                                                                                                                                                                    state.keys.holdTime += dt;
                                                                                                                                                                                    const idx = state.activeRingIndex;
                                                                                                                                                                                    if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
                                                                                                                                                                                        const access = getRotationAccess(null, false);
                                                                                                                                                                                        if (!access.allowed) {
                                                                                                                                                                                            triggerLeverBlockedFeedback(access.reason);
                                                                                                                                                                                        } else {
                                                                                                                                                                                            const isFine = state.fineMode || state.keys.shift;
                                                                                                                                                                                            const baseSpeed = isFine
                                                                                                                                                                                                ? 0.42
                                                                                                                                                                                                : Math.min(3.4, 1.55 + state.keys.holdTime * 3.8);
                                                                                                                                                                                            const speed = baseSpeed * access.factor;
                                                                                                                                                                                            const dir = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
                                                                                                                                                                                            state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + dir * speed * dt);
                                                                                                                                                                                            state.waterSystem.leverAngle = dir * 0.34;
                                                                                                                                                                                        }
                                                                                                                                                                                        const activeState = state.alignmentState.rings[activeIdx];
                                                                                                                                                                                        if (activeState && !activeState.locked) {
                                                                                                                                                                                            const recoilDir = activeIdx % 2 === 0 ? -1 : 1;
                                                                                                                                                                                            state.ringAngles[activeIdx] = normalizeAngle(state.ringAngles[activeIdx] + recoilDir * 0.08);
                                                                                                                                                                                        }

                                                                                                                                                                                        const activeR = layout.ringRadii[activeIdx] || layout.hubRadius * 1.5;
                                                                                                                                                                                        const rx = layout.centerX + Math.cos(state.ringAngles[activeIdx] || 0) * activeR;
                                                                                                                                                                                        const ry = layout.centerY + Math.sin(state.ringAngles[activeIdx] || 0) * activeR;
                                                                                                                                                                                        spawnBurst(rx, ry, PALETTE.cinder, 12, 130);
                                                                                                                                                                                        addFloatingText(
                                                                                                                                                                                            layout.centerX,
                                                                                                                                                                                            layout.centerY - layout.hubRadius * 1.6,
                                                                                                                                                                                            "RELEASE REJECTED",
                                                                                                                                                                                            PALETTE.cinderGlow
                                                                                                                                                                                        );
                                                                                                                                                                                        playSound("release_rejected");
                                                                                                                                                                                        syncHUD();
                                                                                                                                                                                    }
                                                                                                                                                                                } else {
                                                                                                                                                                                    state.keys.holdTime = 0;
                                                                                                                                                                                }

                                                                                                                                                                                function updateRingsAndAlignment(dt) {
                                                                                                                                                                                    const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                    const tideFactor = state.calmTimer > 0 ? 0.25 : 1;
                                                                                                                                                                                    const tideWave = Math.sin(state.waterPhase) * cfg.waterTorque * tideFactor;
                                                                                                                                                                                    let inToleranceCount = 0;

                                                                                                                                                                                    if (state.keys.left || state.keys.right) {
                                                                                                                                                                                        state.keys.holdTime += dt;
                                                                                                                                                                                        const idx = state.activeRingIndex;
                                                                                                                                                                                        if (state.alignmentState.rings[idx] && !state.alignmentState.rings[idx].locked) {
                                                                                                                                                                                            const isFine = state.fineMode || state.keys.shift;
                                                                                                                                                                                            const speed = isFine
                                                                                                                                                                                                ? 0.42
                                                                                                                                                                                                : Math.min(3.4, 1.55 + state.keys.holdTime * 3.8);
                                                                                                                                                                                            const dir = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
                                                                                                                                                                                            state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + dir * speed * dt);
                                                                                                                                                                                            const access = getRotationAccess(null, false);
                                                                                                                                                                                            if (!access.allowed) {
                                                                                                                                                                                                triggerLeverBlockedFeedback(access.reason);
                                                                                                                                                                                            } else {
                                                                                                                                                                                                const isFine = state.fineMode || state.keys.shift;
                                                                                                                                                                                                const baseSpeed = isFine
                                                                                                                                                                                                    ? 0.42
                                                                                                                                                                                                    : Math.min(3.4, 1.55 + state.keys.holdTime * 3.8);
                                                                                                                                                                                                const speed = baseSpeed * access.factor;
                                                                                                                                                                                                const dir = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
                                                                                                                                                                                                state.ringAngles[idx] = normalizeAngle(state.ringAngles[idx] + dir * speed * dt);
                                                                                                                                                                                                state.waterSystem.leverAngle = dir * 0.34;
                                                                                                                                                                                            }
                                                                                                                                                                                        }
                                                                                                                                                                                    } else {
                                                                                                                                                                                        state.keys.holdTime = 0;
                                                                                                                                                                                        for (let i = 0; i < state.ringAngles.length; i += 1) {
                                                                                                                                                                                            const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                            if (!ringState.locked) {
                                                                                                                                                                                                const isBeingDragged = state.pointer.isDown && state.activeRingIndex === i;
                                                                                                                                                                                                if (!isBeingDragged) {
                                                                                                                                                                                                    const sign = i % 2 === 0 ? 1 : -1;
                                                                                                                                                                                                    state.ringAngles[i] = normalizeAngle(state.ringAngles[i] + tideWave * sign * dt);
                                                                                                                                                                                                }
                                                                                                                                                                                            }

                                                                                                                                                                                            let inToleranceCount = 0;
                                                                                                                                                                                            const err = angleDiff(state.ringAngles[i], state.targetBearings[i]);
                                                                                                                                                                                            ringState.error = err;

                                                                                                                                                                                            for (let i = 0; i < state.ringAngles.length; i += 1) {
                                                                                                                                                                                                const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                                if (!ringState.locked) {
                                                                                                                                                                                                    const isBeingDragged = state.pointer.isDown && state.activeRingIndex === i;
                                                                                                                                                                                                    if (!isBeingDragged) {
                                                                                                                                                                                                        const sign = i % 2 === 0 ? 1 : -1;
                                                                                                                                                                                                        state.ringAngles[i] = normalizeAngle(state.ringAngles[i] + tideWave * sign * dt);
                                                                                                                                                                                                    }
                                                                                                                                                                                                }
                                                                                                                                                                                                if (ringState.locked) {
                                                                                                                                                                                                    ringState.inZone = true;
                                                                                                                                                                                                    ringState.dwell = 1;
                                                                                                                                                                                                    inToleranceCount += 1;
                                                                                                                                                                                                    continue;
                                                                                                                                                                                                }

                                                                                                                                                                                                const err = angleDiff(state.ringAngles[i], state.targetBearings[i]);
                                                                                                                                                                                                ringState.error = err;
                                                                                                                                                                                                const wasInZone = ringState.inZone;
                                                                                                                                                                                                ringState.inZone = err <= state.alignmentState.tolerance;

                                                                                                                                                                                                if (ringState.locked) {
                                                                                                                                                                                                    ringState.inZone = true;
                                                                                                                                                                                                    ringState.dwell = 1;
                                                                                                                                                                                                    inToleranceCount += 1;
                                                                                                                                                                                                    continue;
                                                                                                                                                                                                }
                                                                                                                                                                                                if (ringState.inZone) {
                                                                                                                                                                                                    inToleranceCount += 1;
                                                                                                                                                                                                    ringState.dwell = Math.min(1, ringState.dwell + dt / LOCK_DWELL_SECONDS);
                                                                                                                                                                                                    state.springPositions[i].rest = 0.24 * ringState.dwell;

                                                                                                                                                                                                    const wasInZone = ringState.inZone;
                                                                                                                                                                                                    ringState.inZone = err <= state.alignmentState.tolerance;
                                                                                                                                                                                                    if (!wasInZone) {
                                                                                                                                                                                                        const r = layout.ringRadii[i];
                                                                                                                                                                                                        const tx = layout.centerX + Math.cos(state.targetBearings[i]) * r;
                                                                                                                                                                                                        const ty = layout.centerY + Math.sin(state.targetBearings[i]) * r;
                                                                                                                                                                                                        spawnBurst(tx, ty, PALETTE.tealBright, 7, 75);
                                                                                                                                                                                                        playSound("tolerance_enter");
                                                                                                                                                                                                    }
                                                                                                                                                                                                } else {
                                                                                                                                                                                                    ringState.dwell = Math.max(0, ringState.dwell - dt * 1.6);
                                                                                                                                                                                                    state.springPositions[i].rest = 0;
                                                                                                                                                                                                }
                                                                                                                                                                                            }

                                                                                                                                                                                            if (ringState.inZone) {
                                                                                                                                                                                                inToleranceCount += 1;
                                                                                                                                                                                                ringState.dwell = Math.min(1, ringState.dwell + dt / LOCK_DWELL_SECONDS);
                                                                                                                                                                                                state.springPositions[i].rest = 0.24 * ringState.dwell;
                                                                                                                                                                                                state.triangulationState.inToleranceCount = inToleranceCount;
                                                                                                                                                                                                state.triangulationState.allReady =
                                                                                                                                                                                                    state.alignmentState.rings.length > 0 &&
                                                                                                                                                                                                    inToleranceCount === state.alignmentState.rings.length;

                                                                                                                                                                                                if (!wasInZone) {
                                                                                                                                                                                                    const r = layout.ringRadii[i];
                                                                                                                                                                                                    const tx = layout.centerX + Math.cos(state.targetBearings[i]) * r;
                                                                                                                                                                                                    const ty = layout.centerY + Math.sin(state.targetBearings[i]) * r;
                                                                                                                                                                                                    spawnBurst(tx, ty, PALETTE.tealBright, 7, 75);
                                                                                                                                                                                                    playSound("tolerance_enter");
                                                                                                                                                                                                }
                                                                                                                                                                                            } else {
                                                                                                                                                                                                ringState.dwell = Math.max(0, ringState.dwell - dt * 1.6);
                                                                                                                                                                                                state.springPositions[i].rest = 0;
                                                                                                                                                                                            }
                                                                                                                                                                                        }
                                                                                                                                                                                        recomputeAlignmentSummary();
                                                                                                                                                                                    }

                                                                                                                                                                                    state.triangulationState.inToleranceCount = inToleranceCount;
                                                                                                                                                                                    state.triangulationState.allReady =
                                                                                                                                                                                        state.alignmentState.rings.length > 0 &&
                                                                                                                                                                                        inToleranceCount === state.alignmentState.rings.length;
                                                                                                                                                                                    function updateEntities(dt) {
                                                                                                                                                                                        const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                        const speedScale = state.calmTimer > 0 ? 0.55 : 1;

                                                                                                                                                                                        recomputeAlignmentSummary();
                                                                                                                                                                                        state.spawnTimer -= dt * speedScale;
                                                                                                                                                                                        if (state.spawnTimer <= 0) {
                                                                                                                                                                                            spawnEntity();
                                                                                                                                                                                            state.spawnTimer = cfg.spawnInterval * (0.8 + Math.random() * 0.4);
                                                                                                                                                                                        }

                                                                                                                                                                                        function updateEntities(dt) {
                                                                                                                                                                                            const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                            const speedScale = state.calmTimer > 0 ? 0.55 : 1;
                                                                                                                                                                                            const hubNorm = layout.hubRadius / layout.dialRadius;

                                                                                                                                                                                            state.spawnTimer -= dt * speedScale;
                                                                                                                                                                                            if (state.spawnTimer <= 0) {
                                                                                                                                                                                                spawnEntity();
                                                                                                                                                                                                state.spawnTimer = cfg.spawnInterval * (0.8 + Math.random() * 0.4);
                                                                                                                                                                                                for (let i = state.entities.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                    const entity = state.entities[i];
                                                                                                                                                                                                    entity.spin += dt * 3.2;
                                                                                                                                                                                                    entity.hitCooldown = Math.max(0, entity.hitCooldown - dt);

                                                                                                                                                                                                    if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                                                                        if (entity.telegraphTimer > 0) {
                                                                                                                                                                                                            entity.telegraphTimer = Math.max(0, entity.telegraphTimer - dt * speedScale);
                                                                                                                                                                                                            continue;
                                                                                                                                                                                                        }
                                                                                                                                                                                                        entity.age += dt * speedScale;
                                                                                                                                                                                                        const coords = computeCoilCoordsAtAge(entity, entity.age);
                                                                                                                                                                                                        entity.radiusNorm = coords.radiusNorm;
                                                                                                                                                                                                        entity.angle = coords.angle;
                                                                                                                                                                                                    } else {
                                                                                                                                                                                                        entity.age += dt * speedScale;
                                                                                                                                                                                                        entity.radiusNorm -= entity.radialSpeed * dt * speedScale;
                                                                                                                                                                                                        entity.angle = normalizeAngle(entity.angle + entity.angularDrift * dt * speedScale);
                                                                                                                                                                                                    }

                                                                                                                                                                                                    const hubNorm = layout.hubRadius / layout.dialRadius;
                                                                                                                                                                                                    const pos = getEntityScreenPos(entity);

                                                                                                                                                                                                    for (let i = state.entities.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                        const entity = state.entities[i];
                                                                                                                                                                                                        entity.spin += dt * 3.2;
                                                                                                                                                                                                        entity.hitCooldown = Math.max(0, entity.hitCooldown - dt);
                                                                                                                                                                                                        if (entity.hitCooldown <= 0) {
                                                                                                                                                                                                            let consumed = false;
                                                                                                                                                                                                            for (let rIdx = 0; rIdx < layout.ringRadii.length; rIdx += 1) {
                                                                                                                                                                                                                const ringNorm = layout.ringRadii[rIdx] / layout.dialRadius;
                                                                                                                                                                                                                if (Math.abs(entity.radiusNorm - ringNorm) <= 0.032) {
                                                                                                                                                                                                                    const nearPointer = angleDiff(entity.angle, state.ringAngles[rIdx]) <= 0.34;
                                                                                                                                                                                                                    const nearTargetSocket = angleDiff(entity.angle, state.targetBearings[rIdx]) <= 0.24;
                                                                                                                                                                                                                    const ringState = state.alignmentState.rings[rIdx];

                                                                                                                                                                                                                    if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                                                                                        if (entity.telegraphTimer > 0) {
                                                                                                                                                                                                                            entity.telegraphTimer = Math.max(0, entity.telegraphTimer - dt * speedScale);
                                                                                                                                                                                                                            continue;
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        entity.age += dt * speedScale;
                                                                                                                                                                                                                        const coords = computeCoilCoordsAtAge(entity, entity.age);
                                                                                                                                                                                                                        entity.radiusNorm = coords.radiusNorm;
                                                                                                                                                                                                                        entity.angle = coords.angle;
                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                        entity.age += dt * speedScale;
                                                                                                                                                                                                                        entity.radiusNorm -= entity.radialSpeed * dt * speedScale;
                                                                                                                                                                                                                        entity.angle = normalizeAngle(entity.angle + entity.angularDrift * dt * speedScale);
                                                                                                                                                                                                                        if (entity.kind === ENTITY_KIND.STARLIGHT_BEARING && nearPointer) {
                                                                                                                                                                                                                            state.score += 60;
                                                                                                                                                                                                                            state.timeUntilDawn = Math.min(state.dawnDuration, state.timeUntilDawn + 2.5);
                                                                                                                                                                                                                            state.pulseCharge = Math.min(100, state.pulseCharge + 18);
                                                                                                                                                                                                                            state.springPositions[rIdx].velocity += 2.2;
                                                                                                                                                                                                                            spawnBurst(pos.x, pos.y, PALETTE.tealBright, 12, 130);
                                                                                                                                                                                                                            spawnImpactEffect(pos.x, pos.y, PALETTE.tealBright, 0.9);
                                                                                                                                                                                                                            addFloatingText(pos.x, pos.y, "+2.5s DAWN", PALETTE.tealBright);
                                                                                                                                                                                                                            playSound("bearing_collect");
                                                                                                                                                                                                                            syncHUD();
                                                                                                                                                                                                                            state.entities.splice(i, 1);
                                                                                                                                                                                                                            consumed = true;
                                                                                                                                                                                                                            break;
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        const pos = getEntityScreenPos(entity);

                                                                                                                                                                                                                        if (entity.hitCooldown <= 0) {
                                                                                                                                                                                                                            let consumed = false;
                                                                                                                                                                                                                            for (let rIdx = 0; rIdx < layout.ringRadii.length; rIdx += 1) {
                                                                                                                                                                                                                                const ringNorm = layout.ringRadii[rIdx] / layout.dialRadius;
                                                                                                                                                                                                                                if (Math.abs(entity.radiusNorm - ringNorm) <= 0.032) {
                                                                                                                                                                                                                                    const nearPointer = angleDiff(entity.angle, state.ringAngles[rIdx]) <= 0.34;
                                                                                                                                                                                                                                    const nearTargetSocket = angleDiff(entity.angle, state.targetBearings[rIdx]) <= 0.24;
                                                                                                                                                                                                                                    const ringState = state.alignmentState.rings[rIdx];

                                                                                                                                                                                                                                    if (entity.kind === ENTITY_KIND.STARLIGHT_BEARING && nearPointer) {
                                                                                                                                                                                                                                        state.score += 60;
                                                                                                                                                                                                                                        state.timeUntilDawn = Math.min(state.dawnDuration, state.timeUntilDawn + 2.5);
                                                                                                                                                                                                                                        state.pulseCharge = Math.min(100, state.pulseCharge + 18);
                                                                                                                                                                                                                                        state.springPositions[rIdx].velocity += 2.2;
                                                                                                                                                                                                                                        spawnBurst(pos.x, pos.y, PALETTE.tealBright, 12, 130);
                                                                                                                                                                                                                                        spawnImpactEffect(pos.x, pos.y, PALETTE.tealBright, 0.9);
                                                                                                                                                                                                                                        addFloatingText(pos.x, pos.y, "+2.5s DAWN", PALETTE.tealBright);
                                                                                                                                                                                                                                        playSound("bearing_collect");
                                                                                                                                                                                                                                        syncHUD();
                                                                                                                                                                                                                                        state.entities.splice(i, 1);
                                                                                                                                                                                                                                        consumed = true;
                                                                                                                                                                                                                                        break;
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    if (
                                                                                                                                                                                                                                        entity.kind === ENTITY_KIND.MAINSPRING_COIL &&
                                                                                                                                                                                                                                        ringState.locked &&
                                                                                                                                                                                                                                        (nearPointer || nearTargetSocket)
                                                                                                                                                                                                                                    ) {
                                                                                                                                                                                                                                        state.score += 25;
                                                                                                                                                                                                                                        state.springPositions[rIdx].velocity -= 2.8;
                                                                                                                                                                                                                                        entity.hitCooldown = 0.5;
                                                                                                                                                                                                                                        spawnBurst(pos.x, pos.y, PALETTE.brassBright, 10, 120);
                                                                                                                                                                                                                                        spawnImpactEffect(pos.x, pos.y, PALETTE.brassBright, 0.85);
                                                                                                                                                                                                                                        addFloatingText(pos.x, pos.y, "+25 DEFLECTED", PALETTE.brassBright);
                                                                                                                                                                                                                                        playSound("deflect");
                                                                                                                                                                                                                                        syncHUD();
                                                                                                                                                                                                                                        state.entities.splice(i, 1);
                                                                                                                                                                                                                                        consumed = true;
                                                                                                                                                                                                                                        break;
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    if (
                                                                                                                                                                                                                                        entity.kind === ENTITY_KIND.MAINSPRING_COIL &&
                                                                                                                                                                                                                                        !ringState.locked &&
                                                                                                                                                                                                                                        (nearPointer || nearTargetSocket) &&
                                                                                                                                                                                                                                        state.collisionCooldowns.ringBump[rIdx] <= 0
                                                                                                                                                                                                                                    ) {
                                                                                                                                                                                                                                        // Knock the unlocked ring decisively out of alignment away from its target bearing.
                                                                                                                                                                                                                                        const awaySign =
                                                                                                                                                                                                                                            normalizeAngle(state.ringAngles[rIdx] - state.targetBearings[rIdx]) >= 0 ? 1 : -1;
                                                                                                                                                                                                                                        state.ringAngles[rIdx] = normalizeAngle(state.ringAngles[rIdx] + awaySign * 0.42);
                                                                                                                                                                                                                                        ringState.dwell = 0;
                                                                                                                                                                                                                                        ringState.inZone = false;
                                                                                                                                                                                                                                        ringState.error = angleDiff(state.ringAngles[rIdx], state.targetBearings[rIdx]);
                                                                                                                                                                                                                                        state.springPositions[rIdx].rest = 0;
                                                                                                                                                                                                                                        state.springPositions[rIdx].velocity -= 7.2;

                                                                                                                                                                                                                                        state.collisionCooldowns.ringBump[rIdx] = 0.75;
                                                                                                                                                                                                                                        entity.hitCooldown = 0.55;
                                                                                                                                                                                                                                        state.screenShake = Math.max(state.screenShake, 6.5);
                                                                                                                                                                                                                                        state.flashAlpha = Math.max(state.flashAlpha, 0.16);
                                                                                                                                                                                                                                        state.flashColor = PALETTE.cinderGlow;

                                                                                                                                                                                                                                        recomputeAlignmentSummary();
                                                                                                                                                                                                                                        spawnBurst(pos.x, pos.y, PALETTE.cinderGlow, 14, 150);
                                                                                                                                                                                                                                        spawnImpactEffect(pos.x, pos.y, PALETTE.cinderGlow, 1.15);
                                                                                                                                                                                                                                        addFloatingText(pos.x, pos.y, "COIL IMPACT", PALETTE.cinderGlow);
                                                                                                                                                                                                                                        playSound("spring_bump");
                                                                                                                                                                                                                                        syncHUD();
                                                                                                                                                                                                                                        state.entities.splice(i, 1);
                                                                                                                                                                                                                                        consumed = true;
                                                                                                                                                                                                                                        break;
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            if (consumed) continue;
                                                                                                                                                                                                                            if (
                                                                                                                                                                                                                                entity.kind === ENTITY_KIND.MAINSPRING_COIL &&
                                                                                                                                                                                                                                ringState.locked &&
                                                                                                                                                                                                                                (nearPointer || nearTargetSocket)
                                                                                                                                                                                                                            ) {
                                                                                                                                                                                                                                state.score += 25;
                                                                                                                                                                                                                                state.springPositions[rIdx].velocity -= 2.8;
                                                                                                                                                                                                                                entity.hitCooldown = 0.5;
                                                                                                                                                                                                                                spawnBurst(pos.x, pos.y, PALETTE.brassBright, 10, 120);
                                                                                                                                                                                                                                spawnImpactEffect(pos.x, pos.y, PALETTE.brassBright, 0.85);
                                                                                                                                                                                                                                addFloatingText(pos.x, pos.y, "+25 DEFLECTED", PALETTE.brassBright);
                                                                                                                                                                                                                                playSound("deflect");
                                                                                                                                                                                                                                syncHUD();
                                                                                                                                                                                                                                state.entities.splice(i, 1);
                                                                                                                                                                                                                                consumed = true;
                                                                                                                                                                                                                                break;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            if (entity.radiusNorm <= hubNorm + 0.018) {
                                                                                                                                                                                                                                if (entity.kind === ENTITY_KIND.MAINSPRING_COIL && state.collisionCooldowns.damage <= 0) {
                                                                                                                                                                                                                                    state.integrity = Math.max(0, state.integrity - 1);
                                                                                                                                                                                                                                    state.collisionCooldowns.damage = 0.9;
                                                                                                                                                                                                                                    state.screenShake = 11;
                                                                                                                                                                                                                                    state.flashAlpha = 0.28;
                                                                                                                                                                                                                                    state.flashColor = PALETTE.cinder;
                                                                                                                                                                                                                                    for (let s = 0; s < state.springPositions.length; s += 1) {
                                                                                                                                                                                                                                        state.springPositions[s].velocity -= 3.6;
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    spawnBurst(pos.x, pos.y, PALETTE.cinder, 18, 175);
                                                                                                                                                                                                                                    spawnImpactEffect(layout.centerX, layout.centerY, PALETTE.cinder, 1.35);
                                                                                                                                                                                                                                    addFloatingText(
                                                                                                                                                                                                                                        layout.centerX,
                                                                                                                                                                                                                                        layout.centerY - layout.hubRadius * 1.4,
                                                                                                                                                                                                                                        "SEAL CRACKED",
                                                                                                                                                                                                                                        PALETTE.cinderGlow
                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                    playSound("damage");
                                                                                                                                                                                                                                    syncHUD();
                                                                                                                                                                                                                                    if (
                                                                                                                                                                                                                                        entity.kind === ENTITY_KIND.MAINSPRING_COIL &&
                                                                                                                                                                                                                                        !ringState.locked &&
                                                                                                                                                                                                                                        (nearPointer || nearTargetSocket) &&
                                                                                                                                                                                                                                        state.collisionCooldowns.ringBump[rIdx] <= 0
                                                                                                                                                                                                                                    ) {
                                                                                                                                                                                                                                        const awaySign =
                                                                                                                                                                                                                                            normalizeAngle(state.ringAngles[rIdx] - state.targetBearings[rIdx]) >= 0 ? 1 : -1;
                                                                                                                                                                                                                                        state.ringAngles[rIdx] = normalizeAngle(state.ringAngles[rIdx] + awaySign * 0.42);
                                                                                                                                                                                                                                        ringState.dwell = 0;
                                                                                                                                                                                                                                        ringState.inZone = false;
                                                                                                                                                                                                                                        ringState.error = angleDiff(state.ringAngles[rIdx], state.targetBearings[rIdx]);
                                                                                                                                                                                                                                        state.springPositions[rIdx].rest = 0;
                                                                                                                                                                                                                                        state.springPositions[rIdx].velocity -= 7.2;

                                                                                                                                                                                                                                        if (state.integrity <= 0) {
                                                                                                                                                                                                                                            state.entities.splice(i, 1);
                                                                                                                                                                                                                                            triggerGameOver("All bearing seals fractured under mainspring coil impacts.");
                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    state.entities.splice(i, 1);
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        state.collisionCooldowns.ringBump[rIdx] = 0.75;
                                                                                                                                                                                                                        entity.hitCooldown = 0.55;
                                                                                                                                                                                                                        state.levelStats.impactsTaken += 1;
                                                                                                                                                                                                                        state.screenShake = Math.max(state.screenShake, 6.5);
                                                                                                                                                                                                                        state.flashAlpha = Math.max(state.flashAlpha, 0.16);
                                                                                                                                                                                                                        state.flashColor = PALETTE.cinderGlow;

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
                                                                                                                                                                                                                                    recomputeAlignmentSummary();
                                                                                                                                                                                                                                    spawnBurst(pos.x, pos.y, PALETTE.cinderGlow, 14, 150);
                                                                                                                                                                                                                                    spawnImpactEffect(pos.x, pos.y, PALETTE.cinderGlow, 1.15);
                                                                                                                                                                                                                                    applyScorePenalty(60 * state.currentLevel, "COIL IMPACT", pos.x, pos.y);
                                                                                                                                                                                                                                    playSound("spring_bump");
                                                                                                                                                                                                                                    syncHUD();
                                                                                                                                                                                                                                    state.entities.splice(i, 1);
                                                                                                                                                                                                                                    consumed = true;
                                                                                                                                                                                                                                    break;
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        if (consumed) continue;
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    for (let i = state.impactEffects.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                                        const fx = state.impactEffects[i];
                                                                                                                                                                                                                        fx.life -= dt;
                                                                                                                                                                                                                        const progress = 1 - Math.max(0, fx.life / fx.maxLife);
                                                                                                                                                                                                                        fx.radius = 8 + (fx.maxRadius - 8) * progress;
                                                                                                                                                                                                                        if (fx.life <= 0) {
                                                                                                                                                                                                                            state.impactEffects.splice(i, 1);
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    if (entity.radiusNorm <= hubNorm + 0.018) {
                                                                                                                                                                                                                        if (entity.kind === ENTITY_KIND.MAINSPRING_COIL && state.collisionCooldowns.damage <= 0) {
                                                                                                                                                                                                                            state.integrity = Math.max(0, state.integrity - 1);
                                                                                                                                                                                                                            state.collisionCooldowns.damage = 0.9;
                                                                                                                                                                                                                            state.levelStats.impactsTaken += 1;
                                                                                                                                                                                                                            state.screenShake = 11;
                                                                                                                                                                                                                            state.flashAlpha = 0.28;
                                                                                                                                                                                                                            state.flashColor = PALETTE.cinder;
                                                                                                                                                                                                                            for (let s = 0; s < state.springPositions.length; s += 1) {
                                                                                                                                                                                                                                state.springPositions[s].velocity -= 3.6;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            spawnBurst(pos.x, pos.y, PALETTE.cinder, 18, 175);
                                                                                                                                                                                                                            spawnImpactEffect(layout.centerX, layout.centerY, PALETTE.cinder, 1.35);
                                                                                                                                                                                                                            applyScorePenalty(
                                                                                                                                                                                                                                100 * state.currentLevel,
                                                                                                                                                                                                                                "SEAL CRACKED",
                                                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                                                layout.centerY - layout.hubRadius * 1.4
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                            playSound("damage");
                                                                                                                                                                                                                            syncHUD();

                                                                                                                                                                                                                            for (let i = state.floatingTexts.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                                                const ft = state.floatingTexts[i];
                                                                                                                                                                                                                                ft.y -= 28 * dt;
                                                                                                                                                                                                                                ft.life -= dt;
                                                                                                                                                                                                                                if (ft.life <= 0) {
                                                                                                                                                                                                                                    state.floatingTexts.splice(i, 1);
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                if (state.integrity <= 0) {
                                                                                                                                                                                                                                    state.entities.splice(i, 1);
                                                                                                                                                                                                                                    triggerGameOver("All bearing seals fractured under mainspring coil impacts.");
                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            state.entities.splice(i, 1);
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                }

                                                                                                                                                                                                                function updateWaterSystem(dt) {
                                                                                                                                                                                                                    const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                                                    const ws = state.waterSystem;
                                                                                                                                                                                                                    const fullCycle = WATER_PHASE_DURATION * 4;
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

                                                                                                                                                                                                                        ws.blockedFeedbackTimer = Math.max(0, ws.blockedFeedbackTimer - dt);
                                                                                                                                                                                                                        ws.leverAngle *= Math.exp(-8 * dt);
                                                                                                                                                                                                                        for (let i = state.impactEffects.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                                            const fx = state.impactEffects[i];
                                                                                                                                                                                                                            fx.life -= dt;
                                                                                                                                                                                                                            const progress = 1 - Math.max(0, fx.life / fx.maxLife);
                                                                                                                                                                                                                            fx.radius = 8 + (fx.maxRadius - 8) * progress;
                                                                                                                                                                                                                            if (fx.life <= 0) {
                                                                                                                                                                                                                                state.impactEffects.splice(i, 1);
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        let targetLevel = 0.16;
                                                                                                                                                                                                                        for (let i = state.floatingTexts.length - 1; i >= 0; i -= 1) {
                                                                                                                                                                                                                            const ft = state.floatingTexts[i];
                                                                                                                                                                                                                            ft.y -= 28 * dt;
                                                                                                                                                                                                                            ft.life -= dt;
                                                                                                                                                                                                                            if (ft.life <= 0) {
                                                                                                                                                                                                                                state.floatingTexts.splice(i, 1);
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    if (cfg.waterSchedule === "single_surge" && state.elapsedTime >= fullCycle) {
                                                                                                                                                                                                                        ws.singleSurgeDone = true;
                                                                                                                                                                                                                        ws.phaseIndex = 0;
                                                                                                                                                                                                                        ws.phaseName = WATER_PHASE_NAMES[0];
                                                                                                                                                                                                                        ws.phaseElapsed = 0;
                                                                                                                                                                                                                        ws.phaseCountdown = WATER_PHASE_DURATION;
                                                                                                                                                                                                                        ws.nextSurgeCountdown = 0;
                                                                                                                                                                                                                        targetLevel = 0.16;
                                                                                                                                                                                                                    } else {
                                                                                                                                                                                                                        ws.singleSurgeDone = false;
                                                                                                                                                                                                                        const cycleTime = state.elapsedTime % fullCycle;
                                                                                                                                                                                                                        const phaseIndex = Math.floor(cycleTime / WATER_PHASE_DURATION);
                                                                                                                                                                                                                        const phaseElapsed = cycleTime % WATER_PHASE_DURATION;
                                                                                                                                                                                                                        const phaseProgress = phaseElapsed / WATER_PHASE_DURATION;
                                                                                                                                                                                                                        function updateWaterSystem(dt) {
                                                                                                                                                                                                                            const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                                                            const ws = state.waterSystem;
                                                                                                                                                                                                                            const fullCycle = WATER_PHASE_DURATION * 4;

                                                                                                                                                                                                                            ws.phaseIndex = phaseIndex;
                                                                                                                                                                                                                            ws.phaseName = WATER_PHASE_NAMES[phaseIndex];
                                                                                                                                                                                                                            ws.phaseElapsed = phaseElapsed;
                                                                                                                                                                                                                            ws.phaseCountdown = Math.max(0, WATER_PHASE_DURATION - phaseElapsed);
                                                                                                                                                                                                                            ws.blockedFeedbackTimer = Math.max(0, ws.blockedFeedbackTimer - dt);
                                                                                                                                                                                                                            ws.leverAngle *= Math.exp(-8 * dt);

                                                                                                                                                                                                                            if (phaseIndex === 0) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = WATER_PHASE_DURATION * 2 - cycleTime;
                                                                                                                                                                                                                                targetLevel = 0.16;
                                                                                                                                                                                                                            } else if (phaseIndex === 1) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = WATER_PHASE_DURATION - phaseElapsed;
                                                                                                                                                                                                                                targetLevel = 0.16 + (LEVER_SUBMERGE_LEVEL - 0.16) * phaseProgress;
                                                                                                                                                                                                                            } else if (phaseIndex === 2) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = 0;
                                                                                                                                                                                                                                targetLevel = LEVER_SUBMERGE_LEVEL + 0.28 * Math.sin(phaseProgress * Math.PI);
                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = fullCycle - cycleTime + WATER_PHASE_DURATION * 2;
                                                                                                                                                                                                                                targetLevel = LEVER_SUBMERGE_LEVEL - (LEVER_SUBMERGE_LEVEL - 0.16) * phaseProgress;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        let targetLevel = 0.16;

                                                                                                                                                                                                                        if (state.calmTimer > 0) {
                                                                                                                                                                                                                            targetLevel = Math.max(0.1, targetLevel - 0.38);
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        if (cfg.waterSchedule === "single_surge" && state.elapsedTime >= fullCycle) {
                                                                                                                                                                                                                            ws.singleSurgeDone = true;
                                                                                                                                                                                                                            ws.phaseIndex = 0;
                                                                                                                                                                                                                            ws.phaseName = WATER_PHASE_NAMES[0];
                                                                                                                                                                                                                            ws.phaseElapsed = 0;
                                                                                                                                                                                                                            ws.phaseCountdown = WATER_PHASE_DURATION;
                                                                                                                                                                                                                            ws.nextSurgeCountdown = 0;
                                                                                                                                                                                                                            targetLevel = 0.16;
                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                            ws.singleSurgeDone = false;
                                                                                                                                                                                                                            const cycleTime = state.elapsedTime % fullCycle;
                                                                                                                                                                                                                            const phaseIndex = Math.floor(cycleTime / WATER_PHASE_DURATION);
                                                                                                                                                                                                                            const phaseElapsed = cycleTime % WATER_PHASE_DURATION;
                                                                                                                                                                                                                            const phaseProgress = phaseElapsed / WATER_PHASE_DURATION;

                                                                                                                                                                                                                            ws.waterLevel += (targetLevel - ws.waterLevel) * Math.min(1, dt * 5.2);
                                                                                                                                                                                                                            state.waterPhase = (state.waterPhase + dt * (1.2 + ws.waterLevel * 1.4)) % TAU;
                                                                                                                                                                                                                            ws.phaseIndex = phaseIndex;
                                                                                                                                                                                                                            ws.phaseName = WATER_PHASE_NAMES[phaseIndex];
                                                                                                                                                                                                                            ws.phaseElapsed = phaseElapsed;
                                                                                                                                                                                                                            ws.phaseCountdown = Math.max(0, WATER_PHASE_DURATION - phaseElapsed);

                                                                                                                                                                                                                            const wasSubmerged = ws.leverSubmerged;
                                                                                                                                                                                                                            const isNowSubmerged = getWaterlineY() <= getLowerLeverY() + 2;
                                                                                                                                                                                                                            ws.leverSubmerged = isNowSubmerged;
                                                                                                                                                                                                                            if (phaseIndex === 0) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = WATER_PHASE_DURATION * 2 - cycleTime;
                                                                                                                                                                                                                                targetLevel = 0.16;
                                                                                                                                                                                                                            } else if (phaseIndex === 1) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = WATER_PHASE_DURATION - phaseElapsed;
                                                                                                                                                                                                                                targetLevel = 0.16 + (LEVER_SUBMERGE_LEVEL - 0.16) * phaseProgress;
                                                                                                                                                                                                                            } else if (phaseIndex === 2) {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = 0;
                                                                                                                                                                                                                                targetLevel = LEVER_SUBMERGE_LEVEL + 0.28 * Math.sin(phaseProgress * Math.PI);
                                                                                                                                                                                                                            } else {
                                                                                                                                                                                                                                ws.nextSurgeCountdown = fullCycle - cycleTime + WATER_PHASE_DURATION * 2;
                                                                                                                                                                                                                                targetLevel = LEVER_SUBMERGE_LEVEL - (LEVER_SUBMERGE_LEVEL - 0.16) * phaseProgress;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        if (!wasSubmerged && isNowSubmerged) {
                                                                                                                                                                                                                            addFloatingText(
                                                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                                                getLowerLeverY() - 18,
                                                                                                                                                                                                                                `LEVER SUBMERGED: ${cfg.submergedLabel}`,
                                                                                                                                                                                                                                PALETTE.tealBright
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                            playSound("spring_bump");
                                                                                                                                                                                                                        } else if (wasSubmerged && !isNowSubmerged) {
                                                                                                                                                                                                                            addFloatingText(
                                                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                                                getLowerLeverY() - 18,
                                                                                                                                                                                                                                "LEVER EXPOSED",
                                                                                                                                                                                                                                PALETTE.brassBright
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                        }
                                                                                                                                                                                                                        if (state.calmTimer > 0) {
                                                                                                                                                                                                                            targetLevel = Math.max(0.1, targetLevel - 0.38);
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        function updateGame(dt) {
                                                                                                                                                                                                                            if (state.mode === GAME_STATE.PAUSED) {
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            ws.waterLevel += (targetLevel - ws.waterLevel) * Math.min(1, dt * 5.2);
                                                                                                                                                                                                                            state.waterPhase = (state.waterPhase + dt * (1.2 + ws.waterLevel * 1.4)) % TAU;

                                                                                                                                                                                                                            const idleMotion = state.mode === GAME_STATE.ACTIVE_LEVEL ? 1 : 0.35;
                                                                                                                                                                                                                            state.gearClock += dt * idleMotion;
                                                                                                                                                                                                                            state.escapementPhase += dt * (state.mode === GAME_STATE.ACTIVE_LEVEL ? 2.8 : 1.1);
                                                                                                                                                                                                                            state.outerRingAngle += dt * 0.08 * idleMotion;
                                                                                                                                                                                                                            const wasSubmerged = ws.leverSubmerged;
                                                                                                                                                                                                                            const isNowSubmerged = getWaterlineY() <= getLowerLeverY() + 2;
                                                                                                                                                                                                                            ws.leverSubmerged = isNowSubmerged;

                                                                                                                                                                                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
                                                                                                                                                                                                                                state.hubSpinAngle += dt * 0.45;
                                                                                                                                                                                                                                updateSprings(dt);
                                                                                                                                                                                                                                updateParticles(dt);
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            if (!wasSubmerged && isNowSubmerged) {
                                                                                                                                                                                                                                addFloatingText(
                                                                                                                                                                                                                                    layout.centerX,
                                                                                                                                                                                                                                    getLowerLeverY() - 18,
                                                                                                                                                                                                                                    `LEVER SUBMERGED: ${cfg.submergedLabel}`,
                                                                                                                                                                                                                                    PALETTE.tealBright
                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                playSound("spring_bump");
                                                                                                                                                                                                                            } else if (wasSubmerged && !isNowSubmerged) {
                                                                                                                                                                                                                                addFloatingText(
                                                                                                                                                                                                                                    layout.centerX,
                                                                                                                                                                                                                                    getLowerLeverY() - 18,
                                                                                                                                                                                                                                    "LEVER EXPOSED",
                                                                                                                                                                                                                                    PALETTE.brassBright
                                                                                                                                                                                                                                );
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                        const cfg = getLevelConfig(state.currentLevel);
                                                                                                                                                                                                                        state.elapsedTime += dt;
                                                                                                                                                                                                                        state.timeUntilDawn = Math.max(0, state.timeUntilDawn - dt);
                                                                                                                                                                                                                        state.waterPhase = (state.waterPhase + dt * cfg.waterSpeed) % TAU;
                                                                                                                                                                                                                        state.hubSpinAngle += dt * (0.85 + state.alignmentState.lockedCount * 0.4);
                                                                                                                                                                                                                        state.pulseCharge = Math.min(100, state.pulseCharge + dt * 4.5);
                                                                                                                                                                                                                        function updateGame(dt) {
                                                                                                                                                                                                                            if (state.mode === GAME_STATE.PAUSED) {
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            if (state.levelIntro.timer > 0) {
                                                                                                                                                                                                                                state.levelIntro.timer = Math.max(0, state.levelIntro.timer - dt);
                                                                                                                                                                                                                            }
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
                                                                                                                                                                                                                            const idleMotion = state.mode === GAME_STATE.ACTIVE_LEVEL ? 1 : 0.35;
                                                                                                                                                                                                                            state.gearClock += dt * idleMotion;
                                                                                                                                                                                                                            state.escapementPhase += dt * (state.mode === GAME_STATE.ACTIVE_LEVEL ? 2.8 : 1.1);
                                                                                                                                                                                                                            state.outerRingAngle += dt * 0.08 * idleMotion;

                                                                                                                                                                                                                            updateWaterSystem(dt);
                                                                                                                                                                                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
                                                                                                                                                                                                                                state.hubSpinAngle += dt * 0.45;
                                                                                                                                                                                                                                updateSprings(dt);
                                                                                                                                                                                                                                updateParticles(dt);
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            updateCooldowns(dt);
                                                                                                                                                                                                                            updateRingsAndAlignment(dt);
                                                                                                                                                                                                                            state.elapsedTime += dt;
                                                                                                                                                                                                                            state.timeUntilDawn = Math.max(0, state.timeUntilDawn - dt);
                                                                                                                                                                                                                            state.hubSpinAngle += dt * (0.85 + state.alignmentState.lockedCount * 0.4);
                                                                                                                                                                                                                            state.pulseCharge = Math.min(100, state.pulseCharge + dt * 4.5);

                                                                                                                                                                                                                            if (state.alignmentState.allAligned) {
                                                                                                                                                                                                                                completeLevel();
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }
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

                                                                                                                                                                                                                            updateEntities(dt);
                                                                                                                                                                                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            updateWaterSystem(dt);
                                                                                                                                                                                                                            updateCooldowns(dt);
                                                                                                                                                                                                                            updateRingsAndAlignment(dt);

                                                                                                                                                                                                                            if (state.timeUntilDawn <= 0) {
                                                                                                                                                                                                                                triggerGameOver("Dawn broke before the astrolabe rings locked.");
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            if (state.alignmentState.allAligned) {
                                                                                                                                                                                                                                completeLevel();
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            updateSprings(dt);
                                                                                                                                                                                                                            updateParticles(dt);
                                                                                                                                                                                                                            syncHUD();
                                                                                                                                                                                                                            updateEntities(dt);
                                                                                                                                                                                                                            if (state.mode !== GAME_STATE.ACTIVE_LEVEL) {
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            /* -------------------- Pocketwatch Interior Rendering -------------------- */
                                                                                                                                                                                                                            if (state.timeUntilDawn <= 0) {
                                                                                                                                                                                                                                triggerGameOver("Dawn broke before the astrolabe rings locked.");
                                                                                                                                                                                                                                return;
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            function drawBackground(timeSec) {
                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.enamelDeep;
                                                                                                                                                                                                                                ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                                updateSprings(dt);
                                                                                                                                                                                                                                updateParticles(dt);
                                                                                                                                                                                                                                syncHUD();
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            const dawnProgress =
                                                                                                                                                                                                                                state.dawnDuration > 0 ? 1 - state.timeUntilDawn / state.dawnDuration : 0;
                                                                                                                                                                                                                            /* -------------------- Pocketwatch Interior Rendering -------------------- */

                                                                                                                                                                                                                            const bgGrad = ctx.createRadialGradient(
                                                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                                                layout.centerY,
                                                                                                                                                                                                                                layout.hubRadius * 0.6,
                                                                                                                                                                                                                                layout.centerX,
                                                                                                                                                                                                                                layout.centerY,
                                                                                                                                                                                                                                layout.dialRadius * 1.55
                                                                                                                                                                                                                            );
                                                                                                                                                                                                                            bgGrad.addColorStop(0, "rgba(27, 36, 50, 0.85)");
                                                                                                                                                                                                                            bgGrad.addColorStop(0.65, "rgba(16, 27, 45, 0.72)");
                                                                                                                                                                                                                            bgGrad.addColorStop(1, "rgba(9, 16, 28, 0)");
                                                                                                                                                                                                                            ctx.fillStyle = bgGrad;
                                                                                                                                                                                                                            ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                            function drawBackground(timeSec) {
                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.enamelDeep;
                                                                                                                                                                                                                                ctx.fillRect(0, 0, layout.width, layout.height);

                                                                                                                                                                                                                                if (dawnProgress > 0.2) {
                                                                                                                                                                                                                                    const horizonAlpha = Math.min(0.24, (dawnProgress - 0.2) * 0.3);
                                                                                                                                                                                                                                    const dawnGrad = ctx.createLinearGradient(0, layout.height * 0.6, 0, layout.height);
                                                                                                                                                                                                                                    dawnGrad.addColorStop(0, "rgba(194, 152, 72, 0)");
                                                                                                                                                                                                                                    dawnGrad.addColorStop(1, `rgba(217, 119, 6, ${horizonAlpha.toFixed(3)})`);
                                                                                                                                                                                                                                    ctx.fillStyle = dawnGrad;
                                                                                                                                                                                                                                    ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                const dawnProgress =
                                                                                                                                                                                                                                    state.dawnDuration > 0 ? 1 - state.timeUntilDawn / state.dawnDuration : 0;

                                                                                                                                                                                                                                for (let i = 0; i < state.stars.length; i += 1) {
                                                                                                                                                                                                                                    const star = state.stars[i];
                                                                                                                                                                                                                                    const twinkle = 0.5 + 0.5 * Math.sin(timeSec * star.twinkleSpeed + star.phase);
                                                                                                                                                                                                                                    ctx.globalAlpha = star.alpha * twinkle;
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.enamelIvory;
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(star.xNorm * layout.width, star.yNorm * layout.height, star.size, 0, TAU);
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                ctx.globalAlpha = 1;
                                                                                                                                                                                                                                const bgGrad = ctx.createRadialGradient(
                                                                                                                                                                                                                                    layout.centerX,
                                                                                                                                                                                                                                    layout.centerY,
                                                                                                                                                                                                                                    layout.hubRadius * 0.6,
                                                                                                                                                                                                                                    layout.centerX,
                                                                                                                                                                                                                                    layout.centerY,
                                                                                                                                                                                                                                    layout.dialRadius * 1.55
                                                                                                                                                                                                                                );
                                                                                                                                                                                                                                bgGrad.addColorStop(0, "rgba(27, 36, 50, 0.85)");
                                                                                                                                                                                                                                bgGrad.addColorStop(0.65, "rgba(16, 27, 45, 0.72)");
                                                                                                                                                                                                                                bgGrad.addColorStop(1, "rgba(9, 16, 28, 0)");
                                                                                                                                                                                                                                ctx.fillStyle = bgGrad;
                                                                                                                                                                                                                                ctx.fillRect(0, 0, layout.width, layout.height);

                                                                                                                                                                                                                                if (dawnProgress > 0.2) {
                                                                                                                                                                                                                                    const horizonAlpha = Math.min(0.24, (dawnProgress - 0.2) * 0.3);
                                                                                                                                                                                                                                    const dawnGrad = ctx.createLinearGradient(0, layout.height * 0.6, 0, layout.height);
                                                                                                                                                                                                                                    dawnGrad.addColorStop(0, "rgba(194, 152, 72, 0)");
                                                                                                                                                                                                                                    dawnGrad.addColorStop(1, `rgba(217, 119, 6, ${horizonAlpha.toFixed(3)})`);
                                                                                                                                                                                                                                    ctx.fillStyle = dawnGrad;
                                                                                                                                                                                                                                    ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                function drawGear(cx, cy, radius, teeth, angle, material) {
                                                                                                                                                                                                                                    const isBrass = material === "brass";
                                                                                                                                                                                                                                    const fillMain = isBrass ? PALETTE.brassMid : PALETTE.steel;
                                                                                                                                                                                                                                    const fillRim = isBrass ? PALETTE.brassBright : PALETTE.steelLight;
                                                                                                                                                                                                                                    const strokeDark = isBrass ? PALETTE.brassPatina : PALETTE.steelDeep;
                                                                                                                                                                                                                                    for (let i = 0; i < state.stars.length; i += 1) {
                                                                                                                                                                                                                                        const star = state.stars[i];
                                                                                                                                                                                                                                        const twinkle = 0.5 + 0.5 * Math.sin(timeSec * star.twinkleSpeed + star.phase);
                                                                                                                                                                                                                                        ctx.globalAlpha = star.alpha * twinkle;
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.enamelIvory;
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(star.xNorm * layout.width, star.yNorm * layout.height, star.size, 0, TAU);
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.globalAlpha = 1;
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                ctx.translate(cx, cy);
                                                                                                                                                                                                                                ctx.rotate(angle);
                                                                                                                                                                                                                                function drawGear(cx, cy, radius, teeth, angle, material) {
                                                                                                                                                                                                                                    const isBrass = material === "brass";
                                                                                                                                                                                                                                    const fillMain = isBrass ? PALETTE.brassMid : PALETTE.steel;
                                                                                                                                                                                                                                    const fillRim = isBrass ? PALETTE.brassBright : PALETTE.steelLight;
                                                                                                                                                                                                                                    const strokeDark = isBrass ? PALETTE.brassPatina : PALETTE.steelDeep;

                                                                                                                                                                                                                                    // Gear teeth silhouette
                                                                                                                                                                                                                                    const outerR = radius;
                                                                                                                                                                                                                                    const rootR = radius * 0.84;
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    for (let i = 0; i < teeth; i += 1) {
                                                                                                                                                                                                                                        const a0 = (i / teeth) * TAU;
                                                                                                                                                                                                                                        const a1 = ((i + 0.22) / teeth) * TAU;
                                                                                                                                                                                                                                        const a2 = ((i + 0.52) / teeth) * TAU;
                                                                                                                                                                                                                                        const a3 = ((i + 0.74) / teeth) * TAU;
                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.translate(cx, cy);
                                                                                                                                                                                                                                        ctx.rotate(angle);

                                                                                                                                                                                                                                        if (i === 0) ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
                                                                                                                                                                                                                                        else ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
                                                                                                                                                                                                                                        const outerR = radius;
                                                                                                                                                                                                                                        const rootR = radius * 0.84;
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        for (let i = 0; i < teeth; i += 1) {
                                                                                                                                                                                                                                            const a0 = (i / teeth) * TAU;
                                                                                                                                                                                                                                            const a1 = ((i + 0.22) / teeth) * TAU;
                                                                                                                                                                                                                                            const a2 = ((i + 0.52) / teeth) * TAU;
                                                                                                                                                                                                                                            const a3 = ((i + 0.74) / teeth) * TAU;

                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        ctx.closePath();
                                                                                                                                                                                                                                        ctx.fillStyle = fillMain;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        ctx.strokeStyle = strokeDark;
                                                                                                                                                                                                                                        ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        if (i === 0) ctx.moveTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);
                                                                                                                                                                                                                                        else ctx.lineTo(Math.cos(a0) * rootR, Math.sin(a0) * rootR);

                                                                                                                                                                                                                                        // Inner wheel rim & cutout spokes
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, rootR * 0.8, 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        ctx.strokeStyle = fillRim;
                                                                                                                                                                                                                                        ctx.lineWidth = 1.5;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(a3) * rootR, Math.sin(a3) * rootR);
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.closePath();
                                                                                                                                                                                                                                    ctx.fillStyle = fillMain;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = strokeDark;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    const spokes = 5;
                                                                                                                                                                                                                                    ctx.strokeStyle = fillMain;
                                                                                                                                                                                                                                    ctx.lineWidth = Math.max(2, radius * 0.12);
                                                                                                                                                                                                                                    for (let s = 0; s < spokes; s += 1) {
                                                                                                                                                                                                                                        const sa = (s / spokes) * TAU;
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.moveTo(0, 0);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(sa) * rootR * 0.78, Math.sin(sa) * rootR * 0.78);
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, rootR * 0.8, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = fillRim;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.5;
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    // Center arbor jewel/pin
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, radius * 0.22, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = fillRim;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    const spokes = 5;
                                                                                                                                                                                                                                    ctx.strokeStyle = fillMain;
                                                                                                                                                                                                                                    ctx.lineWidth = Math.max(2, radius * 0.12);
                                                                                                                                                                                                                                    for (let s = 0; s < spokes; s += 1) {
                                                                                                                                                                                                                                        const sa = (s / spokes) * TAU;
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.moveTo(0, 0);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(sa) * rootR * 0.78, Math.sin(sa) * rootR * 0.78);
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, radius * 0.1, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.teal;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, radius * 0.22, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = fillRim;
                                                                                                                                                                                                                                    ctx.fill();

                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                ctx.arc(0, 0, radius * 0.1, 0, TAU);
                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.teal;
                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                function drawEscapementAssembly() {
                                                                                                                                                                                                                                    const cx = layout.centerX - layout.dialRadius * 0.43;
                                                                                                                                                                                                                                    const cy = layout.centerY - layout.dialRadius * 0.38;
                                                                                                                                                                                                                                    const wheelR = layout.dialRadius * 0.145;
                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                function drawEscapementAssembly() {
                                                                                                                                                                                                                                    const cx = layout.centerX - layout.dialRadius * 0.43;
                                                                                                                                                                                                                                    const cy = layout.centerY - layout.dialRadius * 0.38;
                                                                                                                                                                                                                                    const wheelR = layout.dialRadius * 0.145;

                                                                                                                                                                                                                                    // Dark-steel movement bridge backing the escapement
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.roundRect(
                                                                                                                                                                                                                                        cx - wheelR * 1.45,
                                                                                                                                                                                                                                        cy - wheelR * 1.7,
                                                                                                                                                                                                                                        wheelR * 2.9,
                                                                                                                                                                                                                                        wheelR * 3.1,
                                                                                                                                                                                                                                        wheelR * 0.45
                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                    ctx.fillStyle = "rgba(15, 21, 32, 0.78)";
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = "rgba(194, 152, 72, 0.4)";
                                                                                                                                                                                                                                    ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                    ctx.save();

                                                                                                                                                                                                                                    // Escape wheel advancing in discrete tick-tock steps
                                                                                                                                                                                                                                    const toothCount = 15;
                                                                                                                                                                                                                                    const tickProgress = state.escapementPhase;
                                                                                                                                                                                                                                    const discreteStep = Math.floor(tickProgress);
                                                                                                                                                                                                                                    const frac = tickProgress - discreteStep;
                                                                                                                                                                                                                                    const smoothImpulse = frac < 0.25 ? frac / 0.25 : 1;
                                                                                                                                                                                                                                    const escapeAngle = ((discreteStep + smoothImpulse) * TAU) / toothCount;
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.roundRect(
                                                                                                                                                                                                                                        cx - wheelR * 1.45,
                                                                                                                                                                                                                                        cy - wheelR * 1.7,
                                                                                                                                                                                                                                        wheelR * 2.9,
                                                                                                                                                                                                                                        wheelR * 3.1,
                                                                                                                                                                                                                                        wheelR * 0.45
                                                                                                                                                                                                                                    );
                                                                                                                                                                                                                                    ctx.fillStyle = "rgba(15, 21, 32, 0.78)";
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = "rgba(194, 152, 72, 0.4)";
                                                                                                                                                                                                                                    ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                    ctx.translate(cx, cy + wheelR * 0.24);
                                                                                                                                                                                                                                    ctx.rotate(escapeAngle);
                                                                                                                                                                                                                                    const toothCount = 15;
                                                                                                                                                                                                                                    const tickProgress = state.escapementPhase;
                                                                                                                                                                                                                                    const discreteStep = Math.floor(tickProgress);
                                                                                                                                                                                                                                    const frac = tickProgress - discreteStep;
                                                                                                                                                                                                                                    const smoothImpulse = frac < 0.25 ? frac / 0.25 : 1;
                                                                                                                                                                                                                                    const escapeAngle = ((discreteStep + smoothImpulse) * TAU) / toothCount;

                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    for (let i = 0; i < toothCount; i += 1) {
                                                                                                                                                                                                                                        const a0 = (i / toothCount) * TAU;
                                                                                                                                                                                                                                        const aTip = ((i + 0.36) / toothCount) * TAU;
                                                                                                                                                                                                                                        const aRoot = ((i + 0.56) / toothCount) * TAU;
                                                                                                                                                                                                                                        if (i === 0) ctx.moveTo(Math.cos(a0) * wheelR * 0.68, Math.sin(a0) * wheelR * 0.68);
                                                                                                                                                                                                                                        else ctx.lineTo(Math.cos(a0) * wheelR * 0.68, Math.sin(a0) * wheelR * 0.68);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(aTip) * wheelR, Math.sin(aTip) * wheelR);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(aRoot) * wheelR * 0.68, Math.sin(aRoot) * wheelR * 0.68);
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.closePath();
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.brass;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.1;
                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                    ctx.translate(cx, cy + wheelR * 0.24);
                                                                                                                                                                                                                                    ctx.rotate(escapeAngle);

                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, wheelR * 0.44, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    for (let i = 0; i < toothCount; i += 1) {
                                                                                                                                                                                                                                        const a0 = (i / toothCount) * TAU;
                                                                                                                                                                                                                                        const aTip = ((i + 0.36) / toothCount) * TAU;
                                                                                                                                                                                                                                        const aRoot = ((i + 0.56) / toothCount) * TAU;
                                                                                                                                                                                                                                        if (i === 0) ctx.moveTo(Math.cos(a0) * wheelR * 0.68, Math.sin(a0) * wheelR * 0.68);
                                                                                                                                                                                                                                        else ctx.lineTo(Math.cos(a0) * wheelR * 0.68, Math.sin(a0) * wheelR * 0.68);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(aTip) * wheelR, Math.sin(aTip) * wheelR);
                                                                                                                                                                                                                                        ctx.lineTo(Math.cos(aRoot) * wheelR * 0.68, Math.sin(aRoot) * wheelR * 0.68);
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.closePath();
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.brass;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.1;
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, wheelR * 0.16, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.teal;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, wheelR * 0.44, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                    ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    // Rocking dark-steel pallet fork & pallet arms above the escape wheel
                                                                                                                                                                                                                                    const pivotX = cx;
                                                                                                                                                                                                                                    const pivotY = cy - wheelR * 1.02;
                                                                                                                                                                                                                                    const palletRock = Math.sin(state.escapementPhase * Math.PI) * 0.26;
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, wheelR * 0.16, 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.teal;
                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                    ctx.restore();

                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                    ctx.translate(pivotX, pivotY);
                                                                                                                                                                                                                                    ctx.rotate(palletRock);
                                                                                                                                                                                                                                    const pivotX = cx;
                                                                                                                                                                                                                                    const pivotY = cy - wheelR * 1.02;
                                                                                                                                                                                                                                    const palletRock = Math.sin(state.escapementPhase * Math.PI) * 0.26;

                                                                                                                                                                                                                                    // Pallet stem + left/right anchor arms
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.steelLight;
                                                                                                                                                                                                                                    ctx.lineWidth = Math.max(2.2, wheelR * 0.14);
                                                                                                                                                                                                                                    ctx.lineCap = "round";
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.moveTo(0, -wheelR * 0.42);
                                                                                                                                                                                                                                    ctx.lineTo(0, wheelR * 0.14);
                                                                                                                                                                                                                                    ctx.moveTo(-wheelR * 0.68, wheelR * 0.48);
                                                                                                                                                                                                                                    ctx.lineTo(0, wheelR * 0.12);
                                                                                                                                                                                                                                    ctx.lineTo(wheelR * 0.68, wheelR * 0.48);
                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                    ctx.translate(pivotX, pivotY);
                                                                                                                                                                                                                                    ctx.rotate(palletRock);

                                                                                                                                                                                                                                    // Entry and exit teal pallet jewels
                                                                                                                                                                                                                                    const jewelPositions = [
                                                                                                                                                                                                                                        [-wheelR * 0.68, wheelR * 0.48],
                                                                                                                                                                                                                                        [wheelR * 0.68, wheelR * 0.48],
                                                                                                                                                                                                                                    ];
                                                                                                                                                                                                                                    for (let j = 0; j < jewelPositions.length; j += 1) {
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(jewelPositions[j][0], jewelPositions[j][1], Math.max(2.4, wheelR * 0.11), 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.tealBright;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    ctx.strokeStyle = PALETTE.steelLight;
                                                                                                                                                                                                                                    ctx.lineWidth = Math.max(2.2, wheelR * 0.14);
                                                                                                                                                                                                                                    ctx.lineCap = "round";
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.moveTo(0, -wheelR * 0.42);
                                                                                                                                                                                                                                    ctx.lineTo(0, wheelR * 0.14);
                                                                                                                                                                                                                                    ctx.moveTo(-wheelR * 0.68, wheelR * 0.48);
                                                                                                                                                                                                                                    ctx.lineTo(0, wheelR * 0.12);
                                                                                                                                                                                                                                    ctx.lineTo(wheelR * 0.68, wheelR * 0.48);
                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                    // Anchor pivot screw
                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                    ctx.arc(0, 0, Math.max(2.6, wheelR * 0.14), 0, TAU);
                                                                                                                                                                                                                                    ctx.fillStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                    ctx.fill();

                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                    const jewelPositions = [
                                                                                                                                                                                                                                        [-wheelR * 0.68, wheelR * 0.48],
                                                                                                                                                                                                                                        [wheelR * 0.68, wheelR * 0.48],
                                                                                                                                                                                                                                    ];
                                                                                                                                                                                                                                    for (let j = 0; j < jewelPositions.length; j += 1) {
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(jewelPositions[j][0], jewelPositions[j][1], Math.max(2.4, wheelR * 0.11), 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.tealBright;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    function drawPocketwatchCasing(timeSec) {
                                                                                                                                                                                                                                        const cx = layout.centerX;
                                                                                                                                                                                                                                        const cy = layout.centerY;
                                                                                                                                                                                                                                        const R = layout.dialRadius;
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, Math.max(2.6, wheelR * 0.14), 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                        ctx.fill();

                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    // 12 o'clock winding stem, fluted brass crown, and pocketwatch bow loop
                                                                                                                                                                                                                                    const crownY = cy - R * 1.15;
                                                                                                                                                                                                                                    const crownW = R * 0.16;
                                                                                                                                                                                                                                    const crownH = R * 0.095;
                                                                                                                                                                                                                                    function drawPocketwatchCasing(timeSec) {
                                                                                                                                                                                                                                        const cx = layout.centerX;
                                                                                                                                                                                                                                        const cy = layout.centerY;
                                                                                                                                                                                                                                        const R = layout.dialRadius;

                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.ellipse(cx, crownY - crownH * 0.65, crownW * 0.92, crownH * 1.15, 0, Math.PI, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                        ctx.lineWidth = Math.max(3, R * 0.024);
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        ctx.save();

                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.brassMid;
                                                                                                                                                                                                                                        ctx.fillRect(cx - crownW * 0.36, cy - R * 1.14, crownW * 0.72, R * 0.07);
                                                                                                                                                                                                                                        const crownY = cy - R * 1.15;
                                                                                                                                                                                                                                        const crownW = R * 0.16;
                                                                                                                                                                                                                                        const crownH = R * 0.095;

                                                                                                                                                                                                                                        const crownGrad = ctx.createLinearGradient(cx - crownW, crownY, cx + crownW, crownY);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0, PALETTE.brassDark);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0.35, PALETTE.brassBright);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0.65, PALETTE.brass);
                                                                                                                                                                                                                                        crownGrad.addColorStop(1, PALETTE.brassDark);
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.roundRect(cx - crownW, crownY - crownH * 0.5, crownW * 2, crownH, crownH * 0.3);
                                                                                                                                                                                                                                        ctx.fillStyle = crownGrad;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.brassPatina;
                                                                                                                                                                                                                                        ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.ellipse(cx, crownY - crownH * 0.65, crownW * 0.92, crownH * 1.15, 0, Math.PI, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                        ctx.lineWidth = Math.max(3, R * 0.024);
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        // Outer aged-brass pocketwatch bezel
                                                                                                                                                                                                                                        const outerBezel = R * 1.11;
                                                                                                                                                                                                                                        const caseGrad = ctx.createRadialGradient(
                                                                                                                                                                                                                                            cx - R * 0.3,
                                                                                                                                                                                                                                            cy - R * 0.3,
                                                                                                                                                                                                                                            R * 0.4,
                                                                                                                                                                                                                                            cx,
                                                                                                                                                                                                                                            cy,
                                                                                                                                                                                                                                            outerBezel
                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                        caseGrad.addColorStop(0, PALETTE.brassBright);
                                                                                                                                                                                                                                        caseGrad.addColorStop(0.76, PALETTE.brass);
                                                                                                                                                                                                                                        caseGrad.addColorStop(0.92, PALETTE.brassMid);
                                                                                                                                                                                                                                        caseGrad.addColorStop(1, PALETTE.brassPatina);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.brassMid;
                                                                                                                                                                                                                                        ctx.fillRect(cx - crownW * 0.36, cy - R * 1.14, crownW * 0.72, R * 0.07);

                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, outerBezel, 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = caseGrad;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        const crownGrad = ctx.createLinearGradient(cx - crownW, crownY, cx + crownW, crownY);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0, PALETTE.brassDark);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0.35, PALETTE.brassBright);
                                                                                                                                                                                                                                        crownGrad.addColorStop(0.65, PALETTE.brass);
                                                                                                                                                                                                                                        crownGrad.addColorStop(1, PALETTE.brassDark);
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.roundRect(cx - crownW, crownY - crownH * 0.5, crownW * 2, crownH, crownH * 0.3);
                                                                                                                                                                                                                                        ctx.fillStyle = crownGrad;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.brassPatina;
                                                                                                                                                                                                                                        ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        // Chamfered steel-and-brass inner step
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 1.03, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                        ctx.lineWidth = Math.max(3, R * 0.02);
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        const outerBezel = R * 1.11;
                                                                                                                                                                                                                                        const caseGrad = ctx.createRadialGradient(
                                                                                                                                                                                                                                            cx - R * 0.3,
                                                                                                                                                                                                                                            cy - R * 0.3,
                                                                                                                                                                                                                                            R * 0.4,
                                                                                                                                                                                                                                            cx,
                                                                                                                                                                                                                                            cy,
                                                                                                                                                                                                                                            outerBezel
                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                        caseGrad.addColorStop(0, PALETTE.brassBright);
                                                                                                                                                                                                                                        caseGrad.addColorStop(0.76, PALETTE.brass);
                                                                                                                                                                                                                                        caseGrad.addColorStop(0.92, PALETTE.brassMid);
                                                                                                                                                                                                                                        caseGrad.addColorStop(1, PALETTE.brassPatina);

                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.995, 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.enamel;
                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, outerBezel, 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = caseGrad;
                                                                                                                                                                                                                                        ctx.fill();

                                                                                                                                                                                                                                        // Clipped pocketwatch interior: star field, gears, escapement, and waterline
                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.985, 0, TAU);
                                                                                                                                                                                                                                        ctx.clip();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 1.03, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                        ctx.lineWidth = Math.max(3, R * 0.02);
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        // Deep enamel inner gradient
                                                                                                                                                                                                                                        const dialGrad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
                                                                                                                                                                                                                                        dialGrad.addColorStop(0, "#142238");
                                                                                                                                                                                                                                        dialGrad.addColorStop(0.7, PALETTE.enamel);
                                                                                                                                                                                                                                        dialGrad.addColorStop(1, PALETTE.enamelDeep);
                                                                                                                                                                                                                                        ctx.fillStyle = dialGrad;
                                                                                                                                                                                                                                        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.995, 0, TAU);
                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.enamel;
                                                                                                                                                                                                                                        ctx.fill();

                                                                                                                                                                                                                                        // Interior enamel star field
                                                                                                                                                                                                                                        for (let i = 0; i < state.stars.length; i += 1) {
                                                                                                                                                                                                                                            const s = state.stars[i];
                                                                                                                                                                                                                                            const sx = cx + (s.xNorm - 0.5) * R * 1.9;
                                                                                                                                                                                                                                            const sy = cy + (s.yNorm - 0.5) * R * 1.9;
                                                                                                                                                                                                                                            const twinkle = 0.4 + 0.6 * Math.sin(timeSec * s.twinkleSpeed + s.phase);
                                                                                                                                                                                                                                            ctx.globalAlpha = s.alpha * twinkle * 0.9;
                                                                                                                                                                                                                                            ctx.fillStyle = PALETTE.enamelIvory;
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.arc(sx, sy, s.size * 0.95, 0, TAU);
                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        ctx.globalAlpha = 1;
                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.985, 0, TAU);
                                                                                                                                                                                                                                        ctx.clip();

                                                                                                                                                                                                                                        // Dark-steel skeletonized movement plate ring
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.68, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(51, 65, 85, 0.45)";
                                                                                                                                                                                                                                        ctx.lineWidth = R * 0.14;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        const dialGrad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
                                                                                                                                                                                                                                        dialGrad.addColorStop(0, "#142238");
                                                                                                                                                                                                                                        dialGrad.addColorStop(0.7, PALETTE.enamel);
                                                                                                                                                                                                                                        dialGrad.addColorStop(1, PALETTE.enamelDeep);
                                                                                                                                                                                                                                        ctx.fillStyle = dialGrad;
                                                                                                                                                                                                                                        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

                                                                                                                                                                                                                                        // Interlocking brass & steel gears
                                                                                                                                                                                                                                        for (let i = 0; i < MOVEMENT_GEARS.length; i += 1) {
                                                                                                                                                                                                                                            const g = MOVEMENT_GEARS[i];
                                                                                                                                                                                                                                            drawGear(
                                                                                                                                                                                                                                                cx + g.xNorm * R,
                                                                                                                                                                                                                                                cy + g.yNorm * R,
                                                                                                                                                                                                                                                g.radiusNorm * R,
                                                                                                                                                                                                                                                g.teeth,
                                                                                                                                                                                                                                                state.gearClock * g.ratio,
                                                                                                                                                                                                                                                g.material
                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        for (let i = 0; i < state.stars.length; i += 1) {
                                                                                                                                                                                                                                            const s = state.stars[i];
                                                                                                                                                                                                                                            const sx = cx + (s.xNorm - 0.5) * R * 1.9;
                                                                                                                                                                                                                                            const sy = cy + (s.yNorm - 0.5) * R * 1.9;
                                                                                                                                                                                                                                            const twinkle = 0.4 + 0.6 * Math.sin(timeSec * s.twinkleSpeed + s.phase);
                                                                                                                                                                                                                                            ctx.globalAlpha = s.alpha * twinkle * 0.9;
                                                                                                                                                                                                                                            ctx.fillStyle = PALETTE.enamelIvory;
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.arc(sx, sy, s.size * 0.95, 0, TAU);
                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                        ctx.globalAlpha = 1;

                                                                                                                                                                                                                                        // Swiss lever escapement wheel + pallet arms
                                                                                                                                                                                                                                        drawEscapementAssembly();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(cx, cy, R * 0.68, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(51, 65, 85, 0.45)";
                                                                                                                                                                                                                                        ctx.lineWidth = R * 0.14;
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        // Lower escapement control lever (submerged when waterline rises past it)
                                                                                                                                                                                                                                        drawLowerLever();
                                                                                                                                                                                                                                        for (let i = 0; i < MOVEMENT_GEARS.length; i += 1) {
                                                                                                                                                                                                                                            const g = MOVEMENT_GEARS[i];
                                                                                                                                                                                                                                            drawGear(
                                                                                                                                                                                                                                                cx + g.xNorm * R,
                                                                                                                                                                                                                                                cy + g.yNorm * R,
                                                                                                                                                                                                                                                g.radiusNorm * R,
                                                                                                                                                                                                                                                g.teeth,
                                                                                                                                                                                                                                                state.gearClock * g.ratio,
                                                                                                                                                                                                                                                g.material
                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        // Animated teal waterline basin
                                                                                                                                                                                                                                        drawWaterPhaseBasin();
                                                                                                                                                                                                                                        drawEscapementAssembly();
                                                                                                                                                                                                                                        drawLowerLever();
                                                                                                                                                                                                                                        drawWaterPhaseBasin();

                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                        ctx.restore();

                                                                                                                                                                                                                                        // Engraved chapter ring & tick marks
                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.translate(cx, cy);
                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.translate(cx, cy);

                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, R * 0.97, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(229, 197, 121, 0.55)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1.6;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, R * 0.97, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(229, 197, 121, 0.55)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1.6;
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, R * 0.89, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(179, 136, 59, 0.35)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                        ctx.arc(0, 0, R * 0.89, 0, TAU);
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(179, 136, 59, 0.35)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                        ctx.stroke();

                                                                                                                                                                                                                                        const tickCount = 60;
                                                                                                                                                                                                                                        for (let i = 0; i < tickCount; i += 1) {
                                                                                                                                                                                                                                            const a = (i / tickCount) * TAU - Math.PI / 2;
                                                                                                                                                                                                                                            const isMajor = i % 5 === 0;
                                                                                                                                                                                                                                            const isCardinal = i % 15 === 0;
                                                                                                                                                                                                                                            const inner = R * (isCardinal ? 0.875 : isMajor ? 0.9 : 0.935);
                                                                                                                                                                                                                                            const outer = R * 0.972;
                                                                                                                                                                                                                                            const tickCount = 60;
                                                                                                                                                                                                                                            for (let i = 0; i < tickCount; i += 1) {
                                                                                                                                                                                                                                                const a = (i / tickCount) * TAU - Math.PI / 2;
                                                                                                                                                                                                                                                const isMajor = i % 5 === 0;
                                                                                                                                                                                                                                                const isCardinal = i % 15 === 0;
                                                                                                                                                                                                                                                const inner = R * (isCardinal ? 0.875 : isMajor ? 0.9 : 0.935);
                                                                                                                                                                                                                                                const outer = R * 0.972;

                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
                                                                                                                                                                                                                                                ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
                                                                                                                                                                                                                                                ctx.strokeStyle = isCardinal
                                                                                                                                                                                                                                                    ? PALETTE.tealBright
                                                                                                                                                                                                                                                    : isMajor
                                                                                                                                                                                                                                                        ? PALETTE.brassBright
                                                                                                                                                                                                                                                        : "rgba(242, 234, 215, 0.38)";
                                                                                                                                                                                                                                                ctx.lineWidth = isCardinal ? 2.4 : isMajor ? 1.7 : 1;
                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(Math.cos(a) * inner, Math.sin(a) * inner);
                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(a) * outer, Math.sin(a) * outer);
                                                                                                                                                                                                                                            ctx.strokeStyle = isCardinal
                                                                                                                                                                                                                                                ? PALETTE.tealBright
                                                                                                                                                                                                                                                : isMajor
                                                                                                                                                                                                                                                    ? PALETTE.brassBright
                                                                                                                                                                                                                                                    : "rgba(242, 234, 215, 0.38)";
                                                                                                                                                                                                                                            ctx.lineWidth = isCardinal ? 2.4 : isMajor ? 1.7 : 1;
                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        // Subtle azimuth crosshair lines
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(179, 136, 59, 0.14)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1;
                                                                                                                                                                                                                                        for (let i = 0; i < 12; i += 1) {
                                                                                                                                                                                                                                            const angle = (i / 12) * TAU;
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(Math.cos(angle) * layout.hubRadius, Math.sin(angle) * layout.hubRadius);
                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(angle) * R * 0.89, Math.sin(angle) * R * 0.89);
                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                        ctx.strokeStyle = "rgba(179, 136, 59, 0.14)";
                                                                                                                                                                                                                                        ctx.lineWidth = 1;
                                                                                                                                                                                                                                        for (let i = 0; i < 12; i += 1) {
                                                                                                                                                                                                                                            const angle = (i / 12) * TAU;
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(Math.cos(angle) * layout.hubRadius, Math.sin(angle) * layout.hubRadius);
                                                                                                                                                                                                                                            ctx.lineTo(Math.cos(angle) * R * 0.89, Math.sin(angle) * R * 0.89);
                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        function drawLowerLever() {
                                                                                                                                                                                                                                            const cx = layout.centerX;
                                                                                                                                                                                                                                            const leverY = getLowerLeverY();
                                                                                                                                                                                                                                            const R = layout.dialRadius;
                                                                                                                                                                                                                                            const armHalf = R * 0.19;
                                                                                                                                                                                                                                            const submerged = state.waterSystem.leverSubmerged;
                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                        ctx.translate(cx, leverY);
                                                                                                                                                                                                                                        function drawLowerLever() {
                                                                                                                                                                                                                                            const cx = layout.centerX;
                                                                                                                                                                                                                                            const leverY = getLowerLeverY();
                                                                                                                                                                                                                                            const R = layout.dialRadius;
                                                                                                                                                                                                                                            const armHalf = R * 0.19;
                                                                                                                                                                                                                                            const submerged = state.waterSystem.leverSubmerged;

                                                                                                                                                                                                                                            // Steel mounting bracket
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.roundRect(-armHalf * 1.15, -R * 0.045, armHalf * 2.3, R * 0.09, R * 0.03);
                                                                                                                                                                                                                                            ctx.fillStyle = "rgba(15, 21, 32, 0.85)";
                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                            ctx.strokeStyle = submerged ? PALETTE.tealMid : PALETTE.brassMid;
                                                                                                                                                                                                                                            ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                            ctx.translate(cx, leverY);

                                                                                                                                                                                                                                            // Rocking brass & steel lever arm
                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                            ctx.rotate(state.waterSystem.leverAngle);
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(-armHalf, 0);
                                                                                                                                                                                                                                            ctx.lineTo(armHalf, 0);
                                                                                                                                                                                                                                            ctx.strokeStyle = submerged ? PALETTE.tealBright : PALETTE.brassBright;
                                                                                                                                                                                                                                            ctx.lineWidth = Math.max(4, R * 0.028);
                                                                                                                                                                                                                                            ctx.lineCap = "round";
                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.roundRect(-armHalf * 1.15, -R * 0.045, armHalf * 2.3, R * 0.09, R * 0.03);
                                                                                                                                                                                                                                            ctx.fillStyle = "rgba(15, 21, 32, 0.85)";
                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                            ctx.strokeStyle = submerged ? PALETTE.tealMid : PALETTE.brassMid;
                                                                                                                                                                                                                                            ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                            ctx.stroke();

                                                                                                                                                                                                                                            // Lever end counterweights
                                                                                                                                                                                                                                            const ends = [-armHalf, armHalf];
                                                                                                                                                                                                                                            for (let i = 0; i < ends.length; i += 1) {
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.arc(ends[i], 0, Math.max(3.5, R * 0.024), 0, TAU);
                                                                                                                                                                                                                                                ctx.fillStyle = submerged ? PALETTE.teal : PALETTE.brass;
                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                            ctx.rotate(state.waterSystem.leverAngle);
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(-armHalf, 0);
                                                                                                                                                                                                                                            ctx.lineTo(armHalf, 0);
                                                                                                                                                                                                                                            ctx.strokeStyle = submerged ? PALETTE.tealBright : PALETTE.brassBright;
                                                                                                                                                                                                                                            ctx.lineWidth = Math.max(4, R * 0.028);
                                                                                                                                                                                                                                            ctx.lineCap = "round";
                                                                                                                                                                                                                                            ctx.stroke();

                                                                                                                                                                                                                                            // Center lever pivot jewel
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.arc(0, 0, Math.max(4, R * 0.028), 0, TAU);
                                                                                                                                                                                                                                            ctx.fillStyle = submerged ? PALETTE.tealBright : PALETTE.enamelIvory;
                                                                                                                                                                                                                                            ctx.fill();

                                                                                                                                                                                                                                            // Status tag right below the lever
                                                                                                                                                                                                                                            ctx.font = `700 ${Math.max(9, Math.round(R * 0.048))}px system-ui, -apple-system, sans-serif`;
                                                                                                                                                                                                                                            ctx.textAlign = "center";
                                                                                                                                                                                                                                            ctx.fillStyle = submerged ? PALETTE.tealBright : "rgba(229, 197, 121, 0.85)";
                                                                                                                                                                                                                                            ctx.fillText(submerged ? "LEVER SUBMERGED" : "LOWER LEVER", 0, R * 0.095);

                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                            const ends = [-armHalf, armHalf];
                                                                                                                                                                                                                                            for (let i = 0; i < ends.length; i += 1) {
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.arc(ends[i], 0, Math.max(3.5, R * 0.024), 0, TAU);
                                                                                                                                                                                                                                                ctx.fillStyle = submerged ? PALETTE.teal : PALETTE.brass;
                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            ctx.restore();

                                                                                                                                                                                                                                            function drawWaterPhaseBasin() {
                                                                                                                                                                                                                                                const cx = layout.centerX;
                                                                                                                                                                                                                                                const cy = layout.centerY;
                                                                                                                                                                                                                                                const R = layout.dialRadius * 0.97;
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.arc(0, 0, Math.max(4, R * 0.028), 0, TAU);
                                                                                                                                                                                                                                                ctx.fillStyle = submerged ? PALETTE.tealBright : PALETTE.enamelIvory;
                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                const surgeNorm = 0.5 + 0.5 * Math.sin(state.waterPhase);
                                                                                                                                                                                                                                                const surfaceY = cy + R * (0.64 - surgeNorm * 0.44);
                                                                                                                                                                                                                                                const waveAmp = R * (state.calmTimer > 0 ? 0.018 : 0.042);
                                                                                                                                                                                                                                                const surfaceY = getWaterlineY();
                                                                                                                                                                                                                                                const waveAmp = R * (state.calmTimer > 0 ? 0.014 : 0.026);
                                                                                                                                                                                                                                                ctx.font = `700 ${Math.max(9, Math.round(R * 0.048))}px system-ui, -apple-system, sans-serif`;
                                                                                                                                                                                                                                                ctx.textAlign = "center";
                                                                                                                                                                                                                                                ctx.fillStyle = submerged ? PALETTE.tealBright : "rgba(229, 197, 121, 0.85)";
                                                                                                                                                                                                                                                ctx.fillText(submerged ? "LEVER SUBMERGED" : "LOWER LEVER", 0, R * 0.095);

                                                                                                                                                                                                                                                // Back teal wave layer
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.moveTo(cx - R, cy + R);
                                                                                                                                                                                                                                                for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                    const rel = (x - cx) / R;
                                                                                                                                                                                                                                                    const y =
                                                                                                                                                                                                                                                        surfaceY +
                                                                                                                                                                                                                                                        Math.sin(rel * 3.8 - state.waterPhase * 1.1) * (waveAmp * 0.85) -
                                                                                                                                                                                                                                                        waveAmp * 0.4;
                                                                                                                                                                                                                                                    ctx.lineTo(x, y);
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                ctx.lineTo(cx + R, cy + R);
                                                                                                                                                                                                                                                ctx.closePath();
                                                                                                                                                                                                                                                ctx.fillStyle = "rgba(15, 118, 110, 0.28)";
                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                            // Front teal wave layer
                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                            ctx.moveTo(cx - R, cy + R);
                                                                                                                                                                                                                                            for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                const rel = (x - cx) / R;
                                                                                                                                                                                                                                                const y = surfaceY + Math.sin(rel * 4.4 + state.waterPhase * 1.5) * waveAmp;
                                                                                                                                                                                                                                                ctx.lineTo(x, y);
                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                            ctx.lineTo(cx + R, cy + R);
                                                                                                                                                                                                                                            ctx.closePath();
                                                                                                                                                                                                                                            function drawWaterPhaseBasin() {
                                                                                                                                                                                                                                                const cx = layout.centerX;
                                                                                                                                                                                                                                                const cy = layout.centerY;
                                                                                                                                                                                                                                                const R = layout.dialRadius * 0.97;

                                                                                                                                                                                                                                                const waterGrad = ctx.createLinearGradient(0, surfaceY - waveAmp, 0, cy + R);
                                                                                                                                                                                                                                                waterGrad.addColorStop(0, "rgba(45, 212, 191, 0.26)");
                                                                                                                                                                                                                                                waterGrad.addColorStop(1, "rgba(15, 118, 110, 0.14)");
                                                                                                                                                                                                                                                ctx.fillStyle = waterGrad;
                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                const surfaceY = getWaterlineY();
                                                                                                                                                                                                                                                const waveAmp = R * (state.calmTimer > 0 ? 0.014 : 0.026);

                                                                                                                                                                                                                                                // Luminous waterline crest
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                    const rel = (x - cx) / R;
                                                                                                                                                                                                                                                    const y = surfaceY + Math.sin(rel * 4.4 + state.waterPhase * 1.5) * waveAmp;
                                                                                                                                                                                                                                                    if (x === cx - R) ctx.moveTo(x, y);
                                                                                                                                                                                                                                                    else ctx.lineTo(x, y);
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                ctx.strokeStyle = state.calmTimer > 0 ? "rgba(94, 234, 212, 0.35)" : "rgba(94, 234, 212, 0.65)";
                                                                                                                                                                                                                                                ctx.lineWidth = 1.8;
                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                ctx.moveTo(cx - R, cy + R);
                                                                                                                                                                                                                                                for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                    const rel = (x - cx) / R;
                                                                                                                                                                                                                                                    const y =
                                                                                                                                                                                                                                                        surfaceY +
                                                                                                                                                                                                                                                        Math.sin(rel * 3.8 - state.waterPhase * 1.1) * (waveAmp * 0.85) -
                                                                                                                                                                                                                                                        waveAmp * 0.4;
                                                                                                                                                                                                                                                    ctx.lineTo(x, y);
                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                ctx.lineTo(cx + R, cy + R);
                                                                                                                                                                                                                                                ctx.closePath();
                                                                                                                                                                                                                                                ctx.fillStyle = "rgba(15, 118, 110, 0.28)";
                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                function drawSpringCoilBracket(radius, targetAngle, springOffset, locked) {
                                                                                                                                                                                                                                                    const coils = 5;
                                                                                                                                                                                                                                                    const spanAngle = 0.21;
                                                                                                                                                                                                                                                    const stretch = springOffset * (layout.dialRadius * 0.05);
                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                    ctx.moveTo(cx - R, cy + R);
                                                                                                                                                                                                                                                    for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                        const rel = (x - cx) / R;
                                                                                                                                                                                                                                                        const y = surfaceY + Math.sin(rel * 4.4 + state.waterPhase * 1.5) * waveAmp;
                                                                                                                                                                                                                                                        ctx.lineTo(x, y);
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                    ctx.lineTo(cx + R, cy + R);
                                                                                                                                                                                                                                                    ctx.closePath();

                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                    for (let s = 0; s <= coils * 4; s += 1) {
                                                                                                                                                                                                                                                        const t = s / (coils * 4);
                                                                                                                                                                                                                                                        const a = targetAngle - spanAngle * 0.5 + t * spanAngle;
                                                                                                                                                                                                                                                        const amp = layout.dialRadius * 0.017 * (1 + Math.abs(springOffset) * 0.65);
                                                                                                                                                                                                                                                        const wave = Math.sin(t * coils * TAU) * amp;
                                                                                                                                                                                                                                                        const rr = radius + stretch + wave;
                                                                                                                                                                                                                                                        const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                        const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                        if (s === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                        else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                    ctx.strokeStyle = locked ? PALETTE.tealBright : PALETTE.brassBright;
                                                                                                                                                                                                                                                    ctx.lineWidth = 1.7;
                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                                    const waterGrad = ctx.createLinearGradient(0, surfaceY - waveAmp, 0, cy + R);
                                                                                                                                                                                                                                                    waterGrad.addColorStop(0, "rgba(45, 212, 191, 0.26)");
                                                                                                                                                                                                                                                    waterGrad.addColorStop(1, "rgba(15, 118, 110, 0.14)");
                                                                                                                                                                                                                                                    ctx.fillStyle = waterGrad;
                                                                                                                                                                                                                                                    ctx.fill();

                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                    for (let x = cx - R; x <= cx + R; x += 8) {
                                                                                                                                                                                                                                                        const rel = (x - cx) / R;
                                                                                                                                                                                                                                                        const y = surfaceY + Math.sin(rel * 4.4 + state.waterPhase * 1.5) * waveAmp;
                                                                                                                                                                                                                                                        if (x === cx - R) ctx.moveTo(x, y);
                                                                                                                                                                                                                                                        else ctx.lineTo(x, y);
                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                    ctx.strokeStyle = state.calmTimer > 0 ? "rgba(94, 234, 212, 0.35)" : "rgba(94, 234, 212, 0.65)";
                                                                                                                                                                                                                                                    ctx.lineWidth = 1.8;
                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                function drawTriangulationIndicator() {
                                                                                                                                                                                                                                                    const cx = layout.centerX;
                                                                                                                                                                                                                                                    const cy = layout.centerY;
                                                                                                                                                                                                                                                    const alignedPts = [];
                                                                                                                                                                                                                                                    function drawSpringCoilBracket(radius, targetAngle, springOffset, locked) {
                                                                                                                                                                                                                                                        const coils = 5;
                                                                                                                                                                                                                                                        const spanAngle = 0.21;
                                                                                                                                                                                                                                                        const stretch = springOffset * (layout.dialRadius * 0.05);

                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                        ctx.translate(cx, cy);
                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                        for (let s = 0; s <= coils * 4; s += 1) {
                                                                                                                                                                                                                                                            const t = s / (coils * 4);
                                                                                                                                                                                                                                                            const a = targetAngle - spanAngle * 0.5 + t * spanAngle;
                                                                                                                                                                                                                                                            const amp = layout.dialRadius * 0.017 * (1 + Math.abs(springOffset) * 0.65);
                                                                                                                                                                                                                                                            const wave = Math.sin(t * coils * TAU) * amp;
                                                                                                                                                                                                                                                            const rr = radius + stretch + wave;
                                                                                                                                                                                                                                                            const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                            const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                            if (s === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                            else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                        ctx.strokeStyle = locked ? PALETTE.tealBright : PALETTE.brassBright;
                                                                                                                                                                                                                                                        ctx.lineWidth = 1.7;
                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                    for (let i = 0; i < layout.ringRadii.length; i += 1) {
                                                                                                                                                                                                                                                        const r = layout.ringRadii[i];
                                                                                                                                                                                                                                                        const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                                                                                        const target = state.targetBearings[i] || 0;
                                                                                                                                                                                                                                                        const inTol = ringState && (ringState.inZone || ringState.locked);
                                                                                                                                                                                                                                                        function drawTriangulationIndicator() {
                                                                                                                                                                                                                                                            const cx = layout.centerX;
                                                                                                                                                                                                                                                            const cy = layout.centerY;
                                                                                                                                                                                                                                                            const alignedPts = [];

                                                                                                                                                                                                                                                            const tx = Math.cos(target) * r;
                                                                                                                                                                                                                                                            const ty = Math.sin(target) * r;
                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                            ctx.translate(cx, cy);

                                                                                                                                                                                                                                                            // Sighting line from hub to target bearing
                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                            ctx.moveTo(0, 0);
                                                                                                                                                                                                                                                            ctx.lineTo(tx, ty);
                                                                                                                                                                                                                                                            ctx.strokeStyle =
                                                                                                                                                                                                                                                                state.triangulationState.rejectedTimer > 0 && i === state.activeRingIndex
                                                                                                                                                                                                                                                                    ? "rgba(217, 83, 79, 0.55)"
                                                                                                                                                                                                                                                                    : inTol
                                                                                                                                                                                                                                                                        ? "rgba(94, 234, 212, 0.42)"
                                                                                                                                                                                                                                                                        : "rgba(100, 116, 139, 0.16)";
                                                                                                                                                                                                                                                            ctx.lineWidth = inTol ? 1.6 : 1;
                                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                                            for (let i = 0; i < layout.ringRadii.length; i += 1) {
                                                                                                                                                                                                                                                                const r = layout.ringRadii[i];
                                                                                                                                                                                                                                                                const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                                                                                                const target = state.targetBearings[i] || 0;
                                                                                                                                                                                                                                                                const inTol = ringState && (ringState.inZone || ringState.locked);

                                                                                                                                                                                                                                                                if (inTol) {
                                                                                                                                                                                                                                                                    alignedPts.push({ x: tx, y: ty });
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                            const tx = Math.cos(target) * r;
                                                                                                                                                                                                                                                            const ty = Math.sin(target) * r;

                                                                                                                                                                                                                                                            // Connect aligned target bearings to visualize live triangulation lock
                                                                                                                                                                                                                                                            if (alignedPts.length >= 2) {
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.moveTo(alignedPts[0].x, alignedPts[0].y);
                                                                                                                                                                                                                                                                for (let i = 1; i < alignedPts.length; i += 1) {
                                                                                                                                                                                                                                                                    ctx.lineTo(alignedPts[i].x, alignedPts[i].y);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                if (alignedPts.length >= 3) {
                                                                                                                                                                                                                                                                    ctx.closePath();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.strokeStyle =
                                                                                                                                                                                                                                                                    state.triangulationState.allReady || state.triangulationState.successTimer > 0
                                                                                                                                                                                                                                                                        ? "rgba(94, 234, 212, 0.72)"
                                                                                                                                                                                                                                                                        : "rgba(229, 197, 121, 0.45)";
                                                                                                                                                                                                                                                                ctx.lineWidth = 1.6;
                                                                                                                                                                                                                                                                ctx.setLineDash([5, 4]);
                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                ctx.setLineDash([]);
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                            ctx.moveTo(0, 0);
                                                                                                                                                                                                                                                            ctx.lineTo(tx, ty);
                                                                                                                                                                                                                                                            ctx.strokeStyle =
                                                                                                                                                                                                                                                                state.triangulationState.rejectedTimer > 0 && i === state.activeRingIndex
                                                                                                                                                                                                                                                                    ? "rgba(217, 83, 79, 0.55)"
                                                                                                                                                                                                                                                                    : inTol
                                                                                                                                                                                                                                                                        ? "rgba(94, 234, 212, 0.42)"
                                                                                                                                                                                                                                                                        : "rgba(100, 116, 139, 0.16)";
                                                                                                                                                                                                                                                            ctx.lineWidth = inTol ? 1.6 : 1;
                                                                                                                                                                                                                                                            ctx.stroke();

                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                            if (inTol) {
                                                                                                                                                                                                                                                                alignedPts.push({ x: tx, y: ty });
                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        function drawAstrolabeRings() {
                                                                                                                                                                                                                                                            const cx = layout.centerX;
                                                                                                                                                                                                                                                            const cy = layout.centerY;
                                                                                                                                                                                                                                                            if (alignedPts.length >= 2) {
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.moveTo(alignedPts[0].x, alignedPts[0].y);
                                                                                                                                                                                                                                                                for (let i = 1; i < alignedPts.length; i += 1) {
                                                                                                                                                                                                                                                                    ctx.lineTo(alignedPts[i].x, alignedPts[i].y);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                if (alignedPts.length >= 3) {
                                                                                                                                                                                                                                                                    ctx.closePath();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.strokeStyle =
                                                                                                                                                                                                                                                                    state.triangulationState.allReady || state.triangulationState.successTimer > 0
                                                                                                                                                                                                                                                                        ? "rgba(94, 234, 212, 0.72)"
                                                                                                                                                                                                                                                                        : "rgba(229, 197, 121, 0.45)";
                                                                                                                                                                                                                                                                ctx.lineWidth = 1.6;
                                                                                                                                                                                                                                                                ctx.setLineDash([5, 4]);
                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                ctx.setLineDash([]);
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                            ctx.translate(cx, cy);
                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        for (let i = 0; i < layout.ringRadii.length; i += 1) {
                                                                                                                                                                                                                                                            const r = layout.ringRadii[i];
                                                                                                                                                                                                                                                            const angle = state.ringAngles[i] || 0;
                                                                                                                                                                                                                                                            const target = state.targetBearings[i] || 0;
                                                                                                                                                                                                                                                            const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                                                                                            const spring = state.springPositions[i] || { displacement: 0 };
                                                                                                                                                                                                                                                            const isSelected = i === state.activeRingIndex && state.mode === GAME_STATE.ACTIVE_LEVEL;
                                                                                                                                                                                                                                                            const locked = ringState ? ringState.locked : false;
                                                                                                                                                                                                                                                            const inZone = ringState ? ringState.inZone : false;
                                                                                                                                                                                                                                                            function drawAstrolabeRings() {
                                                                                                                                                                                                                                                                const cx = layout.centerX;
                                                                                                                                                                                                                                                                const cy = layout.centerY;

                                                                                                                                                                                                                                                                // Alignment tolerance arc centered on target bearing
                                                                                                                                                                                                                                                                if (!locked) {
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, r, target - state.alignmentState.tolerance, target + state.alignmentState.tolerance);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = inZone ? "rgba(94, 234, 212, 0.7)" : "rgba(45, 212, 191, 0.28)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = isSelected ? 7.5 : 5.5;
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                                                ctx.translate(cx, cy);

                                                                                                                                                                                                                                                                // Target bearing socket & animated spring coil
                                                                                                                                                                                                                                                                const tx = Math.cos(target) * r;
                                                                                                                                                                                                                                                                const ty = Math.sin(target) * r;
                                                                                                                                                                                                                                                                drawSpringCoilBracket(r, target, spring.displacement, locked);
                                                                                                                                                                                                                                                                for (let i = 0; i < layout.ringRadii.length; i += 1) {
                                                                                                                                                                                                                                                                    const r = layout.ringRadii[i];
                                                                                                                                                                                                                                                                    const angle = state.ringAngles[i] || 0;
                                                                                                                                                                                                                                                                    const target = state.targetBearings[i] || 0;
                                                                                                                                                                                                                                                                    const ringState = state.alignmentState.rings[i];
                                                                                                                                                                                                                                                                    const spring = state.springPositions[i] || { displacement: 0 };
                                                                                                                                                                                                                                                                    const isSelected = i === state.activeRingIndex && state.mode === GAME_STATE.ACTIVE_LEVEL;
                                                                                                                                                                                                                                                                    const locked = ringState ? ringState.locked : false;
                                                                                                                                                                                                                                                                    const inZone = ringState ? ringState.inZone : false;

                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(tx, ty, Math.max(8, layout.dialRadius * 0.046), 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = locked
                                                                                                                                                                                                                                                                        ? PALETTE.tealBright
                                                                                                                                                                                                                                                                        : inZone
                                                                                                                                                                                                                                                                            ? PALETTE.brassBright
                                                                                                                                                                                                                                                                            : "rgba(45, 212, 191, 0.72)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = locked || inZone ? 2.6 : 1.8;
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                    if (!locked) {
                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                        ctx.arc(0, 0, r, target - state.alignmentState.tolerance, target + state.alignmentState.tolerance);
                                                                                                                                                                                                                                                                        ctx.strokeStyle = inZone ? "rgba(94, 234, 212, 0.7)" : "rgba(45, 212, 191, 0.28)";
                                                                                                                                                                                                                                                                        ctx.lineWidth = isSelected ? 7.5 : 5.5;
                                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    // Dark-steel under-track + aged-brass ring body
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, r, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = "rgba(15, 21, 32, 0.75)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = isSelected ? 9 : 6.5;
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                    const tx = Math.cos(target) * r;
                                                                                                                                                                                                                                                                    const ty = Math.sin(target) * r;
                                                                                                                                                                                                                                                                    drawSpringCoilBracket(r, target, spring.displacement, locked);

                                                                                                                                                                                                                                                                    const rejectedHighlight = isSelected && state.triangulationState.rejectedTimer > 0;
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, r, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = rejectedHighlight
                                                                                                                                                                                                                                                                        ? PALETTE.cinderGlow
                                                                                                                                                                                                                                                                        : locked
                                                                                                                                                                                                                                                                            ? PALETTE.teal
                                                                                                                                                                                                                                                                            : isSelected
                                                                                                                                                                                                                                                                                ? PALETTE.brassBright
                                                                                                                                                                                                                                                                                : "rgba(194, 152, 72, 0.55)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = isSelected ? 4.8 : 3.2;
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(tx, ty, Math.max(8, layout.dialRadius * 0.046), 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = locked
                                                                                                                                                                                                                                                                        ? PALETTE.tealBright
                                                                                                                                                                                                                                                                        : inZone
                                                                                                                                                                                                                                                                            ? PALETTE.brassBright
                                                                                                                                                                                                                                                                            : "rgba(45, 212, 191, 0.72)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = locked || inZone ? 2.6 : 1.8;
                                                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                                                    // Dwell progress arc at target socket
                                                                                                                                                                                                                                                                    if (ringState && ringState.dwell > 0 && !locked) {
                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                        ctx.arc(
                                                                                                                                                                                                                                                                            tx,
                                                                                                                                                                                                                                                                            ty,
                                                                                                                                                                                                                                                                            Math.max(11, layout.dialRadius * 0.058),
                                                                                                                                                                                                                                                                            -Math.PI / 2,
                                                                                                                                                                                                                                                                            -Math.PI / 2 + ringState.dwell * TAU
                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.tealBright;
                                                                                                                                                                                                                                                                        ctx.lineWidth = 2.6;
                                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, r, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = "rgba(15, 21, 32, 0.75)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = isSelected ? 9 : 6.5;
                                                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                                                    // Movable Jewel Bearing Pointer
                                                                                                                                                                                                                                                                    const jx = Math.cos(angle) * r;
                                                                                                                                                                                                                                                                    const jy = Math.sin(angle) * r;
                                                                                                                                                                                                                                                                    const jewelRadius = Math.max(6, layout.dialRadius * 0.033);
                                                                                                                                                                                                                                                                    const rejectedHighlight = isSelected && state.triangulationState.rejectedTimer > 0;
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, r, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.strokeStyle = rejectedHighlight
                                                                                                                                                                                                                                                                        ? PALETTE.cinderGlow
                                                                                                                                                                                                                                                                        : locked
                                                                                                                                                                                                                                                                            ? PALETTE.teal
                                                                                                                                                                                                                                                                            : isSelected
                                                                                                                                                                                                                                                                                ? PALETTE.brassBright
                                                                                                                                                                                                                                                                                : "rgba(194, 152, 72, 0.55)";
                                                                                                                                                                                                                                                                    ctx.lineWidth = isSelected ? 4.8 : 3.2;
                                                                                                                                                                                                                                                                    ctx.stroke();

                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                    ctx.fillStyle = locked ? PALETTE.tealBright : isSelected ? PALETTE.enamelIvory : PALETTE.brassBright;
                                                                                                                                                                                                                                                                    ctx.shadowColor = locked ? PALETTE.teal : PALETTE.brassBright;
                                                                                                                                                                                                                                                                    ctx.shadowBlur = locked || isSelected ? 14 : 7;
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(jx, jy, jewelRadius, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                                                    if (ringState && ringState.dwell > 0 && !locked) {
                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                        ctx.arc(
                                                                                                                                                                                                                                                                            tx,
                                                                                                                                                                                                                                                                            ty,
                                                                                                                                                                                                                                                                            Math.max(11, layout.dialRadius * 0.058),
                                                                                                                                                                                                                                                                            -Math.PI / 2,
                                                                                                                                                                                                                                                                            -Math.PI / 2 + ringState.dwell * TAU
                                                                                                                                                                                                                                                                        );
                                                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.tealBright;
                                                                                                                                                                                                                                                                        ctx.lineWidth = 2.6;
                                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(jx, jy, jewelRadius * 0.52, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.fillStyle = locked ? PALETTE.tealDark : PALETTE.brassDark;
                                                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                const jx = Math.cos(angle) * r;
                                                                                                                                                                                                                                                                const jy = Math.sin(angle) * r;
                                                                                                                                                                                                                                                                const jewelRadius = Math.max(6, layout.dialRadius * 0.033);

                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                                                ctx.fillStyle = locked ? PALETTE.tealBright : isSelected ? PALETTE.enamelIvory : PALETTE.brassBright;
                                                                                                                                                                                                                                                                ctx.shadowColor = locked ? PALETTE.teal : PALETTE.brassBright;
                                                                                                                                                                                                                                                                ctx.shadowBlur = locked || isSelected ? 14 : 7;
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(jx, jy, jewelRadius, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                                ctx.restore();

                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(jx, jy, jewelRadius * 0.52, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = locked ? PALETTE.tealDark : PALETTE.brassDark;
                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            function drawCentralBearingHub() {
                                                                                                                                                                                                                                                                const cx = layout.centerX;
                                                                                                                                                                                                                                                                const cy = layout.centerY;
                                                                                                                                                                                                                                                                const hr = layout.hubRadius;
                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                            ctx.translate(cx, cy);
                                                                                                                                                                                                                                                            function drawCentralBearingHub() {
                                                                                                                                                                                                                                                                const cx = layout.centerX;
                                                                                                                                                                                                                                                                const cy = layout.centerY;
                                                                                                                                                                                                                                                                const hr = layout.hubRadius;

                                                                                                                                                                                                                                                                const bezelGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.25, hr * 0.15, 0, 0, hr);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(0, PALETTE.brassBright);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(0.55, PALETTE.brass);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(1, PALETTE.brassDark);
                                                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                                                ctx.translate(cx, cy);

                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(0, 0, hr, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = bezelGrad;
                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                                const bezelGrad = ctx.createRadialGradient(-hr * 0.25, -hr * 0.25, hr * 0.15, 0, 0, hr);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(0, PALETTE.brassBright);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(0.55, PALETTE.brass);
                                                                                                                                                                                                                                                                bezelGrad.addColorStop(1, PALETTE.brassDark);

                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(0, 0, hr * 0.76, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(0, 0, hr, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = bezelGrad;
                                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                                // Animated spiral balance hairspring coil inside central hub
                                                                                                                                                                                                                                                                const breathe = 1 + Math.sin(state.escapementPhase * Math.PI) * 0.08;
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                const turns = 2.6;
                                                                                                                                                                                                                                                                const steps = 44;
                                                                                                                                                                                                                                                                for (let i = 0; i <= steps; i += 1) {
                                                                                                                                                                                                                                                                    const t = i / steps;
                                                                                                                                                                                                                                                                    const a = t * turns * TAU + state.hubSpinAngle * 0.5;
                                                                                                                                                                                                                                                                    const rr = hr * (0.22 + t * 0.48 * breathe);
                                                                                                                                                                                                                                                                    const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                                    const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                                    if (i === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                    else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.strokeStyle = "rgba(45, 212, 191, 0.55)";
                                                                                                                                                                                                                                                                ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(0, 0, hr * 0.76, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.steelDeep;
                                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                                // Rotating balance wheel spokes
                                                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                                                ctx.rotate(state.hubSpinAngle);
                                                                                                                                                                                                                                                                ctx.strokeStyle = "rgba(229, 197, 121, 0.78)";
                                                                                                                                                                                                                                                                ctx.lineWidth = Math.max(1.6, hr * 0.065);
                                                                                                                                                                                                                                                                for (let i = 0; i < 4; i += 1) {
                                                                                                                                                                                                                                                                    const a = (i / 4) * TAU;
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.moveTo(0, 0);
                                                                                                                                                                                                                                                                    ctx.lineTo(Math.cos(a) * hr * 0.72, Math.sin(a) * hr * 0.72);
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                                const breathe = 1 + Math.sin(state.escapementPhase * Math.PI) * 0.08;
                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                const turns = 2.6;
                                                                                                                                                                                                                                                                const steps = 44;
                                                                                                                                                                                                                                                                for (let i = 0; i <= steps; i += 1) {
                                                                                                                                                                                                                                                                    const t = i / steps;
                                                                                                                                                                                                                                                                    const a = t * turns * TAU + state.hubSpinAngle * 0.5;
                                                                                                                                                                                                                                                                    const rr = hr * (0.22 + t * 0.48 * breathe);
                                                                                                                                                                                                                                                                    const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                                    const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                                    if (i === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                    else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.strokeStyle = "rgba(45, 212, 191, 0.55)";
                                                                                                                                                                                                                                                                ctx.lineWidth = 1.2;
                                                                                                                                                                                                                                                                ctx.stroke();

                                                                                                                                                                                                                                                                // Central Last Bearing Jewel
                                                                                                                                                                                                                                                                const pulseReady = state.pulseCharge >= 100 && state.collisionCooldowns.pulse <= 0;
                                                                                                                                                                                                                                                                const coreGrad = ctx.createRadialGradient(-hr * 0.12, -hr * 0.12, 1, 0, 0, hr * 0.4);
                                                                                                                                                                                                                                                                if (pulseReady) {
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0, PALETTE.enamelIvory);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0.45, PALETTE.tealBright);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(1, PALETTE.tealDark);
                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0, "#ffe4b5");
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0.5, PALETTE.brass);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(1, PALETTE.brassPatina);
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.save();
                                                                                                                                                                                                                                                                ctx.rotate(state.hubSpinAngle);
                                                                                                                                                                                                                                                                ctx.strokeStyle = "rgba(229, 197, 121, 0.78)";
                                                                                                                                                                                                                                                                ctx.lineWidth = Math.max(1.6, hr * 0.065);
                                                                                                                                                                                                                                                                for (let i = 0; i < 4; i += 1) {
                                                                                                                                                                                                                                                                    const a = (i / 4) * TAU;
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.moveTo(0, 0);
                                                                                                                                                                                                                                                                    ctx.lineTo(Math.cos(a) * hr * 0.72, Math.sin(a) * hr * 0.72);
                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.restore();

                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                ctx.arc(0, 0, hr * 0.36, 0, TAU);
                                                                                                                                                                                                                                                                ctx.fillStyle = coreGrad;
                                                                                                                                                                                                                                                                ctx.shadowColor = pulseReady ? PALETTE.teal : PALETTE.brassBright;
                                                                                                                                                                                                                                                                ctx.shadowBlur = pulseReady ? 16 : 9;
                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                                ctx.shadowBlur = 0;

                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                                const pulseReady = state.pulseCharge >= 100 && state.collisionCooldowns.pulse <= 0;
                                                                                                                                                                                                                                                                const coreGrad = ctx.createRadialGradient(-hr * 0.12, -hr * 0.12, 1, 0, 0, hr * 0.4);
                                                                                                                                                                                                                                                                if (pulseReady) {
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0, PALETTE.enamelIvory);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0.45, PALETTE.tealBright);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(1, PALETTE.tealDark);
                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0, "#ffe4b5");
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(0.5, PALETTE.brass);
                                                                                                                                                                                                                                                                    coreGrad.addColorStop(1, PALETTE.brassPatina);
                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                function drawCoilTelegraph(entity) {
                                                                                                                                                                                                                                                                    const isTelegraphing = entity.telegraphTimer > 0;
                                                                                                                                                                                                                                                                    const previewSpan = isTelegraphing ? 1.8 : 0.95;
                                                                                                                                                                                                                                                                    const step = 0.14;
                                                                                                                                                                                                                                                                    const previewSpan = isTelegraphing ? 2.1 : 1.05;
                                                                                                                                                                                                                                                                    const step = 0.12;
                                                                                                                                                                                                                                                                    const baseAge = entity.age;
                                                                                                                                                                                                                                                                    const crossings = [];
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    ctx.arc(0, 0, hr * 0.36, 0, TAU);
                                                                                                                                                                                                                                                                    ctx.fillStyle = coreGrad;
                                                                                                                                                                                                                                                                    ctx.shadowColor = pulseReady ? PALETTE.teal : PALETTE.brassBright;
                                                                                                                                                                                                                                                                    ctx.shadowBlur = pulseReady ? 16 : 9;
                                                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                                                    ctx.shadowBlur = 0;

                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    let started = false;
                                                                                                                                                                                                                                                                    let prevRadiusNorm = entity.radiusNorm;
                                                                                                                                                                                                                                                                    for (let t = 0; t <= previewSpan; t += step) {
                                                                                                                                                                                                                                                                        const sample = computeCoilCoordsAtAge(entity, baseAge + t);
                                                                                                                                                                                                                                                                        if (sample.radiusNorm <= 0.14) break;
                                                                                                                                                                                                                                                                        const r = sample.radiusNorm * layout.dialRadius;
                                                                                                                                                                                                                                                                        const px = layout.centerX + Math.cos(sample.angle) * r;
                                                                                                                                                                                                                                                                        const py = layout.centerY + Math.sin(sample.angle) * r;
                                                                                                                                                                                                                                                                        if (!started) {
                                                                                                                                                                                                                                                                            ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                            started = true;
                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                            ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    for (let ri = 0; ri < layout.ringRadii.length; ri += 1) {
                                                                                                                                                                                                                                                                        const ringNorm = layout.ringRadii[ri] / layout.dialRadius;
                                                                                                                                                                                                                                                                        const crossed =
                                                                                                                                                                                                                                                                            (prevRadiusNorm >= ringNorm && sample.radiusNorm <= ringNorm) ||
                                                                                                                                                                                                                                                                            (prevRadiusNorm <= ringNorm && sample.radiusNorm >= ringNorm) ||
                                                                                                                                                                                                                                                                            Math.abs(sample.radiusNorm - ringNorm) <= 0.012;
                                                                                                                                                                                                                                                                        if (crossed) {
                                                                                                                                                                                                                                                                            crossings.push({ x: px, y: py });
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                    prevRadiusNorm = sample.radiusNorm;
                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                ctx.strokeStyle = isTelegraphing
                                                                                                                                                                                                                                                                    ? "rgba(242, 139, 115, 0.58)"
                                                                                                                                                                                                                                                                    : "rgba(217, 83, 79, 0.24)";
                                                                                                                                                                                                                                                                ctx.lineWidth = isTelegraphing ? 2 : 1.4;
      ?"rgba(242, 139, 115, 0.65)"
      : "rgba(217, 83, 79, 0.28)";
                                                                                                                                                                                                                                                                ctx.lineWidth = isTelegraphing ? 2.2 : 1.4;
                                                                                                                                                                                                                                                                ctx.setLineDash([4, 5]);
                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                ctx.setLineDash([]);
                                                                                                                                                                                                                                                                function drawCoilTelegraph(entity) {
                                                                                                                                                                                                                                                                    const isTelegraphing = entity.telegraphTimer > 0;
                                                                                                                                                                                                                                                                    const previewSpan = isTelegraphing ? 2.1 : 1.05;
                                                                                                                                                                                                                                                                    const step = 0.12;
                                                                                                                                                                                                                                                                    const baseAge = entity.age;
                                                                                                                                                                                                                                                                    const crossings = [];

                                                                                                                                                                                                                                                                    // Clearly telegraph ring-crossing intersections
                                                                                                                                                                                                                                                                    for (let c = 0; c < crossings.length; c += 1) {
                                                                                                                                                                                                                                                                        const pt = crossings[c];
                                                                                                                                                                                                                                                                        const cr = Math.max(4, layout.dialRadius * 0.018);
                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                        ctx.moveTo(pt.x, pt.y - cr);
                                                                                                                                                                                                                                                                        ctx.lineTo(pt.x + cr, pt.y);
                                                                                                                                                                                                                                                                        ctx.lineTo(pt.x, pt.y + cr);
                                                                                                                                                                                                                                                                        ctx.lineTo(pt.x - cr, pt.y);
                                                                                                                                                                                                                                                                        ctx.closePath();
                                                                                                                                                                                                                                                                        ctx.strokeStyle = isTelegraphing ? PALETTE.brassBright : "rgba(242, 139, 115, 0.5)";
                                                                                                                                                                                                                                                                        ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                    let started = false;
                                                                                                                                                                                                                                                                    let prevRadiusNorm = entity.radiusNorm;
                                                                                                                                                                                                                                                                    for (let t = 0; t <= previewSpan; t += step) {
                                                                                                                                                                                                                                                                        const sample = computeCoilCoordsAtAge(entity, baseAge + t);
                                                                                                                                                                                                                                                                        if (sample.radiusNorm <= 0.14) break;
                                                                                                                                                                                                                                                                        const r = sample.radiusNorm * layout.dialRadius;
                                                                                                                                                                                                                                                                        const px = layout.centerX + Math.cos(sample.angle) * r;
                                                                                                                                                                                                                                                                        const py = layout.centerY + Math.sin(sample.angle) * r;
                                                                                                                                                                                                                                                                        if (!started) {
                                                                                                                                                                                                                                                                            ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                            started = true;
                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                            ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        if (isTelegraphing) {
                                                                                                                                                                                                                                                                            const pos = getEntityScreenPos(entity);
                                                                                                                                                                                                                                                                            const progress = 1 - entity.telegraphTimer / Math.max(0.01, entity.telegraphDuration);
                                                                                                                                                                                                                                                                            const ringR = Math.max(10, layout.dialRadius * (0.09 - progress * 0.05));
                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                            ctx.arc(pos.x, pos.y, ringR, 0, TAU);
                                                                                                                                                                                                                                                                            ctx.strokeStyle = `rgba(242, 139, 115, ${(0.35 + progress * 0.6).toFixed(3)})`;
                                                                                                                                                                                                                                                                            ctx.lineWidth = 2;
                                                                                                                                                                                                                                                                            ctx.stroke();

                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                            ctx.arc(pos.x, pos.y, Math.max(4, layout.dialRadius * 0.018), 0, TAU);
                                                                                                                                                                                                                                                                            ctx.fillStyle = PALETTE.cinderGlow;
                                                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                                                            for (let ri = 0; ri < layout.ringRadii.length; ri += 1) {
                                                                                                                                                                                                                                                                                const ringNorm = layout.ringRadii[ri] / layout.dialRadius;
                                                                                                                                                                                                                                                                                const crossed =
                                                                                                                                                                                                                                                                                    (prevRadiusNorm >= ringNorm && sample.radiusNorm <= ringNorm) ||
                                                                                                                                                                                                                                                                                    (prevRadiusNorm <= ringNorm && sample.radiusNorm >= ringNorm) ||
                                                                                                                                                                                                                                                                                    Math.abs(sample.radiusNorm - ringNorm) <= 0.012;
                                                                                                                                                                                                                                                                                if (crossed) {
                                                                                                                                                                                                                                                                                    crossings.push({ x: px, y: py });
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            prevRadiusNorm = sample.radiusNorm;
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        function drawMainspringCoilSprite(entity, pos, radius) {
                                                                                                                                                                                                                                                                            const pulse = 1 + 0.14 * Math.sin(entity.age * 9 + entity.spin);
                                                                                                                                                                                                                                                                            ctx.strokeStyle = isTelegraphing
                                                                                                                                                                                                                                                                                ? "rgba(242, 139, 115, 0.65)"
                                                                                                                                                                                                                                                                                : "rgba(217, 83, 79, 0.28)";
                                                                                                                                                                                                                                                                            ctx.lineWidth = isTelegraphing ? 2.2 : 1.4;
                                                                                                                                                                                                                                                                            ctx.setLineDash([4, 5]);
                                                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                                                            ctx.setLineDash([]);

                                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                                            ctx.translate(pos.x, pos.y);
                                                                                                                                                                                                                                                                            ctx.rotate(entity.spin);
                                                                                                                                                                                                                                                                            for (let c = 0; c < crossings.length; c += 1) {
                                                                                                                                                                                                                                                                                const pt = crossings[c];
                                                                                                                                                                                                                                                                                const cr = Math.max(4, layout.dialRadius * 0.018);
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                ctx.moveTo(pt.x, pt.y - cr);
                                                                                                                                                                                                                                                                                ctx.lineTo(pt.x + cr, pt.y);
                                                                                                                                                                                                                                                                                ctx.lineTo(pt.x, pt.y + cr);
                                                                                                                                                                                                                                                                                ctx.lineTo(pt.x - cr, pt.y);
                                                                                                                                                                                                                                                                                ctx.closePath();
                                                                                                                                                                                                                                                                                ctx.strokeStyle = isTelegraphing ? PALETTE.brassBright : "rgba(242, 139, 115, 0.5)";
                                                                                                                                                                                                                                                                                ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            // Outer tension halo
                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                            ctx.arc(0, 0, radius * 1.15, 0, TAU);
                                                                                                                                                                                                                                                                            ctx.fillStyle = "rgba(217, 83, 79, 0.16)";
                                                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                                                            if (isTelegraphing) {
                                                                                                                                                                                                                                                                                const pos = getEntityScreenPos(entity);
                                                                                                                                                                                                                                                                                const progress = 1 - entity.telegraphTimer / Math.max(0.01, entity.telegraphDuration);
                                                                                                                                                                                                                                                                                const ringR = Math.max(10, layout.dialRadius * (0.09 - progress * 0.05));
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                ctx.arc(pos.x, pos.y, ringR, 0, TAU);
                                                                                                                                                                                                                                                                                ctx.strokeStyle = `rgba(242, 139, 115, ${(0.35 + progress * 0.6).toFixed(3)})`;
                                                                                                                                                                                                                                                                                ctx.lineWidth = 2;
                                                                                                                                                                                                                                                                                ctx.stroke();

                                                                                                                                                                                                                                                                                // Multi-turn animated coiled spring spiral
                                                                                                                                                                                                                                                                                const turns = 2.6;
                                                                                                                                                                                                                                                                                const steps = 38;
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                for (let s = 0; s <= steps; s += 1) {
                                                                                                                                                                                                                                                                                    const t = s / steps;
                                                                                                                                                                                                                                                                                    const a = t * turns * TAU;
                                                                                                                                                                                                                                                                                    const rr = radius * (0.2 + t * 0.85 * pulse);
                                                                                                                                                                                                                                                                                    const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                                                    const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                                                    if (s === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                                    else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                ctx.strokeStyle = PALETTE.cinderGlow;
                                                                                                                                                                                                                                                                                ctx.lineWidth = Math.max(2, radius * 0.22);
                                                                                                                                                                                                                                                                                ctx.lineCap = "round";
                                                                                                                                                                                                                                                                                ctx.shadowColor = "rgba(217, 83, 79, 0.85)";
                                                                                                                                                                                                                                                                                ctx.shadowBlur = 10;
                                                                                                                                                                                                                                                                                ctx.stroke();
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                ctx.arc(pos.x, pos.y, Math.max(4, layout.dialRadius * 0.018), 0, TAU);
                                                                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.cinderGlow;
                                                                                                                                                                                                                                                                                ctx.fill();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            // Inner steel/brass spring wire highlight
                                                                                                                                                                                                                                                                            ctx.shadowBlur = 0;
                                                                                                                                                                                                                                                                            ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                                                            ctx.lineWidth = Math.max(1, radius * 0.09);
                                                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        // Glowing ember arbor pin in center of coil
                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                        ctx.arc(0, 0, Math.max(2.6, radius * 0.26), 0, TAU);
                                                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.cinder;
                                                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                                                        function drawMainspringCoilSprite(entity, pos, radius) {
                                                                                                                                                                                                                                                                            const pulse = 1 + 0.14 * Math.sin(entity.age * 9 + entity.spin);

                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                                        ctx.translate(pos.x, pos.y);
                                                                                                                                                                                                                                                                        ctx.rotate(entity.spin);

                                                                                                                                                                                                                                                                        function drawEntities() {
                                                                                                                                                                                                                                                                            for (let i = 0; i < state.entities.length; i += 1) {
                                                                                                                                                                                                                                                                                const entity = state.entities[i];
                                                                                                                                                                                                                                                                                const pos = getEntityScreenPos(entity);
                                                                                                                                                                                                                                                                                const radius = Math.max(7, 0.032 * layout.dialRadius);
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                ctx.arc(0, 0, radius * 1.15, 0, TAU);
                                                                                                                                                                                                                                                                                ctx.fillStyle = "rgba(217, 83, 79, 0.16)";
                                                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                                                if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                                                                                                                                                    drawCoilTelegraph(entity);
                                                                                                                                                                                                                                                                                    if (entity.telegraphTimer > 0) {
                                                                                                                                                                                                                                                                                        continue;
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    drawMainspringCoilSprite(entity, pos, radius);
                                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                                    ctx.translate(pos.x, pos.y);
                                                                                                                                                                                                                                                                                    const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 1, 0, 0, radius);
                                                                                                                                                                                                                                                                                    grad.addColorStop(0, PALETTE.enamelIvory);
                                                                                                                                                                                                                                                                                    grad.addColorStop(0.45, PALETTE.tealBright);
                                                                                                                                                                                                                                                                                    grad.addColorStop(1, PALETTE.tealDark);
                                                                                                                                                                                                                                                                                    ctx.shadowColor = "rgba(45, 212, 191, 0.85)";
                                                                                                                                                                                                                                                                                    ctx.shadowBlur = 12;
                                                                                                                                                                                                                                                                                    ctx.fillStyle = grad;
                                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                                    ctx.arc(0, 0, radius * 0.9, 0, TAU);
                                                                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            const turns = 2.6;
                                                                                                                                                                                                                                                                            const steps = 38;
                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                            for (let s = 0; s <= steps; s += 1) {
                                                                                                                                                                                                                                                                                const t = s / steps;
                                                                                                                                                                                                                                                                                const a = t * turns * TAU;
                                                                                                                                                                                                                                                                                const rr = radius * (0.2 + t * 0.85 * pulse);
                                                                                                                                                                                                                                                                                const px = Math.cos(a) * rr;
                                                                                                                                                                                                                                                                                const py = Math.sin(a) * rr;
                                                                                                                                                                                                                                                                                if (s === 0) ctx.moveTo(px, py);
                                                                                                                                                                                                                                                                                else ctx.lineTo(px, py);
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            ctx.strokeStyle = PALETTE.cinderGlow;
                                                                                                                                                                                                                                                                            ctx.lineWidth = Math.max(2, radius * 0.22);
                                                                                                                                                                                                                                                                            ctx.lineCap = "round";
                                                                                                                                                                                                                                                                            ctx.shadowColor = "rgba(217, 83, 79, 0.85)";
                                                                                                                                                                                                                                                                            ctx.shadowBlur = 10;
                                                                                                                                                                                                                                                                            ctx.stroke();

                                                                                                                                                                                                                                                                            function drawEffects() {
                                                                                                                                                                                                                                                                                if (state.pulseWave) {
                                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                                    ctx.arc(layout.centerX, layout.centerY, state.pulseWave.radiusNorm * layout.dialRadius, 0, TAU);
                                                                                                                                                                                                                                                                                    ctx.strokeStyle = `rgba(45, 212, 191, ${state.pulseWave.alpha.toFixed(3)})`;
                                                                                                                                                                                                                                                                                    ctx.lineWidth = 4;
                                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                ctx.shadowBlur = 0;
                                                                                                                                                                                                                                                                                ctx.strokeStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                                                                ctx.lineWidth = Math.max(1, radius * 0.09);
                                                                                                                                                                                                                                                                                ctx.stroke();

                                                                                                                                                                                                                                                                                for (let i = 0; i < state.impactEffects.length; i += 1) {
                                                                                                                                                                                                                                                                                    const fx = state.impactEffects[i];
                                                                                                                                                                                                                                                                                    const alpha = Math.max(0, fx.life / fx.maxLife);
                                                                                                                                                                                                                                                                                    ctx.save();
                                                                                                                                                                                                                                                                                    ctx.globalAlpha = alpha;
                                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                                    ctx.arc(fx.x, fx.y, fx.radius, 0, TAU);
                                                                                                                                                                                                                                                                                    ctx.strokeStyle = fx.color;
                                                                                                                                                                                                                                                                                    ctx.lineWidth = 2.5;
                                                                                                                                                                                                                                                                                    ctx.stroke();
                                                                                                                                                                                                                                                                                    ctx.restore();
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                ctx.beginPath();
                                                                                                                                                                                                                                                                                ctx.arc(0, 0, Math.max(2.6, radius * 0.26), 0, TAU);
                                                                                                                                                                                                                                                                                ctx.fillStyle = PALETTE.cinder;
                                                                                                                                                                                                                                                                                ctx.fill();

                                                                                                                                                                                                                                                                                for (let i = 0; i < state.particles.length; i += 1) {
                                                                                                                                                                                                                                                                                    const p = state.particles[i];
                                                                                                                                                                                                                                                                                    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
                                                                                                                                                                                                                                                                                    ctx.fillStyle = p.color;
                                                                                                                                                                                                                                                                                    ctx.beginPath();
                                                                                                                                                                                                                                                                                    ctx.arc(p.x, p.y, p.size, 0, TAU);
                                                                                                                                                                                                                                                                                    ctx.fill();
                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                ctx.globalAlpha = 1;
                                                                                                                                                                                                                                                                                ctx.restore();
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            ctx.font = "700 13px system-ui, -apple-system, sans-serif";
                                                                                                                                                                                                                                                                            ctx.textAlign = "center";
                                                                                                                                                                                                                                                                            for (let i = 0; i < state.floatingTexts.length; i += 1) {
                                                                                                                                                                                                                                                                                const ft = state.floatingTexts[i];
                                                                                                                                                                                                                                                                                ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
                                                                                                                                                                                                                                                                                ctx.fillStyle = ft.color;
                                                                                                                                                                                                                                                                                ctx.fillText(ft.text, ft.x, ft.y);
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            ctx.globalAlpha = 1;
                                                                                                                                                                                                                                                                            function drawEntities() {
                                                                                                                                                                                                                                                                                for (let i = 0; i < state.entities.length; i += 1) {
                                                                                                                                                                                                                                                                                    const entity = state.entities[i];
                                                                                                                                                                                                                                                                                    const pos = getEntityScreenPos(entity);
                                                                                                                                                                                                                                                                                    const radius = Math.max(7, 0.032 * layout.dialRadius);

                                                                                                                                                                                                                                                                                    if (state.flashAlpha > 0) {
                                                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                                                        ctx.globalAlpha = state.flashAlpha;
                                                                                                                                                                                                                                                                                        ctx.fillStyle = state.flashColor;
                                                                                                                                                                                                                                                                                        ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                                                                        if (entity.kind === ENTITY_KIND.MAINSPRING_COIL) {
                                                                                                                                                                                                                                                                                            drawCoilTelegraph(entity);
                                                                                                                                                                                                                                                                                            if (entity.telegraphTimer > 0) {
                                                                                                                                                                                                                                                                                                continue;
                                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                                            drawMainspringCoilSprite(entity, pos, radius);
                                                                                                                                                                                                                                                                                        } else {
                                                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                                                            ctx.translate(pos.x, pos.y);
                                                                                                                                                                                                                                                                                            const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, 1, 0, 0, radius);
                                                                                                                                                                                                                                                                                            grad.addColorStop(0, PALETTE.enamelIvory);
                                                                                                                                                                                                                                                                                            grad.addColorStop(0.45, PALETTE.tealBright);
                                                                                                                                                                                                                                                                                            grad.addColorStop(1, PALETTE.tealDark);
                                                                                                                                                                                                                                                                                            ctx.shadowColor = "rgba(45, 212, 191, 0.85)";
                                                                                                                                                                                                                                                                                            ctx.shadowBlur = 12;
                                                                                                                                                                                                                                                                                            ctx.fillStyle = grad;
                                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                                            ctx.arc(0, 0, radius * 0.9, 0, TAU);
                                                                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                if (state.mode === GAME_STATE.ACTIVE_LEVEL && state.levelIntro.timer > 0) {
                                                                                                                                                                                                                                                                                    const alpha = Math.min(1, state.levelIntro.timer / 0.8);
                                                                                                                                                                                                                                                                                    const minTopY = layout.width <= 700 ? 104 : 70;
                                                                                                                                                                                                                                                                                    const boxW = Math.min(layout.width - 24, 450);
                                                                                                                                                                                                                                                                                    const boxH = 54;
                                                                                                                                                                                                                                                                                    const boxX = layout.centerX - boxW * 0.5;
                                                                                                                                                                                                                                                                                    const boxY = Math.max(minTopY, layout.centerY - layout.dialRadius - 62);
                                                                                                                                                                                                                                                                                    function drawEffects() {
                                                                                                                                                                                                                                                                                        if (state.pulseWave) {
                                                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                                            ctx.arc(layout.centerX, layout.centerY, state.pulseWave.radiusNorm * layout.dialRadius, 0, TAU);
                                                                                                                                                                                                                                                                                            ctx.strokeStyle = `rgba(45, 212, 191, ${state.pulseWave.alpha.toFixed(3)})`;
                                                                                                                                                                                                                                                                                            ctx.lineWidth = 4;
                                                                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                                                        ctx.globalAlpha = alpha;
                                                                                                                                                                                                                                                                                        ctx.beginPath();
                                                                                                                                                                                                                                                                                        ctx.roundRect(boxX, boxY, boxW, boxH, 12);
                                                                                                                                                                                                                                                                                        ctx.fillStyle = "rgba(16, 27, 45, 0.92)";
                                                                                                                                                                                                                                                                                        ctx.fill();
                                                                                                                                                                                                                                                                                        ctx.strokeStyle = PALETTE.brass;
                                                                                                                                                                                                                                                                                        ctx.lineWidth = 1.4;
                                                                                                                                                                                                                                                                                        ctx.stroke();
                                                                                                                                                                                                                                                                                        for (let i = 0; i < state.impactEffects.length; i += 1) {
                                                                                                                                                                                                                                                                                            const fx = state.impactEffects[i];
                                                                                                                                                                                                                                                                                            const alpha = Math.max(0, fx.life / fx.maxLife);
                                                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                                                            ctx.globalAlpha = alpha;
                                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                                            ctx.arc(fx.x, fx.y, fx.radius, 0, TAU);
                                                                                                                                                                                                                                                                                            ctx.strokeStyle = fx.color;
                                                                                                                                                                                                                                                                                            ctx.lineWidth = 2.5;
                                                                                                                                                                                                                                                                                            ctx.stroke();
                                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        ctx.textAlign = "center";
                                                                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.brassBright;
                                                                                                                                                                                                                                                                                        ctx.font = "700 12px system-ui, -apple-system, sans-serif";
                                                                                                                                                                                                                                                                                        ctx.fillText(state.levelIntro.title, layout.centerX, boxY + 21);
                                                                                                                                                                                                                                                                                        for (let i = 0; i < state.particles.length; i += 1) {
                                                                                                                                                                                                                                                                                            const p = state.particles[i];
                                                                                                                                                                                                                                                                                            ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
                                                                                                                                                                                                                                                                                            ctx.fillStyle = p.color;
                                                                                                                                                                                                                                                                                            ctx.beginPath();
                                                                                                                                                                                                                                                                                            ctx.arc(p.x, p.y, p.size, 0, TAU);
                                                                                                                                                                                                                                                                                            ctx.fill();
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                        ctx.globalAlpha = 1;

                                                                                                                                                                                                                                                                                        ctx.fillStyle = PALETTE.enamelIvory;
                                                                                                                                                                                                                                                                                        ctx.font = "500 11px system-ui, -apple-system, sans-serif";
                                                                                                                                                                                                                                                                                        ctx.fillText(state.levelIntro.subtitle, layout.centerX, boxY + 39, boxW - 20);
                                                                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    ctx.font = "700 13px system-ui, -apple-system, sans-serif";
                                                                                                                                                                                                                                                                                    ctx.textAlign = "center";
                                                                                                                                                                                                                                                                                    for (let i = 0; i < state.floatingTexts.length; i += 1) {
                                                                                                                                                                                                                                                                                        const ft = state.floatingTexts[i];
                                                                                                                                                                                                                                                                                        ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
                                                                                                                                                                                                                                                                                        ctx.fillStyle = ft.color;
                                                                                                                                                                                                                                                                                        ctx.fillText(ft.text, ft.x, ft.y);
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    ctx.globalAlpha = 1;

                                                                                                                                                                                                                                                                                    function renderFrame(timestamp) {
                                                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                                                        ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);
                                                                                                                                                                                                                                                                                        if (state.flashAlpha > 0) {
                                                                                                                                                                                                                                                                                            ctx.save();
                                                                                                                                                                                                                                                                                            ctx.globalAlpha = state.flashAlpha;
                                                                                                                                                                                                                                                                                            ctx.fillStyle = state.flashColor;
                                                                                                                                                                                                                                                                                            ctx.fillRect(0, 0, layout.width, layout.height);
                                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    if (state.screenShake > 0.2) {
                                                                                                                                                                                                                                                                                        const sx = (Math.random() - 0.5) * state.screenShake;
                                                                                                                                                                                                                                                                                        const sy = (Math.random() - 0.5) * state.screenShake;
                                                                                                                                                                                                                                                                                        ctx.translate(sx, sy);
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    function renderFrame(timestamp) {
                                                                                                                                                                                                                                                                                        ctx.save();
                                                                                                                                                                                                                                                                                        ctx.setTransform(layout.dpr, 0, 0, layout.dpr, 0, 0);

                                                                                                                                                                                                                                                                                        const timeSec = timestamp * 0.001;
                                                                                                                                                                                                                                                                                        drawBackground(timeSec);
                                                                                                                                                                                                                                                                                        drawPocketwatchCasing(timeSec);
                                                                                                                                                                                                                                                                                        drawTriangulationIndicator();
                                                                                                                                                                                                                                                                                        drawAstrolabeRings();
                                                                                                                                                                                                                                                                                        drawEntities();
                                                                                                                                                                                                                                                                                        drawCentralBearingHub();
                                                                                                                                                                                                                                                                                        drawEffects();

                                                                                                                                                                                                                                                                                        ctx.restore();
                                                                                                                                                                                                                                                                                        if (state.screenShake > 0.2) {
                                                                                                                                                                                                                                                                                            const sx = (Math.random() - 0.5) * state.screenShake;
                                                                                                                                                                                                                                                                                            const sy = (Math.random() - 0.5) * state.screenShake;
                                                                                                                                                                                                                                                                                            ctx.translate(sx, sy);
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        /* -------------------- Main Loop & Event Binding -------------------- */
                                                                                                                                                                                                                                                                                        const timeSec = timestamp * 0.001;
                                                                                                                                                                                                                                                                                        drawBackground(timeSec);
                                                                                                                                                                                                                                                                                        drawPocketwatchCasing(timeSec);
                                                                                                                                                                                                                                                                                        drawTriangulationIndicator();
                                                                                                                                                                                                                                                                                        drawAstrolabeRings();
                                                                                                                                                                                                                                                                                        drawEntities();
                                                                                                                                                                                                                                                                                        drawCentralBearingHub();
                                                                                                                                                                                                                                                                                        drawEffects();

                                                                                                                                                                                                                                                                                        function gameLoop(timestamp) {
                                                                                                                                                                                                                                                                                            if (!lastTimestamp) lastTimestamp = timestamp;
                                                                                                                                                                                                                                                                                            const rawDt = (timestamp - lastTimestamp) / 1000;
                                                                                                                                                                                                                                                                                            lastTimestamp = timestamp;
                                                                                                                                                                                                                                                                                            const dt = Math.min(0.05, Math.max(0, rawDt));
                                                                                                                                                                                                                                                                                            ctx.restore();
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        updateGame(dt);
                                                                                                                                                                                                                                                                                        renderFrame(timestamp);
                                                                                                                                                                                                                                                                                        /* -------------------- Main Loop & Event Binding -------------------- */

                                                                                                                                                                                                                                                                                        window.requestAnimationFrame(gameLoop);
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    function gameLoop(timestamp) {
                                                                                                                                                                                                                                                                                        if (!lastTimestamp) lastTimestamp = timestamp;
                                                                                                                                                                                                                                                                                        const rawDt = (timestamp - lastTimestamp) / 1000;
                                                                                                                                                                                                                                                                                        lastTimestamp = timestamp;
                                                                                                                                                                                                                                                                                        const dt = Math.min(0.05, Math.max(0, rawDt));

                                                                                                                                                                                                                                                                                        function bindEvents() {
                                                                                                                                                                                                                                                                                            window.addEventListener("resize", resizeCanvas);
                                                                                                                                                                                                                                                                                            window.addEventListener("blur", stopLevelInput);
                                                                                                                                                                                                                                                                                            window.addEventListener("keydown", handleKeyDown);
                                                                                                                                                                                                                                                                                            window.addEventListener("keyup", handleKeyUp);
                                                                                                                                                                                                                                                                                            updateGame(dt);
                                                                                                                                                                                                                                                                                            renderFrame(timestamp);

                                                                                                                                                                                                                                                                                            canvas.addEventListener("pointerdown", handlePointerDown);
                                                                                                                                                                                                                                                                                            window.addEventListener("pointermove", handlePointerMove);
                                                                                                                                                                                                                                                                                            window.addEventListener("pointerup", handlePointerUp);
                                                                                                                                                                                                                                                                                            window.addEventListener("pointercancel", handlePointerUp);
                                                                                                                                                                                                                                                                                            window.requestAnimationFrame(gameLoop);
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                        dom.btnStart.addEventListener("click", startGame);
                                                                                                                                                                                                                                                                                        dom.btnResume.addEventListener("click", resumeGame);
                                                                                                                                                                                                                                                                                        dom.btnRestartFromPause.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnNextLevel.addEventListener("click", advanceToNextLevel);
                                                                                                                                                                                                                                                                                        dom.btnRestartFromLevel.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnRestart.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnPlayAgain.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnPause.addEventListener("click", togglePause);
                                                                                                                                                                                                                                                                                        dom.btnMute.addEventListener("click", toggleMute);
                                                                                                                                                                                                                                                                                        dom.btnPrecision.addEventListener("click", togglePrecisionMode);
                                                                                                                                                                                                                                                                                        dom.btnRelease.addEventListener("click", attemptEscapementRelease);
                                                                                                                                                                                                                                                                                        dom.btnPulse.addEventListener("click", triggerChronoPulse);
                                                                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                                                                    function bindEvents() {
                                                                                                                                                                                                                                                                                        window.addEventListener("resize", resizeCanvas);
                                                                                                                                                                                                                                                                                        window.addEventListener("blur", stopLevelInput);
                                                                                                                                                                                                                                                                                        window.addEventListener("keydown", handleKeyDown);
                                                                                                                                                                                                                                                                                        window.addEventListener("keyup", handleKeyUp);

                                                                                                                                                                                                                                                                                        function initGame() {
                                                                                                                                                                                                                                                                                            state.stars = createStarfield(95);
                                                                                                                                                                                                                                                                                            buildSealPips();
                                                                                                                                                                                                                                                                                            setupLevel(1);
                                                                                                                                                                                                                                                                                            resizeCanvas();
                                                                                                                                                                                                                                                                                            bindEvents();
                                                                                                                                                                                                                                                                                            transitionToState(GAME_STATE.TITLE);
                                                                                                                                                                                                                                                                                            window.requestAnimationFrame(gameLoop);
                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                        canvas.addEventListener("pointerdown", handlePointerDown);
                                                                                                                                                                                                                                                                                        window.addEventListener("pointermove", handlePointerMove);
                                                                                                                                                                                                                                                                                        window.addEventListener("pointerup", handlePointerUp);
                                                                                                                                                                                                                                                                                        window.addEventListener("pointercancel", handlePointerUp);

                                                                                                                                                                                                                                                                                        initGame();
                                                                                                                                                                                                                                                                                        dom.btnStart.addEventListener("click", startGame);
                                                                                                                                                                                                                                                                                        dom.btnContinue.addEventListener("click", continueSavedRun);
                                                                                                                                                                                                                                                                                        dom.btnResume.addEventListener("click", resumeGame);
                                                                                                                                                                                                                                                                                        dom.btnRestartFromPause.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnNextLevel.addEventListener("click", advanceToNextLevel);
                                                                                                                                                                                                                                                                                        dom.btnRestartFromLevel.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnRestart.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnPlayAgain.addEventListener("click", restartGame);
                                                                                                                                                                                                                                                                                        dom.btnPause.addEventListener("click", togglePause);
                                                                                                                                                                                                                                                                                        dom.btnMute.addEventListener("click", toggleMute);
                                                                                                                                                                                                                                                                                        dom.btnPrecision.addEventListener("click", togglePrecisionMode);
                                                                                                                                                                                                                                                                                        dom.btnRelease.addEventListener("click", attemptEscapementRelease);
                                                                                                                                                                                                                                                                                        dom.btnPulse.addEventListener("click", triggerChronoPulse);
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    function initGame() {
                                                                                                                                                                                                                                                                                        state.stars = createStarfield(95);
                                                                                                                                                                                                                                                                                        buildSealPips();
                                                                                                                                                                                                                                                                                        setupLevel(1);
                                                                                                                                                                                                                                                                                        resizeCanvas();
                                                                                                                                                                                                                                                                                        bindEvents();
                                                                                                                                                                                                                                                                                        transitionToState(GAME_STATE.TITLE);
                                                                                                                                                                                                                                                                                        window.requestAnimationFrame(gameLoop);
                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                    initGame();
                                                                                                                                                                                                                                                                                }) ();
