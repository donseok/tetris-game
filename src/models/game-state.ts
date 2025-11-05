/**
 * 게임 상태 정의 - Game State Definition
 *
 * 전체 게임의 상태를 관리하는 인터페이스와 팩토리 함수를 제공합니다.
 */

import {
  GameStatus,
  GameStats,
  Piece,
  PieceQueue,
  TetriminoType,
  GameConfig,
} from './types';
import { BoardState } from './board-state';

/**
 * 전체 게임 상태를 나타내는 인터페이스
 * Represents the complete state of the game
 */
export interface GameState {
  readonly board: BoardState;
  readonly status: GameStatus;
  readonly currentPiece: Piece;
  readonly pieceQueue: PieceQueue;
  readonly stats: GameStats;
  readonly config: GameConfig;
  readonly lastUpdated: number;
}

/**
 * 기본 게임 설정을 반환합니다
 * Get default game configuration
 *
 * @returns 기본 게임 설정
 */
export function getDefaultConfig(): GameConfig {
  return {
    boardWidth: 10,
    boardHeight: 20,
    initialGravityLevel: 1,
    linesClearBonus: 100,
    scoringFormula: 'classic',
  };
}

/**
 * 기본 게임 통계를 반환합니다
 * Get default game statistics
 *
 * @returns 기본 게임 통계
 */
export function getDefaultStats(): GameStats {
  return {
    score: 0,
    level: 1,
    linesCleared: 0,
    piecesPlaced: 0,
    startTime: Date.now(),
    elapsedTime: 0,
  };
}

/**
 * 시작 피스 큐를 생성합니다
 * Create initial piece queue with random tetromino types
 *
 * @returns 초기 피스 큐
 */
export function createInitialPieceQueue(): PieceQueue {
  const tetrominoTypes = Object.values(TetriminoType);

  const current = tetrominoTypes[Math.floor(Math.random() * tetrominoTypes.length)];
  const next = tetrominoTypes[Math.floor(Math.random() * tetrominoTypes.length)];
  const preview = tetrominoTypes[Math.floor(Math.random() * tetrominoTypes.length)];

  return { current, next, preview };
}

/**
 * 기본 현재 피스를 반환합니다
 * Get default current piece with centered position
 *
 * @param config - 게임 설정
 * @param type - 테트로미노 타입
 * @returns 기본 피스
 */
export function createDefaultPiece(config: GameConfig, type: TetriminoType): Piece {
  const tetriminoColors: Record<TetriminoType, string> = {
    I: '#00f0f0',
    O: '#f0f000',
    T: '#a000f0',
    S: '#00f000',
    Z: '#f00000',
    J: '#0000f0',
    L: '#f0a000',
  };

  return {
    type,
    position: {
      x: Math.floor((config.boardWidth - 2) / 2),
      y: 0,
    },
    rotation: 0,
    color: tetriminoColors[type],
  };
}

/**
 * 게임 상태를 초기화합니다
 * Initialize a new game state
 *
 * @param board - 초기 보드 상태
 * @param config - 게임 설정
 * @returns 초기화된 게임 상태
 */
export function initializeGameState(
  board: BoardState,
  config?: GameConfig
): GameState {
  const finalConfig = config || getDefaultConfig();
  const pieceQueue = createInitialPieceQueue();
  const currentPiece = createDefaultPiece(finalConfig, pieceQueue.current);

  return {
    board,
    status: GameStatus.IDLE,
    currentPiece,
    pieceQueue,
    stats: getDefaultStats(),
    config: finalConfig,
    lastUpdated: Date.now(),
  };
}

/**
 * 게임 상태를 업데이트합니다
 * Update game state with new values (immutable update)
 *
 * @param state - 현재 게임 상태
 * @param updates - 업데이트할 필드들
 * @returns 새로운 게임 상태
 */
export function updateGameState(
  state: GameState,
  updates: Partial<GameState>
): GameState {
  return {
    ...state,
    ...updates,
    lastUpdated: Date.now(),
  };
}

/**
 * 게임 상태에서 통계를 업데이트합니다
 * Update game statistics within game state
 *
 * @param state - 현재 게임 상태
 * @param statUpdates - 업데이트할 통계 필드들
 * @returns 새로운 게임 상태
 */
export function updateGameStats(
  state: GameState,
  statUpdates: Partial<GameStats>
): GameState {
  return updateGameState(state, {
    stats: {
      ...state.stats,
      ...statUpdates,
      elapsedTime: Date.now() - state.stats.startTime,
    },
  });
}

/**
 * 게임 상태에서 현재 피스를 업데이트합니다
 * Update the current piece in game state
 *
 * @param state - 현재 게임 상태
 * @param pieceUpdates - 업데이트할 피스 필드들
 * @returns 새로운 게임 상태
 */
export function updateCurrentPiece(
  state: GameState,
  pieceUpdates: Partial<Piece>
): GameState {
  return updateGameState(state, {
    currentPiece: {
      ...state.currentPiece,
      ...pieceUpdates,
    },
  });
}

/**
 * 게임 상태에서 다음 피스 큐를 업데이트합니다
 * Update the piece queue in game state
 *
 * @param state - 현재 게임 상태
 * @param current - 새로운 현재 피스
 * @returns 새로운 게임 상태
 */
export function advancePieceQueue(state: GameState, current: TetriminoType): GameState {
  const tetrominoTypes = Object.values(TetriminoType);
  const newPreview = tetrominoTypes[Math.floor(Math.random() * tetrominoTypes.length)];

  return updateGameState(state, {
    pieceQueue: {
      current,
      next: state.pieceQueue.preview,
      preview: newPreview,
    },
  });
}

/**
 * 게임 레벨에 따른 중력 속도를 계산합니다
 * Calculate gravity speed based on game level
 *
 * @param level - 현재 게임 레벨
 * @returns 중력 속도 (밀리초)
 */
export function getGravitySpeed(level: number): number {
  // 클래식 테트리스 스타일: 레벨이 높을수록 빨라짐
  // 각 레벨마다 약 10% 빨라짐
  const baseSpeed = 1000; // 1초
  const speedFactor = Math.pow(0.9, level - 1);
  return Math.max(100, Math.floor(baseSpeed * speedFactor)); // 최소 100ms
}

/**
 * 현재 레벨 기준으로 다음 레벨 달성에 필요한 라인 수를 반환합니다
 * Get the number of lines needed to reach next level
 *
 * @param currentLevel - 현재 레벨
 * @returns 다음 레벨까지 필요한 라인 수
 */
export function getLinesForNextLevel(currentLevel: number): number {
  // 클래식 테트리스 스타일: 각 레벨마다 10줄씩 필요
  return currentLevel * 10;
}

/**
 * 점수를 계산합니다
 * Calculate points based on cleared lines and level
 *
 * @param clearedLines - 클리어된 라인 수
 * @param level - 현재 레벨
 * @param formula - 점수 계산 방식
 * @returns 획득할 점수
 */
export function calculateScore(
  clearedLines: number,
  level: number,
  formula: 'classic' | 'extended' = 'classic'
): number {
  if (clearedLines === 0) {
    return 0;
  }

  const basePoints = {
    1: 40,
    2: 100,
    3: 300,
    4: 1200,
  };

  const pointMultiplier = basePoints[clearedLines as keyof typeof basePoints] || 0;
  const levelMultiplier = level;

  if (formula === 'classic') {
    return pointMultiplier * levelMultiplier;
  } else {
    // Extended formula with bonus for consecutive clears
    return Math.floor(pointMultiplier * levelMultiplier * 1.5);
  }
}

/**
 * 게임 상태가 게임 오버 상태인지 확인합니다
 * Check if the game is in game over state
 *
 * @param state - 게임 상태
 * @returns 게임 오버면 true
 */
export function isGameOver(state: GameState): boolean {
  return state.status === GameStatus.GAME_OVER;
}

/**
 * 게임 상태가 플레이 중 상태인지 확인합니다
 * Check if the game is currently playing
 *
 * @param state - 게임 상태
 * @returns 플레이 중이면 true
 */
export function isPlaying(state: GameState): boolean {
  return state.status === GameStatus.PLAYING;
}

/**
 * 게임 상태가 일시 정지 상태인지 확인합니다
 * Check if the game is paused
 *
 * @param state - 게임 상태
 * @returns 일시 정지 상태면 true
 */
export function isPaused(state: GameState): boolean {
  return state.status === GameStatus.PAUSED;
}
