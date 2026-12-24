"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Trophy } from "lucide-react";

type Obstacle = {
  x: number;
  width: number;
  height: number;
  type: "building" | "enemy";
  passed: boolean;
};

const GAME_WIDTH = 800;
const GAME_HEIGHT = 300;
const GROUND_Y = 245;

// Player plane geometry (relative to draw origin at x, y)
const PLAYER_X = 85;
const PLAYER_BODY_TOP = 12;
const PLAYER_BODY_BOTTOM = 22;
const PLAYER_WING_TOP = -3;
const PLAYER_WING_BOTTOM = 36;
const PLAYER_WIDTH = 61;

// Enemy plane geometry (drawn flipped, so it extends left from origin)
const ENEMY_WIDTH = 61;

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number | null>(null);
  const gameRef = useRef({
    running: false,
    started: false,
    gameOver: false,
    score: 0,
    highScore: 0,
    speed: 5,
    playerY: 170,
    velocity: 0,
    obstacles: [] as Obstacle[],
    spawnTimer: 0,
    frame: 0,
  });

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);

  const jump = useCallback(() => {
    const game = gameRef.current;

    if (game.gameOver) return;

    if (!game.started) {
      game.started = true;
      game.running = true;
      setStarted(true);
    }

    if (game.playerY >= 168) {
      game.velocity = -10.5;
    }
  }, []);

  const restart = useCallback(() => {
    const game = gameRef.current;

    game.running = true;
    game.started = true;
    game.gameOver = false;
    game.score = 0;
    game.speed = 5;
    game.playerY = 170;
    game.velocity = 0;
    game.obstacles = [];
    game.spawnTimer = 0;
    game.frame = 0;

    setScore(0);
    setGameOver(false);
    setStarted(true);
  }, []);

  useEffect(() => {
    const saved = Number(localStorage.getItem("piyush-exe-flight-highscore") || 0);
    gameRef.current.highScore = saved;
    setHighScore(saved);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();

        if (gameRef.current.gameOver) {
          restart();
        } else {
          jump();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jump, restart]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) return;

    const game = gameRef.current;

    let animationId = 0;
    let lastScoreUpdate = -1;

    function drawPlane(x: number, y: number, enemy = false) {
      const color = enemy ? "#EB1E4E" : "#06EFB1";

      context!.save();
      context!.translate(x, y);

      if (enemy) {
        context!.scale(-1, 1);
      }

      // Fuselage
      context!.fillStyle = color;
      context!.beginPath();
      context!.moveTo(0, 12);
      context!.lineTo(48, 12);
      context!.lineTo(61, 17);
      context!.lineTo(48, 22);
      context!.lineTo(0, 22);
      context!.closePath();
      context!.fill();

      // Main wing (top)
      context!.beginPath();
      context!.moveTo(18, 12);
      context!.lineTo(31, -3);
      context!.lineTo(42, -3);
      context!.lineTo(36, 12);
      context!.closePath();
      context!.fill();

      // Main wing (bottom)
      context!.beginPath();
      context!.moveTo(18, 22);
      context!.lineTo(31, 36);
      context!.lineTo(42, 36);
      context!.lineTo(36, 22);
      context!.closePath();
      context!.fill();

      // Tail
      context!.beginPath();
      context!.moveTo(4, 12);
      context!.lineTo(10, 3);
      context!.lineTo(19, 3);
      context!.lineTo(16, 12);
      context!.closePath();
      context!.fill();

      // Cockpit
      context!.fillStyle = "#26547C";
      context!.fillRect(39, 13, 8, 6);

      // Propeller
      context!.strokeStyle = "#FFB60A";
      context!.lineWidth = 2;
      context!.beginPath();
      context!.moveTo(-2, 7);
      context!.lineTo(-2, 27);
      context!.stroke();

      context!.restore();
    }

    function drawBuilding(obstacle: Obstacle) {
      const x = obstacle.x;
      const y = GROUND_Y - obstacle.height;

      context!.fillStyle = "#26547C";
      context!.fillRect(x, y, obstacle.width, obstacle.height);

      context!.strokeStyle = "#4C7597";
      context!.lineWidth = 2;
      context!.strokeRect(x, y, obstacle.width, obstacle.height);

      // Windows
      context!.fillStyle = "#FFB60A";

      for (let row = 0; row < Math.floor(obstacle.height / 25); row++) {
        for (let col = 0; col < Math.floor(obstacle.width / 17); col++) {
          context!.fillRect(
            x + 7 + col * 17,
            y + 9 + row * 25,
            7,
            10
          );
        }
      }

      // Rooftop
      context!.fillStyle = "#EB1E4E";
      context!.fillRect(x - 3, y - 5, obstacle.width + 6, 5);
    }

    function drawBackground() {
      context!.fillStyle = "#111318";
      context!.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

      // Distant skyline
      context!.fillStyle = "#1B1E26";

      for (let i = 0; i < 9; i++) {
        const x = i * 105 - ((game.frame * 0.35) % 105);
        const height = 35 + (i % 3) * 20;

        context!.fillRect(x, GROUND_Y - height, 55, height);
      }

      // Clouds
      context!.fillStyle = "#343741";

      for (let i = 0; i < 5; i++) {
        const x = (i * 190 - game.frame * 0.7) % 900;
        const cloudX = x < -60 ? x + 900 : x;
        const y = 45 + (i % 3) * 30;

        context!.fillRect(cloudX, y, 35, 2);
        context!.fillRect(cloudX + 10, y - 5, 20, 2);
      }

      // Ground
      context!.strokeStyle = "#06EFB1";
      context!.lineWidth = 2;
      context!.beginPath();
      context!.moveTo(0, GROUND_Y);
      context!.lineTo(GAME_WIDTH, GROUND_Y);
      context!.stroke();

      context!.fillStyle = "#343741";

      for (let i = 0; i < 20; i++) {
        const x = (i * 50 - game.frame * game.speed) % GAME_WIDTH;
        context!.fillRect(x, GROUND_Y + 12, 20, 2);
      }
    }

    function endGame() {
      if (game.gameOver) return; // prevent multiple triggers

      game.running = false;
      game.gameOver = true;

      const newHighScore = Math.max(game.highScore, game.score);

      game.highScore = newHighScore;
      localStorage.setItem(
        "piyush-exe-flight-highscore",
        String(newHighScore)
      );

      setHighScore(newHighScore);
      setGameOver(true);
    }

    function playerHitbox() {
      // Body: x PLAYER_X .. PLAYER_X + PLAYER_WIDTH
      // Wings span more vertically
      return {
        left: PLAYER_X + 4,
        right: PLAYER_X + 46,
        top: game.playerY + PLAYER_WING_TOP,
        bottom: game.playerY + PLAYER_WING_BOTTOM,
      };
    }

    function enemyHitbox(obstacle: Obstacle) {
      // Enemy drawn at (obstacle.x, enemyY) with scale(-1, 1).
      // After flip, local x in [0,61] maps to world [obstacle.x-61, obstacle.x].
      const enemyY = GROUND_Y - obstacle.height - 70;
      return {
        left: obstacle.x - ENEMY_WIDTH,
        right: obstacle.x,
        top: enemyY + PLAYER_WING_TOP,
        bottom: enemyY + PLAYER_WING_BOTTOM,
      };
    }

    function rectsOverlap(
      a: { left: number; right: number; top: number; bottom: number },
      b: { left: number; right: number; top: number; bottom: number }
    ) {
      return (
        a.right > b.left &&
        a.left < b.right &&
        a.bottom > b.top &&
        a.top < b.bottom
      );
    }

    function update() {
      if (!game.running) return;

      game.frame++;
      game.score += 0.12;
      game.speed = Math.min(5 + game.score / 180, 10);

      // Player physics
      game.velocity += 0.42;
      game.playerY += game.velocity;

      if (game.playerY > 170) {
        game.playerY = 170;
        game.velocity = 0;
      }

      // Spawn obstacles
      game.spawnTimer--;

      if (game.spawnTimer <= 0) {
        const isEnemy = Math.random() > 0.58;

        game.obstacles.push({
          x: GAME_WIDTH + 30,
          width: isEnemy ? ENEMY_WIDTH : 35 + Math.random() * 20,
          height: isEnemy ? 30 : 55 + Math.random() * 65,
          type: isEnemy ? "enemy" : "building",
          passed: false,
        });

        game.spawnTimer = 65 + Math.random() * 55;
      }

      // Move obstacles and detect collisions
      const player = playerHitbox();

      game.obstacles.forEach((obstacle) => {
        obstacle.x -= game.speed;

        if (obstacle.type === "building") {
          const obstacleTop = GROUND_Y - obstacle.height;
          const buildingHitbox = {
            left: obstacle.x,
            right: obstacle.x + obstacle.width,
            top: obstacleTop,
            bottom: GROUND_Y,
          };

          if (rectsOverlap(player, buildingHitbox)) {
            endGame();
          }
        } else {
          const enemy = enemyHitbox(obstacle);

          if (rectsOverlap(player, enemy)) {
            endGame();
          }
        }

        // Score for passing obstacles
        if (!obstacle.passed) {
          const obstacleRight =
            obstacle.type === "enemy"
              ? obstacle.x
              : obstacle.x + obstacle.width;

          if (obstacleRight < player.left) {
            obstacle.passed = true;
            game.score += 5;
          }
        }
      });

      game.obstacles = game.obstacles.filter(
        (obstacle) => obstacle.x > -100
      );

      if (Math.floor(game.score) !== lastScoreUpdate) {
        lastScoreUpdate = Math.floor(game.score);
        setScore(lastScoreUpdate);
      }
    }

    function render() {
      drawBackground();

      game.obstacles.forEach((obstacle) => {
        if (obstacle.type === "building") {
          drawBuilding(obstacle);
        } else {
          drawPlane(
            obstacle.x,
            GROUND_Y - obstacle.height - 70,
            true
          );
        }
      });

      drawPlane(PLAYER_X, game.playerY);

      if (!game.started) {
        context!.fillStyle = "#F5F1E9";
        context!.font = "bold 15px monospace";
        context!.textAlign = "center";
        context!.fillText(
          "PRESS SPACE OR TAP TO TAKE OFF",
          GAME_WIDTH / 2,
          110
        );
      }

      if (game.gameOver) {
        context!.fillStyle = "rgba(17, 19, 24, 0.72)";
        context!.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

        context!.fillStyle = "#EB1E4E";
        context!.font = "bold 28px monospace";
        context!.textAlign = "center";
        context!.fillText("FLIGHT TERMINATED", GAME_WIDTH / 2, 125);

        context!.fillStyle = "#F5F1E9";
        context!.font = "13px monospace";
        context!.fillText(
          "Your plane has left the chat.",
          GAME_WIDTH / 2,
          155
        );
      }
    }

    function loop() {
      update();
      render();
      animationId = requestAnimationFrame(loop);
    }

    loop();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#111318] px-5 py-16 text-[#F5F1E9]">
      <div className="w-full max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xs text-[#A6A8B2] transition-colors hover:text-[#06EFB1]"
          >
            <ArrowLeft size={15} />
            BACK TO HOME
          </Link>

          <span className="font-mono text-[10px] tracking-widest text-[#EB1E4E]">
            ERROR_404 // FLIGHT_MODE
          </span>
        </div>

        <div className="mb-8 text-center">
          <p className="font-mono text-xs tracking-[0.3em] text-[#06EFB1]">
            YOU HAVE ENTERED THE WRONG AIRSPACE
          </p>

          <h1 className="mt-4 text-7xl font-black tracking-tighter sm:text-9xl">
            404<span className="text-[#EB1E4E]">.</span>
          </h1>

          <p className="mt-4 text-sm text-[#A6A8B2] sm:text-base">
            This page doesn't exist. Your plane, however, is still operational.
          </p>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#343741] bg-[#1B1E26]">
          <div className="flex items-center justify-between border-b border-[#343741] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#EB1E4E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FFB60A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#06EFB1]" />
              <span className="ml-2 font-mono text-[10px] text-[#A6A8B2]">
                flight_simulator.exe
              </span>
            </div>

            <span className="font-mono text-[9px] text-[#06EFB1]">
              {gameOver ? "CRASHED" : started ? "IN FLIGHT" : "READY"}
            </span>
          </div>

          <div className="p-2 sm:p-4">
            <canvas
              ref={canvasRef}
              width={GAME_WIDTH}
              height={GAME_HEIGHT}
              onPointerDown={() => {
                if (gameOver) {
                  restart();
                } else {
                  jump();
                }
              }}
              aria-label="Plane runner game. Avoid buildings and enemy planes by jumping."
              className="w-full touch-none rounded-lg"
              style={{ imageRendering: "pixelated" }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#343741] px-4 py-4">
            <div className="flex gap-6 font-mono text-xs">
              <div>
                <p className="text-[9px] text-[#686D79]">SCORE</p>
                <p className="mt-1 text-[#06EFB1]">{score}</p>
              </div>

              <div>
                <p className="text-[9px] text-[#686D79]">BEST</p>
                <p className="mt-1 text-[#FFB60A]">{highScore}</p>
              </div>
            </div>

            {gameOver ? (
              <button
                onClick={restart}
                className="flex items-center gap-2 rounded-lg bg-[#EB1E4E] px-4 py-2.5 font-mono text-xs font-bold text-white transition-colors hover:bg-[#c91840]"
              >
                <RotateCcw size={14} />
                PLAY AGAIN
              </button>
            ) : (
              <span className="font-mono text-[10px] text-[#A6A8B2]">
                {started ? "KEEP FLYING. DON'T CRASH." : "READY FOR TAKEOFF?"}
              </span>
            )}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[10px] text-[#686D79]">
          <span>SPACE / ↑ — FLY UP</span>
          <span>CLICK / TAP — FLY UP</span>
          <span>AVOID BUILDINGS + ENEMY PLANES</span>
        </div>

        <p className="mt-8 text-center font-mono text-[10px] text-[#686D79]">
          <Trophy className="mr-1 inline-block text-[#FFB60A]" size={12} />
          HIGH SCORE SAVED LOCALLY
        </p>
      </div>
    </main>
  );
}