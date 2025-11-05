/**
 * 보드 테스트 픽스처
 * 다양한 보드 상태를 생성하는 팩토리 함수들
 */

import { Board } from '@core/Board';
import { Piece } from '@core/Piece';
import { Tetromino } from '@core/Tetromino';
import { BOARD_WIDTH, BOARD_HEIGHT } from '@utils/constants';

/**
 * 빈 보드 생성
 */
export function createEmptyBoard(): Board {
  return new Board(BOARD_WIDTH, BOARD_HEIGHT);
}

/**
 * 보드의 맨 아래 줄이 가득 찬 보드 생성
 * 라인 클리어 테스트용
 */
export function createBoardWithBottomRowFull(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  // 마지막 줄 채우기
  const newGrid = state.grid.map((row, index) =>
    index === BOARD_HEIGHT - 1
      ? row.map(() => 'gray')
      : row
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 여러 줄이 가득 찬 보드 생성
 */
export function createBoardWithMultipleFullRows(count: number): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, index) =>
    index >= BOARD_HEIGHT - count
      ? row.map(() => 'gray')
      : row
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 특정 높이까지 블록으로 찬 보드 생성
 */
export function createBoardWithHeightFilled(height: number): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, index) =>
    index >= BOARD_HEIGHT - height
      ? row.map((_, colIndex) => (colIndex % 2 === 0 ? 'gray' : null))
      : row
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 왼쪽에만 블록이 있는 보드 생성
 * 회전 테스트용 (왼쪽 벽 킥)
 */
export function createBoardWithLeftSide(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row) =>
    row.map((_, colIndex) =>
      colIndex < 3 ? 'gray' : null
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 오른쪽에만 블록이 있는 보드 생성
 * 회전 테스트용 (오른쪽 벽 킥)
 */
export function createBoardWithRightSide(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row) =>
    row.map((_, colIndex) =>
      colIndex >= BOARD_WIDTH - 3 ? 'gray' : null
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 중앙에 홀이 있는 보드 생성
 */
export function createBoardWithCenterHole(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const centerStart = Math.floor(BOARD_WIDTH / 2) - 1;
  const centerEnd = Math.floor(BOARD_WIDTH / 2) + 1;

  const newGrid = state.grid.map((row) =>
    row.map((_, colIndex) =>
      colIndex >= centerStart && colIndex <= centerEnd ? null : 'gray'
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 거의 가득 찬 보드 (게임 오버 근처)
 */
export function createBoardAlmostFull(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, index) =>
    index >= BOARD_HEIGHT - 18  // 상단 2칸만 비움
      ? row.map(() => 'gray')
      : row
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 구체적인 패턴의 보드 생성
 * 격자 패턴 (체스판 형태)
 */
export function createBoardWithCheckerPattern(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, rowIndex) =>
    row.map((_, colIndex) =>
      (rowIndex + colIndex) % 2 === 0 ? 'gray' : null
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 피라미드 패턴의 보드 생성
 */
export function createBoardWithPyramidPattern(): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, rowIndex) => {
    const distance = BOARD_HEIGHT - 1 - rowIndex;
    const startCol = Math.floor(BOARD_WIDTH / 2) - Math.floor(distance / 2);
    const endCol = Math.ceil(BOARD_WIDTH / 2) + Math.ceil(distance / 2);

    return row.map((_, colIndex) =>
      colIndex >= startCol && colIndex <= endCol ? 'gray' : null
    );
  });

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 특정 셀에만 블록이 있는 보드 생성
 * 정확한 충돌 테스트용
 */
export function createBoardWithSpecificCells(
  cells: Array<{ x: number; y: number }>,
): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, y) =>
    row.map((_, x) =>
      cells.some((cell) => cell.x === x && cell.y === y)
        ? 'gray'
        : null
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 보드의 특정 영역을 채운 보드 생성
 * 영역 테스트용
 */
export function createBoardWithFilledRectangle(
  startX: number,
  startY: number,
  width: number,
  height: number,
): Board {
  const board = new Board(BOARD_WIDTH, BOARD_HEIGHT);
  const state = board.getState();

  const newGrid = state.grid.map((row, y) =>
    row.map((_, x) =>
      x >= startX &&
      x < startX + width &&
      y >= startY &&
      y < startY + height
        ? 'gray'
        : null
    )
  );

  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: newGrid }
  );
}

/**
 * 보드 상태 복제
 */
export function cloneBoard(board: Board): Board {
  const state = board.getState();
  return new Board(
    BOARD_WIDTH,
    BOARD_HEIGHT,
    { grid: state.grid.map((row) => [...row]) }
  );
}

/**
 * 두 보드가 같은지 비교
 */
export function boardsAreEqual(board1: Board, board2: Board): boolean {
  const state1 = board1.getState();
  const state2 = board2.getState();

  if (state1.cells.length !== state2.cells.length) return false;

  return state1.cells.every((row1: ReadonlyArray<any>, index: number) => {
    const row2 = state2.cells[index];
    if (!row2 || row1.length !== row2.length) return false;

    return row1.every((cell: any, cellIndex: number) => cell === row2[cellIndex]);
  });
}

/**
 * 보드의 채움률 계산 (0-100%)
 */
export function calculateBoardFillPercentage(board: Board): number {
  const state = board.getState();
  const totalCells = BOARD_WIDTH * BOARD_HEIGHT;
  const filledCells = state.cells.flat().filter((cell: any) => cell !== null).length;

  return Math.round((filledCells / totalCells) * 100);
}
