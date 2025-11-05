/**
 * Models Layer - 모든 모델 내보내기
 *
 * 게임의 모든 데이터 모델과 인터페이스를 한 곳에서 내보냅니다.
 */

// Type definitions
export {
  Position,
  Dimensions,
  Cell,
  Direction,
  GameStatus,
  InputEvent,
  TetriminoType,
  RotationState,
  TetriminoShape,
  Piece,
  PieceQueue,
  GameConfig,
  GameStats,
  InputState,
  RenderData,
  LineClearEvent,
  GameEvent,
} from './types';

// Board state
export {
  BoardState,
  createEmptyBoard,
  getCellAt,
  setCellAt,
  setCellsAt,
  isRowFull,
  getFullRows,
  removeRow,
  removeRows,
  isEmpty,
  getColumnHeight,
  getHeightMap,
} from './board-state';

// Game state
export {
  GameState,
  getDefaultConfig,
  getDefaultStats,
  createInitialPieceQueue,
  createDefaultPiece,
  initializeGameState,
  updateGameState,
  updateGameStats,
  updateCurrentPiece,
  advancePieceQueue,
  getGravitySpeed,
  getLinesForNextLevel,
  calculateScore,
  isGameOver,
  isPlaying,
  isPaused,
} from './game-state';

// Tetromino data
export {
  TETROMINO_SHAPES,
  getTetriminoShape,
  getTetriminoBlocks,
  getTetriminoColor,
} from './tetromino-data';
