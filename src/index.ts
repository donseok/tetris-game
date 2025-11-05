/**
 * Tetris Game - Main Entry Point
 * 게임 초기화 및 메인 루프를 시작하는 진입점
 */

import { Game } from './core/Game';
import { InputEvent } from './models/types';

// Game initialization
console.log('🎮 Tetris Game - Initializing...');

const game = new Game();
const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const nextCanvas = document.getElementById('nextCanvas') as HTMLCanvasElement;
const scoreEl = document.getElementById('score') as HTMLElement;
const levelEl = document.getElementById('level') as HTMLElement;
const linesEl = document.getElementById('lines') as HTMLElement;
const startBtn = document.getElementById('startBtn') as HTMLButtonElement;
const pauseBtn = document.getElementById('pauseBtn') as HTMLButtonElement;
const resetBtn = document.getElementById('resetBtn') as HTMLButtonElement;

if (!canvas || !nextCanvas) {
  throw new Error('Canvas elements not found');
}

const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
const nextCtx = nextCanvas.getContext('2d') as CanvasRenderingContext2D;

if (!ctx || !nextCtx) {
  throw new Error('Could not get canvas context');
}

// Game constants
const CELL_SIZE = 30;
const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

// Color map
const colorMap: { [key: string]: string } = {
  I: '#00F0F0', // Cyan
  O: '#F0F000', // Yellow
  T: '#A000F0', // Purple
  S: '#00F000', // Green
  Z: '#F00000', // Red
  J: '#0000F0', // Blue
  L: '#F0A000', // Orange
};

// Render board
function renderBoard() {
  const state = game.getGameState();
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw grid
  ctx.strokeStyle = '#444';
  ctx.lineWidth = 0.5;
  for (let x = 0; x <= BOARD_WIDTH; x++) {
    ctx.beginPath();
    ctx.moveTo(x * CELL_SIZE, 0);
    ctx.lineTo(x * CELL_SIZE, BOARD_HEIGHT * CELL_SIZE);
    ctx.stroke();
  }
  for (let y = 0; y <= BOARD_HEIGHT; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * CELL_SIZE);
    ctx.lineTo(BOARD_WIDTH * CELL_SIZE, y * CELL_SIZE);
    ctx.stroke();
  }

  // Draw placed cells
  const cells = state.board.cells;
  for (let y = 0; y < cells.length; y++) {
    for (let x = 0; x < cells[y].length; x++) {
      const cell = cells[y][x];
      if (cell.filled) {
        ctx.fillStyle = '#666';
        ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
      }
    }
  }

  // Draw current piece
  if (state.currentPiece) {
    const piece = state.currentPiece;
    const color = colorMap[piece.type] || '#FFF';
    ctx.fillStyle = color;

    // Get piece blocks from the tetromino data
    const blocks = getPieceBlocks(piece.type);
    for (const block of blocks) {
      const x = piece.position.x + block.x;
      const y = piece.position.y + block.y;
      if (x >= 0 && x < BOARD_WIDTH && y >= 0 && y < BOARD_HEIGHT) {
        ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
      }
    }
  }
}

// Helper function to get piece blocks
function getPieceBlocks(type: string) {
  const pieces: { [key: string]: { x: number; y: number }[] } = {
    I: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 2, y: 0 }, { x: 3, y: 0 }],
    O: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
    T: [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
    S: [{ x: 1, y: 0 }, { x: 2, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }],
    Z: [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
    J: [{ x: 0, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
    L: [{ x: 2, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 2, y: 1 }],
  };
  return pieces[type] || pieces.T;
}

// Render next piece preview
function renderNextPiece() {
  const state = game.getGameState();
  nextCtx.fillStyle = '#1a1a2e';
  nextCtx.fillRect(0, 0, nextCanvas.width, nextCanvas.height);

  if (state.pieceQueue.next) {
    const nextType = state.pieceQueue.next;
    const color = colorMap[nextType] || '#FFF';
    nextCtx.fillStyle = color;

    const blocks = getPieceBlocks(nextType);
    const cellSize = 15;
    for (const block of blocks) {
      nextCtx.fillRect(
        20 + block.x * cellSize,
        10 + block.y * cellSize,
        cellSize - 2,
        cellSize - 2
      );
    }
  }
}

// Update UI
function updateUI() {
  const state = game.getGameState();
  scoreEl.textContent = state.stats.score.toString();
  levelEl.textContent = state.stats.level.toString();
  linesEl.textContent = state.stats.linesCleared.toString();

  if (state.status === 'playing') {
    pauseBtn.disabled = false;
    startBtn.disabled = true;
  } else if (state.status === 'paused') {
    pauseBtn.disabled = false;
    startBtn.disabled = true;
  } else {
    pauseBtn.disabled = true;
    startBtn.disabled = false;
  }
}

// Main game loop
let lastTime = Date.now();
let lastGravityTime = Date.now();

function gameLoop() {
  const now = Date.now();
  Math.min(now - lastTime, 33); // Cap at ~30fps
  lastTime = now;

  // Apply gravity
  const gravitySpeed = 500; // milliseconds
  if (now - lastGravityTime >= gravitySpeed) {
    game.update(16); // Update with fixed timestep
    lastGravityTime = now;
  }

  renderBoard();
  renderNextPiece();
  updateUI();

  requestAnimationFrame(gameLoop);
}

// Event listeners
startBtn.addEventListener('click', () => {
  game.start();
  updateUI();
});

pauseBtn.addEventListener('click', () => {
  const state = game.getGameState();
  if (state.status === 'playing') {
    game.pause();
  } else if (state.status === 'paused') {
    game.resume();
  }
  updateUI();
});

resetBtn.addEventListener('click', () => {
  game.reset();
  lastTime = Date.now();
  lastGravityTime = Date.now();
  updateUI();
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
  const state = game.getGameState();
  if (state.status !== 'playing') return;

  switch (e.key.toLowerCase()) {
    case 'arrowleft':
      game.handleInput(InputEvent.MOVE_LEFT);
      e.preventDefault();
      break;
    case 'arrowright':
      game.handleInput(InputEvent.MOVE_RIGHT);
      e.preventDefault();
      break;
    case 'arrowdown':
      game.handleInput(InputEvent.MOVE_DOWN);
      e.preventDefault();
      break;
    case ' ':
      game.handleInput(InputEvent.HARD_DROP);
      e.preventDefault();
      break;
    case 'z':
      game.handleInput(InputEvent.ROTATE_CCW);
      e.preventDefault();
      break;
    case 'x':
      game.handleInput(InputEvent.ROTATE_CW);
      e.preventDefault();
      break;
    case 'p':
      if (state.status === 'playing') {
        game.pause();
      } else if (state.status === 'paused') {
        game.resume();
      }
      e.preventDefault();
      updateUI();
      break;
  }
});

// Initialize UI
updateUI();
console.log('🎮 Tetris Game - Ready to play!');

// Start game loop
requestAnimationFrame(gameLoop);
