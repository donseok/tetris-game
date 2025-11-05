/**
 * 검증 함수 - Validation Functions
 *
 * 게임 데이터의 유효성을 검증하는 함수들을 제공합니다.
 */

import {
  Position,
  Dimensions,
  Cell,
  GameStatus,
  TetriminoType,
  RotationState,
  Piece,
  GameConfig,
  GameStats,
} from '@models/types';
import { BoardState } from '@models/board-state';
import { GameState } from '@models/game-state';

/**
 * 위치가 유효한지 확인합니다
 * Validate if a position object is valid
 *
 * @param position - 확인할 위치
 * @returns 유효하면 true
 */
export function isValidPosition(position: unknown): position is Position {
  if (typeof position !== 'object' || position === null) {
    return false;
  }

  const pos = position as Record<string, unknown>;
  return (
    typeof pos.x === 'number' &&
    typeof pos.y === 'number' &&
    Number.isInteger(pos.x) &&
    Number.isInteger(pos.y)
  );
}

/**
 * 크기가 유효한지 확인합니다
 * Validate if a dimensions object is valid
 *
 * @param dimensions - 확인할 크기
 * @returns 유효하면 true
 */
export function isValidDimensions(dimensions: unknown): dimensions is Dimensions {
  if (typeof dimensions !== 'object' || dimensions === null) {
    return false;
  }

  const dims = dimensions as Record<string, unknown>;
  return (
    typeof dims.width === 'number' &&
    typeof dims.height === 'number' &&
    dims.width > 0 &&
    dims.height > 0 &&
    Number.isInteger(dims.width) &&
    Number.isInteger(dims.height)
  );
}

/**
 * 셀이 유효한지 확인합니다
 * Validate if a cell object is valid
 *
 * @param cell - 확인할 셀
 * @returns 유효하면 true
 */
export function isValidCell(cell: unknown): cell is Cell {
  if (typeof cell !== 'object' || cell === null) {
    return false;
  }

  const c = cell as Record<string, unknown>;
  return (
    typeof c.filled === 'boolean' &&
    (c.color === undefined || typeof c.color === 'string')
  );
}

/**
 * 보드 상태가 유효한지 확인합니다
 * Validate if board state is valid
 *
 * @param board - 확인할 보드
 * @returns 유효하면 true
 */
export function isValidBoard(board: unknown): board is BoardState {
  if (typeof board !== 'object' || board === null) {
    return false;
  }

  const b = board as Record<string, unknown>;

  if (typeof b.width !== 'number' || typeof b.height !== 'number') {
    return false;
  }

  if (b.width <= 0 || b.height <= 0) {
    return false;
  }

  if (!Array.isArray(b.cells)) {
    return false;
  }

  if (b.cells.length !== b.height) {
    return false;
  }

  // 모든 행의 길이와 셀이 유효한지 확인
  return (b.cells as unknown[]).every(
    (row) =>
      Array.isArray(row) &&
      row.length === b.width &&
      (row as unknown[]).every((cell) => isValidCell(cell))
  );
}

/**
 * 테트로미노 타입이 유효한지 확인합니다
 * Validate if a tetromino type is valid
 *
 * @param type - 확인할 타입
 * @returns 유효하면 true
 */
export function isValidTetriminoType(type: unknown): type is TetriminoType {
  return Object.values(TetriminoType).includes(type as TetriminoType);
}

/**
 * 회전 상태가 유효한지 확인합니다
 * Validate if a rotation state is valid
 *
 * @param rotation - 확인할 회전 상태
 * @returns 유효하면 true
 */
export function isValidRotationState(rotation: unknown): rotation is RotationState {
  return (
    typeof rotation === 'number' &&
    Number.isInteger(rotation) &&
    rotation >= 0 &&
    rotation <= 3
  );
}

/**
 * 피스가 유효한지 확인합니다
 * Validate if a piece is valid
 *
 * @param piece - 확인할 피스
 * @returns 유효하면 true
 */
export function isValidPiece(piece: unknown): piece is Piece {
  if (typeof piece !== 'object' || piece === null) {
    return false;
  }

  const p = piece as Record<string, unknown>;

  return (
    isValidTetriminoType(p.type) &&
    isValidPosition(p.position) &&
    isValidRotationState(p.rotation) &&
    typeof p.color === 'string'
  );
}

/**
 * 게임 상태가 유효한지 확인합니다
 * Validate if game status is valid
 *
 * @param status - 확인할 상태
 * @returns 유효하면 true
 */
export function isValidGameStatus(status: unknown): status is GameStatus {
  return Object.values(GameStatus).includes(status as GameStatus);
}

/**
 * 게임 설정이 유효한지 확인합니다
 * Validate if game configuration is valid
 *
 * @param config - 확인할 설정
 * @returns 유효하면 true
 */
export function isValidGameConfig(config: unknown): config is GameConfig {
  if (typeof config !== 'object' || config === null) {
    return false;
  }

  const c = config as Record<string, unknown>;

  return (
    typeof c.boardWidth === 'number' &&
    typeof c.boardHeight === 'number' &&
    typeof c.initialGravityLevel === 'number' &&
    typeof c.linesClearBonus === 'number' &&
    (c.scoringFormula === 'classic' || c.scoringFormula === 'extended') &&
    c.boardWidth > 0 &&
    c.boardHeight > 0 &&
    c.initialGravityLevel > 0 &&
    c.linesClearBonus >= 0
  );
}

/**
 * 게임 통계가 유효한지 확인합니다
 * Validate if game stats are valid
 *
 * @param stats - 확인할 통계
 * @returns 유효하면 true
 */
export function isValidGameStats(stats: unknown): stats is GameStats {
  if (typeof stats !== 'object' || stats === null) {
    return false;
  }

  const s = stats as Record<string, unknown>;

  return (
    typeof s.score === 'number' &&
    typeof s.level === 'number' &&
    typeof s.linesCleared === 'number' &&
    typeof s.piecesPlaced === 'number' &&
    typeof s.startTime === 'number' &&
    typeof s.elapsedTime === 'number' &&
    s.score >= 0 &&
    s.level >= 1 &&
    s.linesCleared >= 0 &&
    s.piecesPlaced >= 0 &&
    s.startTime > 0 &&
    s.elapsedTime >= 0
  );
}

/**
 * 게임 상태 전체가 유효한지 확인합니다
 * Validate if entire game state is valid
 *
 * @param gameState - 확인할 게임 상태
 * @returns 유효하면 true
 */
export function isValidGameState(gameState: unknown): gameState is GameState {
  if (typeof gameState !== 'object' || gameState === null) {
    return false;
  }

  const gs = gameState as Record<string, unknown>;

  return (
    isValidBoard(gs.board) &&
    isValidGameStatus(gs.status) &&
    isValidPiece(gs.currentPiece) &&
    isValidGameConfig(gs.config) &&
    isValidGameStats(gs.stats) &&
    typeof gs.lastUpdated === 'number' &&
    gs.lastUpdated > 0
  );
}

/**
 * 위치가 보드 범위 내에 있는지 확인합니다
 * Validate if position is within board bounds
 *
 * @param position - 확인할 위치
 * @param board - 보드
 * @returns 범위 내에 있으면 true
 */
export function isPositionInBounds(position: Position, board: BoardState): boolean {
  return (
    position.x >= 0 &&
    position.x < board.width &&
    position.y >= 0 &&
    position.y < board.height
  );
}

/**
 * 여러 위치가 모두 보드 범위 내에 있는지 확인합니다
 * Validate if all positions are within board bounds
 *
 * @param positions - 확인할 위치들
 * @param board - 보드
 * @returns 모두 범위 내에 있으면 true
 */
export function arePositionsInBounds(
  positions: readonly Position[],
  board: BoardState
): boolean {
  return positions.every((pos) => isPositionInBounds(pos, board));
}

/**
 * 위치가 비어있는 셀인지 확인합니다
 * Check if a position contains an empty cell
 *
 * @param position - 확인할 위치
 * @param board - 보드
 * @returns 비어있으면 true
 */
export function isPositionEmpty(position: Position, board: BoardState): boolean {
  if (!isPositionInBounds(position, board)) {
    return false;
  }

  const cell = board.cells[position.y][position.x];
  return !cell.filled;
}

/**
 * 여러 위치가 모두 비어있는지 확인합니다
 * Check if all positions contain empty cells
 *
 * @param positions - 확인할 위치들
 * @param board - 보드
 * @returns 모두 비어있으면 true
 */
export function arePositionsEmpty(
  positions: readonly Position[],
  board: BoardState
): boolean {
  return positions.every((pos) => isPositionEmpty(pos, board));
}

/**
 * 색상 코드가 유효한지 확인합니다
 * Validate if a color code is valid (hex format)
 *
 * @param color - 확인할 색상
 * @returns 유효하면 true
 */
export function isValidColor(color: string): boolean {
  const hexColorPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
  return hexColorPattern.test(color);
}

/**
 * 점수가 유효한지 확인합니다
 * Validate if a score is valid
 *
 * @param score - 확인할 점수
 * @returns 유효하면 true
 */
export function isValidScore(score: number): boolean {
  return typeof score === 'number' && score >= 0 && Number.isInteger(score);
}

/**
 * 레벨이 유효한지 확인합니다
 * Validate if a level is valid
 *
 * @param level - 확인할 레벨
 * @param maxLevel - 최대 레벨 (기본값: 30)
 * @returns 유효하면 true
 */
export function isValidLevel(level: number, maxLevel: number = 30): boolean {
  return (
    typeof level === 'number' &&
    level >= 1 &&
    level <= maxLevel &&
    Number.isInteger(level)
  );
}

/**
 * 라인 수가 유효한지 확인합니다
 * Validate if line count is valid
 *
 * @param lines - 확인할 라인 수
 * @param maxLines - 최대 라인 수 (기본값: 4)
 * @returns 유효하면 true
 */
export function isValidLineCount(lines: number, maxLines: number = 4): boolean {
  return (
    typeof lines === 'number' &&
    lines >= 0 &&
    lines <= maxLines &&
    Number.isInteger(lines)
  );
}

/**
 * 객체가 완전히 불변(readonly)인지 확인합니다 (런타임)
 * Check if object appears to be immutable at runtime
 *
 * @param obj - 확인할 객체
 * @returns 불변으로 보이면 true
 */
export function isImmutable(obj: unknown): boolean {
  if (typeof obj !== 'object' || obj === null) {
    return true;
  }

  // 배열의 경우 freeze 상태 확인
  if (Array.isArray(obj)) {
    return Object.isFrozen(obj);
  }

  // 객체의 경우 seal 또는 freeze 상태 확인
  return Object.isSealed(obj) || Object.isFrozen(obj);
}
