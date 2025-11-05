/**
 * 테스트 유틸리티 함수
 * 테스트에서 자주 사용되는 헬퍼 함수들
 */

import { Game } from '@core/Game';
import { Board } from '@core/Board';
import { Piece } from '@core/Piece';
import { Tetromino } from '@core/Tetromino';
import { GameState } from '@models/game-state';
import { BoardState } from '@models/board-state';
import { Position, TetriminoType } from '@models/types';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';

/**
 * 게임 상태 부분 검증
 * 특정 속성들만 검증할 때 유용
 */
export function expectGameState(
  game: Game,
  expected: Partial<GameState>,
): void {
  const actual = game.getState();

  if (expected.score !== undefined) {
    expect(actual.score).toBe(expected.score);
  }
  if (expected.level !== undefined) {
    expect(actual.level).toBe(expected.level);
  }
  if (expected.linesCleared !== undefined) {
    expect(actual.linesCleared).toBe(expected.linesCleared);
  }
  if (expected.gameStatus !== undefined) {
    expect(actual.gameStatus).toBe(expected.gameStatus);
  }
}

/**
 * 보드 시각화 (디버깅용)
 * ASCII 형식으로 보드를 출력
 */
export function printBoard(board: Board): void {
  console.log(board.toAscii());
}

/**
 * 게임 시각화 (디버깅용)
 * ASCII 형식으로 게임 상태를 출력
 */
export function printGame(game: Game): void {
  console.log(game.toAscii());
}

/**
 * 피스가 특정 위치에 배치 가능한지 확인
 */
export function canPlacePiece(
  piece: Piece,
  board: Board,
  position: Position,
): boolean {
  const tetromino = piece.getTetromino();
  const blocks = tetromino.getBlocks();
  const boardState = board.getState();

  for (const block of blocks) {
    const x = position.x + block.x;
    const y = position.y + block.y;

    // 보드 범위 확인
    if (x < 0 || x >= BOARD_WIDTH || y < 0 || y >= BOARD_HEIGHT) {
      return false;
    }

    // 충돌 확인
    if (boardState.grid[y]?.[x] !== null) {
      return false;
    }
  }

  return true;
}

/**
 * 특정 줄이 완성되었는지 확인
 */
export function isRowFull(board: Board, rowIndex: number): boolean {
  const boardState = board.getState();
  const row = boardState.grid[rowIndex];

  if (!row) return false;

  return row.every((cell) => cell !== null);
}

/**
 * 보드의 빈 줄 개수
 */
export function countEmptyRows(board: Board): number {
  const boardState = board.getState();
  return boardState.grid.filter((row) => row.every((cell) => cell === null))
    .length;
}

/**
 * 보드의 채워진 줄 개수
 */
export function countFullRows(board: Board): number {
  const boardState = board.getState();
  return boardState.grid.filter((row) => row.every((cell) => cell !== null))
    .length;
}

/**
 * 피스 이동 시뮬레이션
 * 지정된 횟수만큼 피스를 아래로 이동
 */
export function simulatePieceFall(
  piece: Piece,
  board: Board,
  steps: number,
): Piece {
  let currentPiece = piece;

  for (let i = 0; i < steps; i++) {
    const movedPiece = currentPiece.moveDown();

    // 이동이 불가능하면 중단
    if (!movedPiece) {
      break;
    }

    currentPiece = movedPiece;
  }

  return currentPiece;
}

/**
 * 특정 테트로미노 타입의 이름 반환
 */
export function getTetriminoName(type: TetriminoType): string {
  const names: Record<TetriminoType, string> = {
    'I': '직선형 (I)',
    'O': '정사각형 (O)',
    'T': 'T자형 (T)',
    'S': 'S자형 (S)',
    'Z': 'Z자형 (Z)',
    'J': 'J자형 (J)',
    'L': 'L자형 (L)',
  };

  return names[type];
}

/**
 * 게임에 점수 추가 (테스트용)
 */
export function addScore(game: Game, points: number): void {
  const state = game.getState();
  const newState = {
    ...state,
    score: state.score + points,
  };
  // Note: 실제 구현에서는 게임 상태를 업데이트하는 메서드가 필요
  // 이것은 예시입니다
}

/**
 * 게임 레벨 설정 (테스트용)
 */
export function setGameLevel(game: Game, level: number): void {
  const state = game.getState();
  const newState = {
    ...state,
    level,
  };
  // Note: 실제 구현에서는 게임 상태를 업데이트하는 메서드가 필요
  // 이것은 예시입니다
}

/**
 * 보드 상태 문자열 표현 (테스트 검증용)
 */
export function boardToString(board: Board): string {
  const boardState = board.getState();
  return boardState.grid
    .map((row) =>
      row
        .map((cell) => (cell === null ? '.' : '#'))
        .join('')
    )
    .join('\n');
}

/**
 * 피스 위치 확인 (테스트용)
 */
export function getPiecePosition(piece: Piece): Position {
  return piece.getPosition();
}

/**
 * 피스 회전 상태 확인 (테스트용)
 */
export function getPieceRotation(piece: Piece): number {
  return piece.getTetromino().getRotation();
}

/**
 * 게임 상태 스냅샷 생성 (비교용)
 */
export function snapshotGameState(game: Game): {
  score: number;
  level: number;
  linesCleared: number;
  gameStatus: string;
} {
  const state = game.getState();
  return {
    score: state.score,
    level: state.level,
    linesCleared: state.linesCleared,
    gameStatus: state.gameStatus,
  };
}

/**
 * 두 게임 상태 비교
 */
export function compareGameStates(
  before: ReturnType<typeof snapshotGameState>,
  after: ReturnType<typeof snapshotGameState>,
): {
  scoreChanged: number;
  levelChanged: number;
  linesClearedChanged: number;
  statusChanged: boolean;
} {
  return {
    scoreChanged: after.score - before.score,
    levelChanged: after.level - before.level,
    linesClearedChanged: after.linesCleared - before.linesCleared,
    statusChanged: before.gameStatus !== after.gameStatus,
  };
}

/**
 * 게임 디버그 정보 출력
 */
export function logGameDebugInfo(game: Game): void {
  const state = game.getState();
  console.log('=== 게임 상태 ===');
  console.log(`상태: ${state.gameStatus}`);
  console.log(`점수: ${state.score}`);
  console.log(`레벨: ${state.level}`);
  console.log(`클리어 라인: ${state.linesCleared}`);
  console.log(`현재 피스:`, state.currentPiece);
  console.log(`다음 피스:`, state.nextPiece);
}

/**
 * 테스트 결과 요약
 */
export function summarizeTestResults(testName: string, passed: boolean): void {
  const icon = passed ? '✅' : '❌';
  console.log(`${icon} ${testName}`);
}
